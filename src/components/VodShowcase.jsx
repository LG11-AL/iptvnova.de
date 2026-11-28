import { SITE, VOD_SHOWCASE } from '../config/site.js';
import Icon from './Icon.jsx';
import Link from './Link.jsx';

const TYPE_LABEL = { movie: 'Film', series: 'Serie' };

function PosterCard({ title, image, type, genre, year, href }) {
  const meta = [TYPE_LABEL[type], genre, year].filter(Boolean).join(' · ');
  const body = (
    <>
      <div className="poster">
        {image && <img src={image} alt={type ? `Poster: ${title}` : `Sportszene: ${title}`} width="800" height="1200" loading="lazy" decoding="async" />}
      </div>
      <h3 className="poster-title">{title}</h3>
      {meta && <p className="poster-meta">{meta}</p>}
    </>
  );
  return <li className="poster-card">{href ? <Link href={href}>{body}</Link> : body}</li>;
}

export default function VodShowcase({ showcase = VOD_SHOWCASE, id = 'vod', className = '' }) {
  const { eyebrow, title, accent, intro, items } = showcase;
  const visible = items.filter((i) => i.enabled !== false && i.image);

  return (
    <section id={id} className={`vod ${className}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={`${id}-title`}>
            {title} <span className="accent">{accent}</span>
          </h2>
          <p className="section-intro">{intro}</p>
        </header>
      </div>
      <div className="vod-row vod-marquee" role="region" aria-label={eyebrow} tabIndex={0}>
        <div className="vod-track">
          {[0, 1].map((copy) => (
            <ul className="vod-list" key={copy} aria-hidden={copy === 1 ? true : undefined} inert={copy === 1 ? true : undefined}>
              {visible.map((i) => <PosterCard key={i.title} {...i} />)}
            </ul>
          ))}
        </div>
      </div>
      {id === 'vod' && SITE.showPlaceholderNotice && (
        <div className="container">
          <div className="notice notice-warn" role="note">
            <Icon name="alert" size={20} />
            <p>
              <strong>Hinweis:</strong> Titel und Poster sind <strong>originale, fiktive Beispiele</strong> – keine
              realen Filme oder Serien und keine Aussage zum Angebot. Echte Titel (<code>VOD_SHOWCASE</code> in{' '}
              <code>src/config/site.js</code>) erst nach geklärten Rechten und mit lizenzierten Bildern aktivieren.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
