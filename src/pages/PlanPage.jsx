import { useState } from 'react';
import OrderForm from '../components/OrderForm.jsx';
import Icon from '../components/Icon.jsx';
import { BONUS, CTA, DEVICE_OPTIONS, PRICES } from '../config/site.js';

const money = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/**
 * Bestell-Seite je Tarif (/plan/<slug>?geraete=N). Gleiches Formular wie „Kostenlos testen“;
 * Tarif, Geräteanzahl und Preis stammen aus site.js und werden mit der Anfrage mitgesendet.
 */
export default function PlanPage({ plan, search }) {
  const fromUrl = Number(new URLSearchParams(search).get('geraete'));
  const [devices, setDevices] = useState(DEVICE_OPTIONS.includes(fromUrl) ? fromUrl : DEVICE_OPTIONS[0]);

  const price = PRICES[devices][plan.months];
  const deviceLabel = `${devices} ${devices === 1 ? 'Gerät' : 'Geräte'}`;

  return (
    <section className="trial" aria-labelledby="plan-title">
      <div className="trial-glow" aria-hidden="true" />
      <div className="container trial-inner">
        <h1 id="plan-title" className="trial-title">
          Dein Paket: <span className="accent">{plan.name}</span>
        </h1>
        <p className="trial-intro">Gib deine Daten ein und schick die Bestellung ab.</p>

        <div className="plan-summary">
          <div className="plan-summary-main">
            <span className="plan-summary-name">
              {plan.name}
              {plan.badge && <em>★ {plan.badge}</em>}
            </span>
            <span className="plan-summary-sub">
              {plan.duration ? `${plan.duration} · ` : ''}
              {plan.billing}
              {plan.months > 1 ? ` · ≈ ${money.format(price / plan.months)} € pro Monat` : ''}
            </span>
            {plan.bonus && (
              <span className="plan-summary-bonus">
                <Icon name="star" size={16} /> {BONUS.title} {BONUS.text}
              </span>
            )}
          </div>
          <div className="plan-summary-side">
            <label className="plan-summary-devices">
              <span className="sr-only">Anzahl der Geräte</span>
              <select value={devices} onChange={(e) => setDevices(Number(e.target.value))} aria-label="Anzahl der Geräte">
                {DEVICE_OPTIONS.map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Gerät' : 'Geräte'}
                  </option>
                ))}
              </select>
            </label>
            <span className="plan-summary-price" aria-label={`${price} Euro`}>
              {price} €
            </span>
          </div>
        </div>

        <OrderForm
          key={plan.slug}
          type="order"
          subject={`Bestellung: ${plan.name} (${deviceLabel})`}
          submitLabel={CTA.pricing.label}
          meta={{ Tarif: plan.name, Geräte: devices, Preis: `${price} €` }}
          success={{
            title: 'Glückwunsch zu deiner Bestellung!',
            text: `Wir haben deine Bestellung für „${plan.name} · ${deviceLabel}“ erhalten und sie wird gerade bearbeitet.`,
            note: 'Wir melden uns in Kürze bei dir.',
          }}
        />
      </div>
    </section>
  );
}
