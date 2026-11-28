import { useCallback, useEffect, useRef, useState } from 'react';
import { PROGRAM_SLIDER, SITE } from '../config/site.js';
import Icon from './Icon.jsx';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function Slide({ tag, title, text, icon, tone, image, focus = 50, clone }) {
  return (
    <article className="slide" aria-hidden={clone ? true : undefined}>
      <div
        className={`slide-art tone-${tone} ${image ? 'has-image' : ''}`}
        style={image ? { backgroundImage: `url(${image})`, backgroundPosition: `${focus}% 50%` } : undefined}
        aria-hidden="true"
      >
        {!image && <Icon name={icon} size={150} strokeWidth={1.1} className="slide-icon" />}
      </div>
      <span className="slide-tag">{tag}</span>
      {image && (
        <span className="slide-chip" aria-hidden="true">
          <Icon name={icon} size={22} strokeWidth={1.6} />
        </span>
      )}
      <div className="slide-body">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </article>
  );
}

const SPEED = 46; // px pro Sekunde

export default function ProgramSlider() {
  const { eyebrow, title, accent, slides } = PROGRAM_SLIDER;
  const trackRef = useRef(null);
  const thumbRef = useRef(null);
  const [userPaused, setUserPaused] = useState(prefersReducedMotion);
  const hold = useRef({ hover: false, focus: false, touch: false, drag: false, visible: true, until: 0 });
  const userPausedRef = useRef(userPaused);
  userPausedRef.current = userPaused;

  // Endlos-Schleife: drei identische Durchläufe, wir bleiben im mittleren
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    let raf = 0;
    let last = 0;
    let pos = 0;
    let written = -1;
    let setW = 0;
    let lastScroll = 0;

    const measure = () => {
      const cards = el.querySelectorAll('.slide');
      const n = slides.length;
      if (cards.length >= n * 2) setW = cards[n].offsetLeft - cards[0].offsetLeft;
    };
    const paintThumb = () => {
      if (!thumbRef.current || !setW) return;
      const w = Math.min(100, (el.clientWidth / setW) * 100);
      const ratio = (((el.scrollLeft - setW) % setW) + setW) % setW / setW;
      thumbRef.current.style.width = `${w}%`;
      thumbRef.current.style.left = `${ratio * (100 - w)}%`;
    };
    const home = () => {
      measure();
      if (setW) {
        el.scrollLeft = setW;
        pos = el.scrollLeft;
        written = pos;
      }
      paintThumb();
    };
    const onScroll = () => {
      lastScroll = performance.now();
      paintThumb();
    };

    const tick = (t) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (t - (last || t)) / 1000);
      last = t;
      if (!setW) return;
      const h = hold.current;
      const running = !userPausedRef.current && !h.hover && !h.focus && !h.touch && !h.drag && h.visible && t > h.until;
      if (running) {
        if (el.scrollLeft !== written) pos = el.scrollLeft; // Nutzer hat bewegt
        pos += SPEED * dt;
        if (pos >= setW * 2) pos -= setW;
        el.scrollLeft = pos;
        written = el.scrollLeft;
      } else if (t - lastScroll > 140) {
        // im Ruhezustand unauffällig zurück in den mittleren Durchlauf springen
        if (el.scrollLeft < setW * 0.6) el.scrollLeft += setW;
        else if (el.scrollLeft > setW * 2.2) el.scrollLeft -= setW;
        pos = el.scrollLeft;
        written = pos;
      }
    };

    home();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', home);
    const io = new IntersectionObserver(([e]) => { hold.current.visible = e.isIntersecting; }, { threshold: 0.1 });
    io.observe(el);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', home);
      io.disconnect();
    };
  }, [slides.length]);

  const move = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('.slide');
    const step = card ? card.getBoundingClientRect().width + 22 : 400;
    hold.current.until = performance.now() + 1400;
    el.scrollBy({ left: dir * step, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  // Maus-Ziehen (Touch scrollt nativ)
  const drag = useRef({ x: 0, left: 0 });
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    hold.current.drag = true;
    drag.current = { x: e.clientX, left: trackRef.current.scrollLeft };
    trackRef.current.setPointerCapture(e.pointerId);
    trackRef.current.classList.add('is-dragging');
  };
  const onPointerMove = (e) => {
    if (!hold.current.drag) return;
    trackRef.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
  };
  const endDrag = () => {
    if (!hold.current.drag) return;
    hold.current.drag = false;
    hold.current.until = performance.now() + 600;
    trackRef.current.classList.remove('is-dragging');
  };
  const touchTimer = useRef(0);

  return (
    <section id="programm" className="program" aria-labelledby="programm-title">
      <div className="container">
        <div className="program-head">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 id="programm-title">
              {title} <span className="accent">{accent}</span>
            </h2>
          </div>
          <div className="slider-arrows">
            <button
              type="button"
              className="slider-btn"
              aria-label={userPaused ? 'Automatisches Abspielen starten' : 'Automatisches Abspielen pausieren'}
              aria-pressed={userPaused}
              onClick={() => setUserPaused((v) => !v)}
            >
              <Icon name={userPaused ? 'play' : 'pause'} size={18} />
            </button>
            <button type="button" className="slider-btn" aria-label="Zurück" onClick={() => move(-1)}>
              <Icon name="arrow" size={20} className="flip" />
            </button>
            <button type="button" className="slider-btn" aria-label="Weiter" onClick={() => move(1)}>
              <Icon name="arrow" size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* tabIndex=0: per Tastatur fokussierbar und mit den Pfeiltasten seitlich scrollbar */}
      <div
        className="slider"
        ref={trackRef}
        role="region"
        aria-label="Highlights (läuft automatisch, seitlich scrollbar)"
        tabIndex={0}
        onMouseEnter={() => { hold.current.hover = true; }}
        onMouseLeave={() => { hold.current.hover = false; endDrag(); }}
        onFocus={() => { hold.current.focus = true; }}
        onBlur={() => { hold.current.focus = false; }}
        onTouchStart={() => { clearTimeout(touchTimer.current); hold.current.touch = true; }}
        onTouchEnd={() => { touchTimer.current = setTimeout(() => { hold.current.touch = false; }, 2500); }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {[0, 1, 2].map((copy) =>
          slides.map((s) => (
            <Slide key={`${copy}-${s.title}`} {...s} clone={copy !== 1} />
          ))
        )}
      </div>

      <div className="container">
        <div className="slider-progress" aria-hidden="true">
          <i ref={thumbRef} />
        </div>
        {SITE.showPlaceholderNotice && (
          <div className="notice notice-warn" role="note">
            <Icon name="alert" size={20} />
            <p>
              <strong>Hinweis:</strong> Die Karten sind eigene Grafik-Platzhalter, keine echten Programmfotos. Texte und
              Inhalte (<code>PROGRAM_SLIDER</code> in <code>src/config/site.js</code>) vor Livegang prüfen; nur Bilder mit
              Rechten verwenden.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
