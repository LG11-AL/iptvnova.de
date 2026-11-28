import { CTA_BOX as C } from '../config/site.js';
import Icon from './Icon.jsx';
import CtaButtons from './CtaButtons.jsx';

export default function CtaBox() {
  return (
    <section id="los" className="section" aria-labelledby="los-title">
      <div className="container">
        <div className="cta-box">
          <p className="eyebrow">{C.eyebrow}</p>
          <h2 id="los-title" className="display-h2">
            {C.title} <span className="accent">{C.accent}</span>
          </h2>
          <p className="section-intro">{C.text}</p>
          <CtaButtons className="cta-pair cta-center" />
          <ul className="cta-perks">
            {C.perks.map((p) => (
              <li key={p}>
                <Icon name="check-circle" size={18} />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
