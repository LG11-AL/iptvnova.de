import { VOD_SHOWCASE } from '../config/site.js';
import Icon from './Icon.jsx';
import CtaButtons from './CtaButtons.jsx';

// Dekorativer Hintergrund: die eigenen (fiktiven) Platzhalter-Poster, schräg und stark abgedunkelt
const backdrop = VOD_SHOWCASE.items.filter((i) => i.enabled && i.image).map((i) => i.image);
const columns = [0, 1, 2].map((c) => [0, 1].flatMap(() => backdrop.filter((_, i) => i % 3 === c)));

export default function Hero() {
  return (
    <section className="hero" id="start" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-posters" aria-hidden="true">
        {columns.map((col, c) => (
          <div key={c} className={`hero-col hero-col-${c}`}>
            {col.map((src, i) => (
              <img key={i} src={src} alt="" width="200" height="300" loading="lazy" decoding="async" />
            ))}
          </div>
        ))}
      </div>
      <div className="hero-shade" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Streaming-Lösungen für Deutschland</p>
          <h1 id="hero-title">
            IPTV für Deutschland. <span className="accent">Dein Streaming-Erlebnis.</span>
          </h1>
          <p className="lead">
            Vergleiche IPTV-Tarife für deinen Haushalt, teste die Wiedergabe auf deinem Gerät und finde die passende
            Anleitung für Apps und Einrichtung.
          </p>
          <CtaButtons className="hero-actions" />
          <ul className="hero-points">
            <li>
              <Icon name="check" size={16} strokeWidth={2.6} /> Einfache Einrichtung
            </li>
            <li>
              <Icon name="check" size={16} strokeWidth={2.6} /> Flexible Geräte
            </li>
            <li>
              <Icon name="check" size={16} strokeWidth={2.6} /> Transparente Informationen
            </li>
          </ul>
        </div>

        {/* Fernseher mit Foto auf dem Bildschirm (rein dekorativ) */}
        <div className="hero-tv" aria-hidden="true">
          <div className="tv">
            <div className="tv-screen">
              <img
                src="/hero.webp"
                srcSet="/hero-800.webp 800w, /hero.webp 1250w"
                sizes="(max-width: 900px) 92vw, 46vw"
                width="1250"
                height="833"
                alt=""
                fetchPriority="high"
                decoding="async"
              />
              <span className="tv-live">
                <i /> LIVE
              </span>
              <span className="tv-4k">4K UHD</span>
              <div className="tv-caption">
                <strong>Live-Sport in 4K</strong>
                <span>Beispielbild · Umfang je nach Angebot</span>
                <div className="tv-bar">
                  <i />
                </div>
              </div>
            </div>
            <div className="tv-stand" />
          </div>

          <div className="hero-float hero-float-a">
            <span className="hero-float-icon">
              <Icon name="bolt" size={20} />
            </span>
            <div>
              <strong>Einrichtung</strong>
              <span>in wenigen Schritten</span>
            </div>
          </div>
          <div className="hero-float hero-float-b">
            <span className="hero-float-icon">
              <Icon name="film" size={20} />
            </span>
            <div>
              <strong>Filme &amp; Serien</strong>
              <span>auf Abruf (VOD)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
