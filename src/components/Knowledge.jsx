import { KNOWLEDGE as K } from '../config/site.js';

export default function Knowledge() {
  return (
    <section id="wissen" className="section knowledge" aria-labelledby="wissen-title">
      <div className="container">
        <div className="knowledge-box">
          <p className="eyebrow">{K.eyebrow}</p>
          <h2 id="wissen-title" className="display-h2">
            {K.title} <span className="accent">{K.accent}</span>
          </h2>
          <div className="knowledge-cols">
            {K.columns.map((c) => (
              <p key={c.slice(0, 24)}>{c}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
