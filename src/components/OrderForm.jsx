import { useEffect, useRef, useState } from 'react';
import { COUNTRY_GROUPS, DEFAULT_COUNTRY } from '../config/countries.js';
import { SITE } from '../config/site.js';
import { deliver, requestTrial } from '../lib/submit.js';
import Icon from './Icon.jsx';
import Link from './Link.jsx';

const EMPTY = { name: '', email: '', country: DEFAULT_COUNTRY, phone: '', notes: '', website: '' };
const COUNTRIES = COUNTRY_GROUPS.flatMap((g) => g.countries);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Gemeinsames Formular für „Kostenlos testen“ und die Tarif-Seiten.
 * Alle Felder sind freiwillig – auch ein leeres Formular wird abgeschickt.
 * Erfolgsmeldung (großes grünes Häkchen) erscheint nur, wenn die Anfrage wirklich beim Endpunkt angekommen ist.
 *
 * @param {object} props
 * @param {string} props.type        'free-trial' | 'order'
 * @param {string} props.submitLabel Text des Absende-Buttons
 * @param {object} [props.meta]      zusätzliche Daten für die Nachricht, z. B. { Tarif: '1 Jahr', Geräte: 2, Preis: '49 €' }
 * @param {object} props.success     { title, text, note }
 * @param {boolean} [props.autoTrial]   true = Testzugang wird automatisch angelegt und per E-Mail gesendet (/api/trial)
 * @param {object} [props.successAuto]  Erfolgsmeldung, wenn der Zugang automatisch versendet wurde
 */
