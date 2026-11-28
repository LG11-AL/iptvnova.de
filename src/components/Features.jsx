import { FEATURES } from '../config/site.js';
import Icon from './Icon.jsx';
import Section from './Section.jsx';

export default function Features() {
  return (
    <Section
      id="funktionen"
      eyebrow="Funktionen"
      title={<>Streaming, das <span className="accent">einfach funktioniert</span></>}
      intro="Alles, was du für einen entspannten Start brauchst – klar erklärt und ohne unnötige Komplexität."
    >
      <div className="bento">
        {FEATURES.map((f, i) => (
          <article className={`card feature ${i < 2 ? 'wide' : ''}`} key={f.title}>
            <span className="icon-badge">
              <Icon name={f.icon} size={26} />
            </span>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
            {f.badges && (
              <div className="res-badges" aria-hidden="true">
                {f.badges.map((b) => (
                  <span key={b}>{b}</span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
      <p className="fineprint">
        Verfügbarkeit und Umfang einzelner Funktionen hängen vom gewählten Angebot, deinem Gerät und deiner
        Internetverbindung ab.
      </p>
    </Section>
  );
}
