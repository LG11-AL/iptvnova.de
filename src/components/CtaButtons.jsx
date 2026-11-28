import { CTA } from '../config/site.js';
import Icon from './Icon.jsx';
import Link from './Link.jsx';

/**
 * Die beiden einzigen Haupt-Buttons der Website:
 *  – „Kostenlos testen“ → /testen   – „Jetzt starten“ → /preise
 * `size="sm"` für den Header, `className` für Layout-Container (z. B. hero-actions, cta-pair).
 */
export default function CtaButtons({ size, className = 'cta-pair', onClick, itemClass = '' }) {
  const sm = size === 'sm' ? ' btn-sm' : '';
  return (
    <div className={className}>
      <Link href={CTA.trial.href} className={`btn btn-ghost${sm} ${itemClass}`} onClick={onClick}>
        {CTA.trial.label}
      </Link>
      <Link href={CTA.pricing.href} className={`btn btn-primary${sm} ${itemClass}`} onClick={onClick}>
        {CTA.pricing.label} <Icon name="arrow" size={18} />
      </Link>
    </div>
  );
}