export default function OrderForm({ type, submitLabel, meta = {}, success, autoTrial = false, successAuto }) {
  const [values, setValues] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error | mailto | unconfigured | limit
  const [auto, setAuto] = useState(false); // Erfolg kam vom automatischen Versand
  const [emailError, setEmailError] = useState(false);
  const doneRef = useRef(null);

  const set = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (key === 'email') setEmailError(false);
    if (status !== 'idle' && status !== 'sending') setStatus('idle');
  };

  useEffect(() => {
    if (status === 'success') doneRef.current?.focus();
  }, [status]);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (values.website) return; // Honeypot

    const country = COUNTRIES.find((c) => c.code === values.country) || COUNTRIES[0];
    const number = values.phone.trim().replace(/^0+/, '');
    const phone = number ? `${country.dial} ${number}` : '';
    const dash = (x) => (x === undefined || x === null || String(x).trim() === '' ? '–' : x);

    // Betreff für den Posteingang (feste Reihenfolge, leere Angaben als „–“):
    //  Trial / Website / Name / E-Mail / Telefon
    //  Sale / Tarif / Preis / Website / Name / E-Mail / Telefon
    const who = [values.name.trim(), values.email.trim(), phone].map((x) => dash(x));
    const subject = (
      type === 'order'
        ? ['Sale', dash(meta.Tarif), dash(meta.Preis), SITE.mailSource, ...who]
        : ['Trial', SITE.mailSource, ...who]
    ).join(' / ');

    const lines = [
      type === 'order' ? 'Neue Bestellung.' : 'Kostenloser Test angefragt.',
      ...Object.entries(meta).map(([k, v]) => `${k}: ${v}`),
      `Name: ${dash(values.name.trim())}`,
      `E-Mail: ${dash(values.email.trim())}`,
      `Land: ${country.name}`,
      `Telefon: ${dash(phone)}`,
      `Notizen: ${dash(values.notes.trim())}`,
    ];
    const payload = {
      type,
      ...meta,
      name: values.name.trim(),
      email: values.email.trim(),
      country: country.name,
      phone,
      notes: values.notes.trim(),
      subject,
      plan: meta.Tarif,
      devices: meta.Geräte,
      price: meta.Preis,
      message: lines.join('\n'),
    };

    setStatus('sending');

    if (autoTrial) {
      // Automatischer Testzugang: die E-Mail-Adresse wird benötigt, um die Zugangsdaten zu senden.
      if (!EMAIL_RE.test(payload.email)) {
        setEmailError(true);
        setStatus('idle');
        document.getElementById('o-email')?.focus();
        return;
      }
      const r = await requestTrial(payload);
      if (r === 'ok') {
        setValues(EMPTY);
        setAuto(true);
        setStatus('success');
        return;
      }
      if (r === 'limit') return setStatus('limit');
      if (r === 'email') {
        setEmailError(true);
        setStatus('idle');
        return;
      }
      // Server-Funktion nicht erreichbar/fehlgeschlagen → Anfrage wenigstens an den Inhaber senden
      payload.message = `ACHTUNG: Automatischer Versand fehlgeschlagen – Zugang bitte manuell senden.\n${payload.message}`;
      payload.subject = `MANUELL – ${payload.subject}`;
    }

    try {
      const result = await deliver(payload);
      if (result === 'success') setValues(EMPTY);
      setAuto(false);
      setStatus(result);
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="order-done" ref={doneRef} tabIndex={-1} role="status" aria-live="polite">
        <span className="done-check" aria-hidden="true">
          <svg viewBox="0 0 52 52" width="64" height="64" fill="none">
            <path d="M14 27.5l8.5 8.5L38.5 18" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h2>{(auto && successAuto ? successAuto : success).title}</h2>
        <p className="done-text">{(auto && successAuto ? successAuto : success).text}</p>
        {(auto && successAuto ? successAuto : success).note && (
          <p className="done-note">{(auto && successAuto ? successAuto : success).note}</p>
        )}
        <p>
          <Link href="/" className="text-link">
            Zur Startseite
          </Link>
        </p>
      </div>
    );
  }

  return (
    <form className="trial-form" onSubmit={onSubmit} noValidate aria-describedby="order-status">
      <div className="trial-row">
        <div className="field">
          <label htmlFor="o-name">Vorname</label>
          <input id="o-name" name="name" type="text" autoComplete="given-name" value={values.name} onChange={set('name')} />
        </div>
        <div className="field">
          <label htmlFor="o-email">E-Mail</label>
          <input
            id="o-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={set('email')}
            aria-invalid={emailError}
            aria-describedby={emailError ? 'o-err-email' : undefined}
          />
          {emailError && (
            <p className="field-error" id="o-err-email">
              Bitte gib deine E-Mail-Adresse ein, damit wir dir die Zugangsdaten senden können.
            </p>
          )}
        </div>
      </div>

      <div className="trial-row trial-row-phone">
        <div className="field">
          <label htmlFor="o-country">Ländervorwahl</label>
          <select id="o-country" name="country" value={values.country} onChange={set('country')}>
            {COUNTRY_GROUPS.map((g) => (
              <optgroup key={g.label} label={g.label}>
                {g.countries.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name} ({c.dial})
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="o-phone">Handynummer</label>
          <input
            id="o-phone"
            name="phone"
            type="tel"
            autoComplete="tel-national"
            inputMode="tel"
            placeholder="151 23456789"
            value={values.phone}
            onChange={set('phone')}
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="o-notes">Notizen</label>
        <textarea
          id="o-notes"
          name="notes"
          rows={4}
          placeholder="z. B. Dein Gerät oder was du gerne schauen möchtest"
          value={values.notes}
          onChange={set('notes')}
        />
      </div>

      {/* Honeypot – für Menschen unsichtbar */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="o-website">Website</label>
        <input id="o-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
      </div>

      <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={status === 'sending'}>
        {status === 'sending' ? 'Wird gesendet …' : submitLabel}
        {status !== 'sending' && <Icon name="arrow" size={18} />}
      </button>

      <p className="trial-legal">
        Mit dem Absenden stimmst du zu, dass wir deine Angaben zur Bereitstellung{' '}
        {type === 'order' ? 'deines Angebots' : 'des Testzugangs'} verwenden. Mehr in der{' '}
        <Link href="/datenschutz" className="text-link">
          Datenschutzerklärung
        </Link>
        .
      </p>

      <div id="order-status" className="form-status" role="status" aria-live="polite">
        {status === 'error' && (
          <p className="status status-err" role="alert">
            <Icon name="alert" size={18} />
            <span>
              Das Senden ist leider fehlgeschlagen. Bitte versuche es später erneut
              {SITE.contactEmail ? ` oder schreibe direkt an ${SITE.contactEmail}.` : '.'}
            </span>
          </p>
        )}
        {status === 'mailto' && (
          <p className="status status-info">
            <Icon name="info" size={18} />
            <span>
              Dein E-Mail-Programm wurde geöffnet. Bitte sende die Nachricht dort ab – sie wurde noch nicht verschickt.
            </span>
          </p>
        )}
        {status === 'limit' && (
          <p className="status status-warn">
            <Icon name="alert" size={18} />
            <span>
              Für diese E-Mail-Adresse bzw. von deinem Anschluss wurde bereits ein Test angefordert. Bitte schau in dein
              Postfach (auch im Spam-Ordner){SITE.contactEmail ? ` oder schreibe uns an ${SITE.contactEmail}` : ''}.
            </span>
          </p>
        )}
        {status === 'unconfigured' && (
          <p className="status status-warn">
            <Icon name="alert" size={18} />
            <span>
              Dieses Formular ist noch nicht mit einem E-Mail-Dienst verbunden. Es wurde <strong>keine</strong> Anfrage
              gesendet.
            </span>
          </p>
        )}
      </div>
    </form>
  );
}
