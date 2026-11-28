import { useEffect, useState } from 'react';
import { NAV } from '../config/site.js';
import CtaButtons from './CtaButtons.jsx';
import Icon from './Icon.jsx';
import Link from './Link.jsx';
import Logo from './Logo.jsx';

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Escape schließt das Menü; Scrollen im Hintergrund sperren, solange es offen ist.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth > 900 && setOpen(false);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="header">
      <a className="skip-link" href="#main">
        Zum Inhalt springen
      </a>
      <div className="container header-inner">
        <Logo />

        <nav id="primary-nav" className={`nav ${open ? 'is-open' : ''}`} aria-label="Hauptnavigation">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={close}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <CtaButtons className="nav-cta-mobile" itemClass="btn-wide" onClick={close} />
        </nav>

        <div className="header-actions">
          <CtaButtons className="header-cta" size="sm" />
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="primary-nav"
            aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}
