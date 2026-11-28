import { CONTENT_SHOWCASE as C } from '../config/site.js';
import Icon from './Icon.jsx';
import CtaButtons from './CtaButtons.jsx';

export default function ContentShowcase() {
  return (
    <section id="inhalte" className="section" aria-labelledby="inhalte-title">
      <div className="container showcase">
        <div>
          <p className="eyebrow">{C.eyebrow}</p>
          <h2 id="inhalte-title" className="display-h2">
            {C.title} <span className="accent">{C.accent}</span>
          </h2>
          <p className="section-intro showcase-text">{C.text}</p>
          <ul className="check-list">
            {C.bullets.map((b) => (
              <li key={b}>
                <Icon name="check-circle" size={22} />
                {b}
              </li>
            ))}
          </ul>
          <CtaButtons />
          <p className="fineprint fineprint-left">{C.note}</p>
        </div>
        <ul className="tiles" aria-label="Kategorien">
          {C.tiles.map((t, i) => (
            <li className={`tile t${i + 1}`} key={t.title}>
              <img className="tile-image" src={t.image} alt="" width="320" height="240" loading="lazy" decoding="async" />
              <b>{t.title}</b>
              <small>{t.sub}</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
