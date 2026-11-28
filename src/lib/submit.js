import { SITE } from '../config/site.js';

const EMAILJS_URL = 'https://api.emailjs.com/api/v1.0/email/send';

/**
 * Sendet eine Formular-Anfrage.
 * Reihenfolge: EmailJS → eigener Endpunkt → E-Mail-Programm (mailto) → „nicht konfiguriert“.
 * Rückgabe: 'success' | 'mailto' | 'unconfigured'. Wirft bei Fehlern (dann wurde NICHT gesendet).
 *
 * payload: { type, name, email, subject, message, phone?, country?, notes?, plan?, devices?, price? }
 */
export async function deliver(payload) {
  const ej = SITE.emailjs;
  if (ej?.serviceId && ej.templateId && ej.publicKey) {
    const dash = (v) => (v === undefined || v === null || String(v).trim() === '' ? '–' : String(v));
    const res = await fetch(EMAILJS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: ej.serviceId,
        template_id: ej.templateId,
        user_id: ej.publicKey,
        template_params: {
          // gängige Variablennamen, damit die EmailJS-Vorlage egal welche davon nutzt
          title: payload.subject,
          subject: payload.subject,
          message: payload.message,
          name: dash(payload.name),
          from_name: dash(payload.name),
          email: dash(payload.email),
          from_email: dash(payload.email),
          reply_to: payload.email || SITE.contactEmail,
          to_email: SITE.contactEmail,
          phone: dash(payload.phone),
          country: dash(payload.country),
          notes: dash(payload.notes),
          type: payload.type || 'contact',
          plan: dash(payload.plan),
          devices: dash(payload.devices),
          price: dash(payload.price),
          time: new Date().toLocaleString('de-DE', { dateStyle: 'medium', timeStyle: 'short' }),
        },
      }),
    });
    if (!res.ok) throw new Error(`EmailJS ${res.status}`);
    return 'success';
  }

  if (SITE.formEndpoint) {
    const res = await fetch(SITE.formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return 'success';
  }

  if (SITE.contactEmail) {
    window.location.href = `mailto:${SITE.contactEmail}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.message)}`;
    return 'mailto';
  }

  return 'unconfigured';
}

/** true, wenn Absenden wirklich eine Nachricht verschickt (nicht nur mailto). */
export const canSendDirectly = () =>
  Boolean((SITE.emailjs?.serviceId && SITE.emailjs.templateId && SITE.emailjs.publicKey) || SITE.formEndpoint);

/**
 * Automatischer Testzugang: ruft die Server-Funktion /api/trial auf (legt den Zugang an und mailt die Logins).
 * Rückgabe: 'ok' | 'limit' | 'email' | 'failed'. Bei 'failed' sollte der Aufrufer auf deliver() zurückfallen.
 */
export async function requestTrial({ name, email, phone, country, notes }) {
  try {
    const res = await fetch('/api/trial', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone, country, notes, website: '' }),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.ok === true) return 'ok';
    if (res.status === 429) return 'limit';
    if (res.status === 400 && data?.error === 'email') return 'email';
    return 'failed';
  } catch {
    return 'failed';
  }
}
