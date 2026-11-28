import { REVIEWS } from '../config/site.js';
import Icon from './Icon.jsx';
import Section from './Section.jsx';

/** Nur sichtbar, wenn echte Kundenstimmen in REVIEWS eingetragen sind. */
export default function Reviews() {
  if (!REVIEWS.length) return null;
  return (
    <Section
      id="bewertungen"
      eyebrow="Kundenstimmen"
      title={
        <>
          Was unsere <span className="accent">Kunden sagen</span>
        </>
      }
    >
      <ul className="grid grid-3 reviews">
        {REVIEWS.map((r) => (
          <li className="card review" key={r.name + r.text}>
            <div className="stars" aria-label={`${r.rating ?? 5} von 5 Sternen`}>
              {Array.from({ length: r.rating ?? 5 }).map((_, i) => (
                <Icon key={i} name="star" size={18} />
              ))}
            </div>
            <p>{r.text}</p>
            <strong>{r.name}</strong>
          </li>
        ))}
      </ul>
    </Section>
  );
}
