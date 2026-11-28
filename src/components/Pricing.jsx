import { useRef, useState } from 'react';
import {
  BONUS,
  DEVICE_OPTIONS,
  DURATIONS,
  PLAN_FEATURES,
  PRICES,
  PRICING_INTRO,
  SAVINGS_REFERENCE_MONTHS,
  SITE,
} from '../config/site.js';
import Icon from './Icon.jsx';
import Link from './Link.jsx';
import Section from './Section.jsx';

const money = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Ersparnis in % gegenüber dem hochgerechneten Referenzpreis – 0, wenn nicht gültig/anwendbar. */
function savingsPercent(plan, prices) {
  if (plan.savings === false || !SAVINGS_REFERENCE_MONTHS) return 0;
  const refTotal = prices[SAVINGS_REFERENCE_MONTHS];
  const price = prices[plan.months];
  if (!(refTotal > 0) || !(price > 0) || plan.months <= SAVINGS_REFERENCE_MONTHS) return 0;
  const reference = (refTotal / SAVINGS_REFERENCE_MONTHS) * plan.months;
  const pct = Math.round((1 - price / reference) * 100);
  return pct > 0 && pct < 100 ? pct : 0;
}

function FeaturedPlanBadge({ children }) {
  return <span className="plan-badge">★ {children}</span>;
}

function SavingsBadge({ percent }) {
  return <span className="plan-save">Spare {percent} %</span>;
}

function PricingFeatureList({ features, deviceLabel }) {
  return (
    <ul className="plan-features">
      {features.map((f, i) => (
        <li key={i}>
          <Icon name="check" size={18} strokeWidth={2.6} />
          <span>{f.replace('{devices}', deviceLabel)}</span>
        </li>
      ))}
    </ul>
  );
}

function OptionalBonusCard({ title, text }) {
  return (
    <div className="plan-bonus">
      <Icon name="star" size={24} />
      <div>
        <strong>{title}</strong>
        <span>{text}</span>
      </div>
    </div>
  );
}

function PricingCard({ plan, prices, deviceLabel, devices, headingLevel = 'h3' }) {
  const Heading = headingLevel;
  const price = prices[plan.months];
  const save = savingsPercent(plan, prices);
  const features = plan.features || PLAN_FEATURES;

  return (
    <article className={`plan ${plan.featured ? 'is-featured' : ''}`}>
      {plan.featured && <FeaturedPlanBadge>{plan.badge}</FeaturedPlanBadge>}
      <Heading>{plan.name}</Heading>
      <p className="plan-devices">
        {plan.duration ? `${plan.duration} · ` : ''}
        {deviceLabel}
      </p>
      <p className="plan-price" aria-label={`${price} Euro`}>
        <span className="amount" key={`${deviceLabel}-${plan.months}`}>
          {price}
        </span>
        <span className="currency" aria-hidden="true">
          €
        </span>
      </p>
      <p className="plan-period">{plan.billing}</p>
      <p className="plan-monthly">{plan.months > 1 ? `≈ ${money.format(price / plan.months)} € pro Monat` : ' '}</p>
      <div className="plan-save-wrap">{save > 0 && <SavingsBadge percent={save} />}</div>
      {plan.bonus && <OptionalBonusCard title={BONUS.title} text={BONUS.text} />}
      <PricingFeatureList features={features} deviceLabel={deviceLabel} />
      <Link
        href={`/plan/${plan.slug}?geraete=${devices}`}
        className={`btn btn-block ${plan.featured ? 'btn-primary' : 'btn-ghost'}`}
        aria-label={`${plan.cta}: ${plan.name}, ${deviceLabel}, ${price} Euro`}
      >
        {plan.cta} <Icon name="arrow" size={18} />
      </Link>
    </article>
  );
}

