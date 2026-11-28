import { useState } from 'react';
import { FAQ } from '../config/site.js';
import Icon from './Icon.jsx';
import Section from './Section.jsx';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Section id="faq" eyebrow="FAQ" title="Häufige Fragen" intro="Die wichtigsten Antworten auf einen Blick.">
      <div className="faq">
        {FAQ.map((item, i) => {
          const open = openIndex === i;
          return (
            <div className={`faq-item ${open ? 'is-open' : ''}`} key={item.q}>
              <h3>
                <button
                  type="button"
                  id={`faq-btn-${i}`}
                  aria-expanded={open}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpenIndex(open ? -1 : i)}
                >
                  <span>{item.q}</span>
                  <Icon name="plus" size={22} className="faq-icon" />
                </button>
              </h3>
              <div className="faq-panel" id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-btn-${i}`}>
                <div>
                  <p>{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
