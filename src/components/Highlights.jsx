import { HIGHLIGHTS, SITE } from '../config/site.js';
import Icon from './Icon.jsx';
import PhotoIcon from './PhotoIcon.jsx';
import Link from './Link.jsx';

/** Drei kurze Vertrauens-Hinweise */
function TrustIndicators({ items }) {
  return (
    <ul className="trust-row">
      {items.map((t) => (
        <li key={t.text}>
          <Icon name="check-circle" size={20} />
          <span>{t.text}</span>
        </li>
      ))}
    </ul>
  );
}

/** Eine Kennzahl */
function StatisticsCard({ value, label }) {
  return (
    <div className="stat">
      {/* dt (Bezeichnung) steht im DOM zuerst; per CSS erscheint der Wert optisch darüber. */}
      <dt className="stat-label">{label}</dt>
      <dd className="stat-value">{value}</dd>
    </div>
  );
}

function StatisticsPanel({ stats }) {
  return (
    <dl className="stats" aria-label="Kennzahlen">
      {stats.map((s) => (
        <StatisticsCard key={s.label} {...s} />
      ))}
    </dl>
  );
}

/** Kategorie-Pille – nur klickbar, wenn ein Ziel konfiguriert ist */
function StreamingCategoryButton({ icon, label, href }) {
  const inner = (
    <>
      <span className="cat-icon" aria-hidden="true">
        <PhotoIcon name={icon} size={30} />
      </span>
      <span>{label}</span>
    </>
  );
  return (
    <li>
      {href ? (
        <Link href={href} className="cat-pill is-link">
          {inner}
        </Link>
      ) : (
        <span className="cat-pill">{inner}</span>
      )}
    </li>
  );
}

function StreamingCategoryNavigation({ categories }) {
  return (
    // Laufband: läuft automatisch (stoppt bei Hover/Fokus); bei "Bewegung reduzieren" statisch und seitlich scrollbar.
    <div className="cats" role="region" aria-label="Kategorien" tabIndex={0}>
      <div className="cats-track">
        {[0, 1].map((copy) => (
          <ul className="cats-list" key={copy} aria-hidden={copy === 1 ? true : undefined}>
            {categories.map((c) => (
              <StreamingCategoryButton key={c.label} {...c} />
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Highlights() {
  const { trust, stats, categories } = HIGHLIGHTS;
  const hasUnverified = [...trust, ...stats].some((x) => x.verified === false);

  return (
    <section className="highlights" aria-label="Auf einen Blick">
      <div className="container">
        <TrustIndicators items={trust} />
        <StatisticsPanel stats={stats} />
        {SITE.showPlaceholderNotice && hasUnverified && (
          <div className="notice notice-warn" role="note">
            <Icon name="alert" size={20} />
            <p>
              <strong>Hinweis:</strong> Kennzahlen, Vertrauens-Hinweise und Kategorien sind <strong>nicht geprüfte
              Platzhalter</strong> (<code>HIGHLIGHTS</code> in <code>src/config/site.js</code>). Nur veröffentlichen, wenn
              sie den tatsächlichen, lizenzierten Leistungsumfang korrekt beschreiben.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
