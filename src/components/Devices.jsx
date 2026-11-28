import { DEVICES } from '../config/site.js';
import Icon from './Icon.jsx';
import Section from './Section.jsx';

export default function Devices() {
  return (
    <Section
      id="geraete"
      className="section-alt"
      eyebrow="Geräte"
      title="Auf deinen Bildschirmen zu Hause"
      intro="Streame dort, wo es für dich am bequemsten ist – vom Wohnzimmer-Fernseher bis zum Smartphone."
    >
      <ul className="grid grid-3 device-grid">
        {DEVICES.map((d) => (
          <li className="card device" key={d.title}>
            <span className="device-icon">
              <Icon name={d.icon} size={34} strokeWidth={1.5} />
            </span>
            <div>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="notice" role="note">
        <Icon name="info" size={20} />
        <p>
          <strong>Hinweis zur Kompatibilität:</strong> Ob dein Gerät unterstützt wird, hängt von der verwendeten
          Anwendung und dem jeweils autorisierten Dienst ab. Die Nennung eines Gerätetyps ist keine Garantie für
          Kompatibilität.
        </p>
      </div>
    </Section>
  );
}
