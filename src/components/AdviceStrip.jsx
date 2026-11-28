import { ADVICE_STRIP } from '../config/site.js';
import Icon from './Icon.jsx';
import CtaButtons from './CtaButtons.jsx';

/** Schmaler Banner unter dem Hero. Über ADVICE_STRIP.enabled abschaltbar. */
export default function AdviceStrip() {
  const { enabled, icon, title, text } = ADVICE_STRIP;
  if (!enabled) return null;
  return (
    <section className="advice-wrap" aria-label={title}>
      <div className="container">
        <div className="advice">
          <span className="advice-icon">
            <Icon name={icon} size={30} />
          </span>
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <CtaButtons className="advice-cta" />
        </div>
      </div>
    </section>
  );
}
