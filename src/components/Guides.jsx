import { GUIDES as G } from '../config/site.js';
import Icon from './Icon.jsx';
import Link from './Link.jsx';
import Section from './Section.jsx';

export default function Guides() {
  return (
    <Section
      id="ratgeber"
      className="section-alt"
      eyebrow={G.eyebrow}
      title={
        <>
          {G.title} <span className="accent">{G.accent}</span>
        </>
      }
      intro={G.intro}
    >
      <ul className="link-grid">
        {G.items.map((g) => (
          <li key={g.title}>
            <Link href={g.href} className="card link-card">
              <h3>{g.title}</h3>
              <p>{g.text}</p>
              <span className="link-more">
                Mehr erfahren <Icon name="arrow" size={16} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="seo-next"><Link className="text-link" href="/ratgeber">Alle Anleitungen und Entscheidungshilfen ansehen</Link></p>
    </Section>
  );
}
