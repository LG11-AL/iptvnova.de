import { LEGAL_LINKS, NAV, SITE } from '../config/site.js';
import Link from './Link.jsx';
import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>Moderne Streaming-Lösungen mit einfacher Einrichtung und flexibler Geräteunterstützung.</p>
        </div>

        <nav aria-label="Seitenübersicht">
          <h2 className="footer-title">Seiten</h2>
          <ul>
            <li><Link href="/ratgeber/iptv-anbieter-vergleichen">IPTV-Anbieter vergleichen</Link></li>
            <li><Link href="/ratgeber/iptv-einrichten">IPTV einrichten</Link></li>
            <li><Link href="/ratgeber/iptv-ruckelt">Hilfe bei Wiedergabeproblemen</Link></li>
            {NAV.slice(1).map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Rechtliches">
          <h2 className="footer-title">Rechtliches</h2>
          <ul>
            {LEGAL_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} {SITE.name}. Alle Rechte vorbehalten.
        </p>
        <p className="footer-note">
          Verfügbarkeit von Inhalten und Funktionen richtet sich nach dem jeweiligen Angebot. Alle genannten Marken
          gehören ihren jeweiligen Inhabern.
        </p>
      </div>
    </footer>
  );
}
