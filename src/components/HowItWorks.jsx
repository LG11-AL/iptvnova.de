import { SPECS, STEPS } from '../config/site.js';
import Icon from './Icon.jsx';
import CtaButtons from './CtaButtons.jsx';
import Section from './Section.jsx';

export default function HowItWorks() {
  return (
    <Section
      id="ablauf"
      className="section-alt"
      eyebrow="So funktioniert’s"
      title={<>In drei Schritten <span className="accent">startklar</span></>}
      intro="Kein kompliziertes Setup – so kommst du vom Angebot zur Wiedergabe."
    >
      <ol className="steps">
        {STEPS.map((s, i) => (
          <li className="step" key={s.title}>
            <span className="step-num" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="icon-badge">
              <Icon name={s.icon} size={26} />
            </span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
      <CtaButtons className="cta-pair cta-center" />
      <ul className="specs">
        {SPECS.map((sp) => (
          <li className="spec" key={sp.label}>
            <b>{sp.value}</b>
            <span>{sp.label}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
