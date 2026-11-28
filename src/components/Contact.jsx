import { useEffect, useRef, useState } from 'react';
import { SITE } from '../config/site.js';
import { deliver } from '../lib/submit.js';
import Icon from './Icon.jsx';
import Link from './Link.jsx';
import Section from './Section.jsx';

const EMPTY = { name: '', email: '', subject: '', message: '', consent: false, website: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Bitte gib deinen Namen ein (mindestens 2 Zeichen).';
  if (!v.email.trim()) e.email = 'Bitte gib deine E-Mail-Adresse ein.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Bitte gib eine gültige E-Mail-Adresse ein, z. B. name@beispiel.de.';
  if (v.subject.trim().length < 3) e.subject = 'Bitte gib einen Betreff ein (mindestens 3 Zeichen).';
  if (v.message.trim().length < 10) e.message = 'Bitte beschreibe dein Anliegen (mindestens 10 Zeichen).';
  if (!v.consent) e.consent = 'Bitte bestätige, dass du die Datenschutzerklärung gelesen hast.';
  return e;
}

const FIELD_ORDER = ['name', 'email', 'subject', 'message', 'consent'];

export default function Contact({ presetSubject }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error | mailto | unconfigured
  const formRef = useRef(null);

  // Wird ein Tarif gewählt, wird der Betreff vorbelegt.
  useEffect(() => {
    if (presetSubject) setValues((v) => ({ ...v, subject: presetSubject }));
  }, [presetSubject]);

  const set = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
    if (status !== 'idle' && status !== 'sending') setStatus('idle');
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (values.website) return; // Honeypot: Bots füllen das versteckte Feld aus.

    const found = validate(values);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((k) => found[k]);
    if (firstInvalid) {
      setStatus('idle');
      formRef.current?.elements[firstInvalid]?.focus();
      return;
    }

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };

    setStatus('sending');
    try {
      const result = await deliver({ ...payload, type: 'contact' });
      if (result === 'success') setValues(EMPTY);
      setStatus(result);
    } catch {
      setStatus('error');
    }
  };

  const err = (k) => (errors[k] ? `err-${k}` : undefined);

  return (
    <Section
      id="kontakt"
      className="section-alt"
      eyebrow="Kontakt"
      title="Schreib uns"
      intro="Du hast Fragen zu einem Angebot oder zur Einrichtung? Schick uns eine Nachricht."
    >
      <div className="contact-grid">
        <div className="contact-info">
          <div className="card contact-card">
            <span className="icon-badge">
              <Icon name="mail" size={26} />
            </span>
            <h3>So erreichst du uns</h3>
            <p>
              Nutze das Formular oder WhatsApp. Nenne bei technischen Fragen bitte dein Gerät und die verwendete App,
              damit wir dein Anliegen zuordnen können.
            </p>
            {SITE.contactEmail ? (
              <p>
                <a className="text-link" href={`mailto:${SITE.contactEmail}`}>
                  {SITE.contactEmail}
                </a>
              </p>
            ) : (
              SITE.showPlaceholderNotice && <p className="muted">[PLATZHALTER: Kontakt-E-Mail in site.js eintragen]</p>
            )}
            <p className="muted small">
              Deine Angaben werden gemäß unserer <Link href="/datenschutz" className="text-link">Datenschutzerklärung</Link>{' '}
              verarbeitet.
            </p>
          </div>
        </div>

        <form ref={formRef} className="form card" onSubmit={onSubmit} noValidate aria-describedby="form-status">
          <div className="field">
            <label htmlFor="c-name">Name</label>
            <input
              id="c-name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={set('name')}
              aria-invalid={!!errors.name}
              aria-describedby={err('name')}
            />
            {errors.name && (
              <p className="field-error" id="err-name">
                {errors.name}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="c-email">E-Mail-Adresse</label>
            <input
              id="c-email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              value={values.email}
              onChange={set('email')}
              aria-invalid={!!errors.email}
              aria-describedby={err('email')}
            />
            {errors.email && (
              <p className="field-error" id="err-email">
                {errors.email}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="c-subject">Betreff</label>
            <input
              id="c-subject"
              name="subject"
              type="text"
              value={values.subject}
              onChange={set('subject')}
              aria-invalid={!!errors.subject}
              aria-describedby={err('subject')}
            />
            {errors.subject && (
              <p className="field-error" id="err-subject">
                {errors.subject}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="c-message">Nachricht</label>
            <textarea
              id="c-message"
              name="message"
              rows={5}
              value={values.message}
              onChange={set('message')}
              aria-invalid={!!errors.message}
              aria-describedby={err('message')}
            />
            {errors.message && (
              <p className="field-error" id="err-message">
                {errors.message}
              </p>
            )}
          </div>

          {/* Honeypot – für Menschen unsichtbar */}
          <div className="hp" aria-hidden="true">
            <label htmlFor="c-website">Website</label>
            <input id="c-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
          </div>

          <div className="field field-check">
            <label className="check">
              <input
                type="checkbox"
                name="consent"
                checked={values.consent}
                onChange={set('consent')}
                aria-invalid={!!errors.consent}
                aria-describedby={err('consent')}
              />
              <span>
                Ich habe die <Link href="/datenschutz" className="text-link">Datenschutzerklärung</Link> gelesen und bin
                mit der Verarbeitung meiner Angaben zur Bearbeitung meiner Anfrage einverstanden.
              </span>
            </label>
            {errors.consent && (
              <p className="field-error" id="err-consent">
                {errors.consent}
              </p>
            )}
          </div>

          <button type="submit" className="btn btn-primary btn-block" disabled={status === 'sending'}>
            {status === 'sending' ? 'Wird gesendet …' : 'Nachricht senden'}
            {status !== 'sending' && <Icon name="arrow" size={18} />}
          </button>

          <div id="form-status" className="form-status" role="status" aria-live="polite">
            {status === 'success' && (
              <p className="status status-ok">
                <Icon name="check" size={18} strokeWidth={2.6} />
                <span>Vielen Dank! Deine Nachricht wurde gesendet.</span>
              </p>
            )}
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
                  Dein E-Mail-Programm wurde geöffnet. Bitte sende die Nachricht dort ab – sie wurde noch nicht
                  verschickt.
                </span>
              </p>
            )}
            {status === 'unconfigured' && (
              <p className="status status-warn">
                <Icon name="alert" size={18} />
                <span>
                  Deine Angaben sind vollständig, aber dieses Formular ist noch nicht mit einem E-Mail-Dienst
                  verbunden. Es wurde <strong>keine</strong> Nachricht gesendet.
                </span>
              </p>
            )}
          </div>
        </form>
      </div>
    </Section>
  );
}
