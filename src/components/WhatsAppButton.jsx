import { SITE } from '../config/site.js';
import Link from './Link.jsx';

/** Schwebender, animierter WhatsApp-Button. Konfiguration: SITE.whatsapp in src/config/site.js */
export default function WhatsAppButton() {
  const { enabled, number, message } = SITE.whatsapp;
  if (!enabled) return null;

  const digits = String(number || '').replace(/\D/g, '');
  const hasNumber = digits.length >= 8;
  const href = hasNumber ? `https://iptv-kontakt.pages.dev/nova?text=${encodeURIComponent(message)}` : '/#kontakt';
  const label = hasNumber ? 'Per WhatsApp schreiben' : 'Kontakt aufnehmen';

  const icon = (
    <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M16.04 3C8.84 3 3 8.8 3 15.97c0 2.29.6 4.52 1.74 6.49L3 29l6.7-1.72a13.1 13.1 0 0 0 6.34 1.62c7.2 0 13.04-5.8 13.04-12.97S23.24 3 16.04 3Zm0 23.7c-1.95 0-3.86-.52-5.53-1.5l-.4-.23-3.98 1.02 1.06-3.84-.26-.4a10.6 10.6 0 0 1-1.63-5.63c0-5.8 4.76-10.52 10.6-10.52s10.6 4.72 10.6 10.52-4.76 10.58-10.46 10.58Zm5.82-7.9c-.32-.16-1.88-.92-2.17-1.03-.29-.1-.5-.16-.72.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.58-.95-.84-1.59-1.88-1.77-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.72-.98-2.36-.26-.62-.52-.53-.72-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.08 1.31 3.3c.16.21 2.26 3.44 5.46 4.82.76.33 1.36.52 1.82.67.77.24 1.46.21 2.01.13.61-.09 1.88-.77 2.14-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z"
      />
    </svg>
  );

  const external = hasNumber;
  return external ? (
    <a className="wa-fab" href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
      <span className="wa-ring" aria-hidden="true" />
      <span className="wa-ring wa-ring-2" aria-hidden="true" />
      {icon}
    </a>
  ) : (
    <Link className="wa-fab" href={href} aria-label={label}>
      <span className="wa-ring" aria-hidden="true" />
      <span className="wa-ring wa-ring-2" aria-hidden="true" />
      {icon}
    </Link>
  );
}
