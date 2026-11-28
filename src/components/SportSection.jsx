import { SPORT as S } from '../config/site.js';
import Icon from './Icon.jsx';
import PhotoIcon from './PhotoIcon.jsx';
import CtaButtons from './CtaButtons.jsx';

export default function SportSection() {
  return (
    <section id="sport" className="sport" aria-labelledby="sport-title">
      <div className="sport-bg" aria-hidden="true" />
      <div className="container sport-inner">
        <div>
          <p className="eyebrow">{S.eyebrow}</p>
          <h2 id="sport-title" className="display-h2">
            {S.title} <span className="accent">{S.accent}</span>
          </h2>
          <p className="section-intro showcase-text">{S.text}</p>
          <ul className="tags" aria-label="Sportkategorien">
            {S.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <CtaButtons />
          <p className="fineprint fineprint-left">{S.note}</p>
        </div>
        <ul className="sport-grid" aria-hidden="true">
          {S.cards.map((c) => (
            <li className="sport-card" key={c.title}>
              <span>
                <PhotoIcon name={c.icon} size={52} />
              </span>
              <b>{c.title}</b>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