export default function Pricing({ asH1 = false }) {
  const [devices, setDevices] = useState(1);
  const [slide, setSlide] = useState(0);
  const trackRef = useRef(null);

  const prices = PRICES[devices];
  const deviceLabel = `${devices} ${devices === 1 ? 'Gerät' : 'Geräte'}`;
  const anySavings = DURATIONS.some((d) => savingsPercent(d, prices) > 0);

  // Pfeiltasten im Tab-Schalter
  const onKeyDown = (e) => {
    const i = DEVICE_OPTIONS.indexOf(devices);
    let next = i;
    if (e.key === 'ArrowRight') next = Math.min(i + 1, DEVICE_OPTIONS.length - 1);
    else if (e.key === 'ArrowLeft') next = Math.max(i - 1, 0);
    else return;
    e.preventDefault();
    setDevices(DEVICE_OPTIONS[next]);
    document.getElementById(`dev-tab-${DEVICE_OPTIONS[next]}`)?.focus();
  };

  // Punkte-Anzeige im Karussell (Mobil)
  const onScroll = () => {
    const el = trackRef.current;
    if (!el || !el.firstElementChild) return;
    const step = el.firstElementChild.getBoundingClientRect().width + 16;
    setSlide(Math.max(0, Math.min(DURATIONS.length - 1, Math.round(el.scrollLeft / step))));
  };

  return (
    <Section id="preise" eyebrow={PRICING_INTRO.eyebrow} title={asH1 ? 'IPTV-Abo: Preise und Pakete' : PRICING_INTRO.title} intro={asH1 ? 'Vergleiche Laufzeiten, Geräteoptionen und Gesamtpreise für dein IPTV-Nova-Abo.' : PRICING_INTRO.intro} asH1={asH1}>
      {SITE.showPlaceholderNotice && (
        <div className="notice notice-warn" role="note">
          <Icon name="alert" size={20} />
          <p>
            <strong>Hinweis:</strong> Die Preise stammen aus deinen Vorgaben. Leistungsliste, Abrechnungstext und Bonus-Box
            sind Platzhalter (<code>src/config/site.js</code>) und müssen vor dem Livegang geprüft
            werden.
          </p>
        </div>
      )}

      <div
        className="device-switch"
        role="tablist"
        aria-label="Anzahl der Geräte"
        style={{ '--i': DEVICE_OPTIONS.indexOf(devices) }}
        onKeyDown={onKeyDown}
      >
        <span className="sw-glider" aria-hidden="true" />
        {DEVICE_OPTIONS.map((n) => (
          <button
            key={n}
            id={`dev-tab-${n}`}
            type="button"
            role="tab"
            aria-selected={devices === n}
            aria-controls="plans-panel"
            tabIndex={devices === n ? 0 : -1}
            aria-label={`${n} ${n === 1 ? 'Gerät' : 'Geräte'}`}
            onClick={() => setDevices(n)}
          >
            <Icon name={n === 1 ? 'user' : 'users'} size={18} />
            <span>
              {n}
              <span className="sw-txt"> {n === 1 ? 'Gerät' : 'Geräte'}</span>
            </span>
          </button>
        ))}
      </div>
      <p className="device-hint">Wähle, auf wie vielen Geräten gleichzeitig geschaut wird. Ideal für Familien.</p>

      <div
        className="plans"
        id="plans-panel"
        role="tabpanel"
        aria-labelledby={`dev-tab-${devices}`}
        ref={trackRef}
        onScroll={onScroll}
      >
        {DURATIONS.map((plan) => (
          <PricingCard
            headingLevel={asH1 ? 'h2' : 'h3'}
            key={plan.months}
            plan={plan}
            prices={prices}
            deviceLabel={deviceLabel}
            devices={devices}
          />
        ))}
      </div>
      <div className="plans-dots" aria-hidden="true">
        {DURATIONS.map((d, i) => (
          <i key={d.months} className={i === slide ? 'active' : ''} />
        ))}
      </div>
      <p className="fineprint">
        Alle Preise in Euro.
        {anySavings &&
          ` Die Ersparnis bezieht sich auf den ${SAVINGS_REFERENCE_MONTHS}-Monats-Preis, hochgerechnet auf die jeweilige Laufzeit (gleiche Geräteanzahl).`}
      </p>
    </Section>
  );
}
