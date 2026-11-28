/**
 * Eigene, schattierte Kategorie-Icons (Vektorgrafik, 128×128).
 * Originale Illustrationen im "3D/foto-nahen" Look – keine Emojis, keine Fremdbilder, auf jedem
 * Gerät identisch. Neue Icons: unten in ICONS ergänzen und den Namen in src/config/site.js verwenden.
 */

const pent = (cx, cy, r, rot) =>
  Array.from({ length: 5 }, (_, i) => {
    const a = ((rot + i * 72) * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
const pts = (arr) => arr.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ');
const polar = (cx, cy, r, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)];

/** weicher Bodenschatten */
const Shadow = ({ id, cx = 64, cy = 118, rx = 38, ry = 6 }) => (
  <>
    <radialGradient id={`${id}-sh`}>
      <stop offset="0" stopColor="#000" stopOpacity=".55" />
      <stop offset="1" stopColor="#000" stopOpacity="0" />
    </radialGradient>
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id}-sh)`} />
  </>
);

/** Kugel-Schattierung + Glanzlicht über einem Kreis */
const Sphere = ({ id, cx = 64, cy = 60, r = 50, rim = 0.4 }) => (
  <>
    <radialGradient id={`${id}-rim`} cx=".5" cy=".5" r=".5">
      <stop offset=".62" stopColor="#000" stopOpacity="0" />
      <stop offset="1" stopColor="#000" stopOpacity={rim} />
    </radialGradient>
    <radialGradient id={`${id}-hi`} cx=".5" cy=".5" r=".5">
      <stop offset="0" stopColor="#fff" stopOpacity=".75" />
      <stop offset="1" stopColor="#fff" stopOpacity="0" />
    </radialGradient>
    <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-rim)`} />
    <ellipse cx={cx - r * 0.36} cy={cy - r * 0.42} rx={r * 0.34} ry={r * 0.22} fill={`url(#${id}-hi)`} transform={`rotate(-32 ${cx - r * 0.36} ${cy - r * 0.42})`} />
  </>
);

function Football() {
  const id = 'pi-fb';
  const c = [64, 58];
  const R = 50;
  const center = pent(c[0], c[1], 17, -90);
  const outer = Array.from({ length: 5 }, (_, k) => {
    const ang = -90 + k * 72;
    const [ox, oy] = polar(c[0], c[1], 49, ang);
    return { ang, pts: pent(ox, oy, 17, ang + 180) };
  });
  return (
    <>
      <defs>
        <radialGradient id={`${id}-b`} cx=".38" cy=".32" r=".8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".6" stopColor="#eceef4" />
          <stop offset="1" stopColor="#b4b8c6" />
        </radialGradient>
        <radialGradient id={`${id}-p`} cx=".4" cy=".35" r=".8">
          <stop offset="0" stopColor="#3a3b47" />
          <stop offset="1" stopColor="#0e0e14" />
        </radialGradient>
        <clipPath id={`${id}-c`}>
          <circle cx={c[0]} cy={c[1]} r={R} />
        </clipPath>
      </defs>
      <Shadow id={id} cy={116} />
      <circle cx={c[0]} cy={c[1]} r={R} fill={`url(#${id}-b)`} />
      <g clipPath={`url(#${id}-c)`} stroke="#9a9eae" strokeWidth="1.6" strokeLinejoin="round">
        {center.map((p, i) => {
          return <line key={i} x1={p[0]} y1={p[1]} x2={polar(c[0], c[1], 32, -90 + i * 72)[0]} y2={polar(c[0], c[1], 32, -90 + i * 72)[1]} />;
        })}
        {outer.map((o, k) => {
          const next = outer[(k + 1) % 5];
          const a = o.pts[1];
          const b = next.pts[4];
          return <line key={`l${k}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />;
        })}
        {outer.map((o, k) => {
          const [x, y] = o.pts[1];
          const [ex, ey] = polar(c[0], c[1], 70, o.ang + 36);
          return <line key={`e${k}`} x1={x} y1={y} x2={ex} y2={ey} />;
        })}
        <polygon points={pts(center)} fill={`url(#${id}-p)`} stroke="#0e0e14" />
        {outer.map((o, k) => (
          <polygon key={`o${k}`} points={pts(o.pts)} fill={`url(#${id}-p)`} stroke="#0e0e14" />
        ))}
      </g>
      <Sphere id={id} cx={c[0]} cy={c[1]} r={R} rim={0.42} />
    </>
  );
}

function Basketball() {
  const id = 'pi-bb';
  return (
    <>
      <defs>
        <radialGradient id={`${id}-b`} cx=".38" cy=".3" r=".85">
          <stop offset="0" stopColor="#ffa84d" />
          <stop offset=".55" stopColor="#ea6b1b" />
          <stop offset="1" stopColor="#9c3a08" />
        </radialGradient>
        <pattern id={`${id}-t`} width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r=".9" fill="#000" opacity=".16" />
        </pattern>
        <clipPath id={`${id}-c`}>
          <circle cx="64" cy="58" r="50" />
        </clipPath>
      </defs>
      <Shadow id={id} cy={116} />
      <circle cx="64" cy="58" r="50" fill={`url(#${id}-b)`} />
      <circle cx="64" cy="58" r="50" fill={`url(#${id}-t)`} />
      <g clipPath={`url(#${id}-c)`} fill="none" stroke="#2c1204" strokeWidth="3.2" strokeLinecap="round">
        <line x1="64" y1="6" x2="64" y2="110" />
        <line x1="12" y1="58" x2="116" y2="58" />
        <path d="M26 14 C58 38 58 78 26 102" />
        <path d="M102 14 C70 38 70 78 102 102" />
      </g>
      <Sphere id={id} cy={58} rim={0.5} />
    </>
  );
}

function Clapper() {
  const id = 'pi-cl';
  const stripes = Array.from({ length: 6 }, (_, i) => {
    const x = 14 + i * 17;
    return `${x},0 ${x + 9},0 ${x + 1},20 ${x - 8},20`;
  });
  return (
    <>
      <defs>
        <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b3e4d" />
          <stop offset="1" stopColor="#16171f" />
        </linearGradient>
        <linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#c9cbd6" />
        </linearGradient>
        <clipPath id={`${id}-top`}>
          <rect x="12" y="0" width="104" height="20" rx="4" />
        </clipPath>
        <clipPath id={`${id}-bot`}>
          <rect x="12" y="0" width="104" height="16" />
        </clipPath>
      </defs>
      <Shadow id={id} cy={118} rx={44} />
      <rect x="12" y="50" width="104" height="64" rx="7" fill={`url(#${id}-b)`} />
      <g fill="#dfe2ee" opacity=".85">
        <rect x="22" y="76" width="50" height="5" rx="2.5" />
        <rect x="22" y="88" width="72" height="5" rx="2.5" />
        <rect x="22" y="100" width="38" height="5" rx="2.5" />
      </g>
      <g transform="translate(0 36)" clipPath={`url(#${id}-bot)`}>
        <rect x="12" y="0" width="104" height="16" fill={`url(#${id}-w)`} />
        <g transform="translate(0 -2)">
          {stripes.map((p, i) => (
            <polygon key={i} points={p} fill="#1a1b24" />
          ))}
        </g>
      </g>
      <g transform="rotate(-16 14 40)">
        <g transform="translate(0 16)" clipPath={`url(#${id}-top)`}>
          <rect x="12" y="0" width="104" height="20" fill={`url(#${id}-w)`} />
          {stripes.map((p, i) => (
            <polygon key={i} points={p} fill="#1a1b24" />
          ))}
        </g>
        <rect x="12" y="16" width="104" height="20" rx="4" fill="none" stroke="#000" strokeOpacity=".25" />
      </g>
      <circle cx="14" cy="42" r="3.4" fill="#aab0c4" />
    </>
  );
}

function Tv() {
  const id = 'pi-tv';
  return (
    <>
      <defs>
        <linearGradient id={`${id}-f`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a4d5c" />
          <stop offset="1" stopColor="#14151c" />
        </linearGradient>
        <linearGradient id={`${id}-s`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3fb4ff" />
          <stop offset=".55" stopColor="#5a3df0" />
          <stop offset="1" stopColor="#d23fd0" />
        </linearGradient>
        <linearGradient id={`${id}-st`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6b6f82" />
          <stop offset=".5" stopColor="#c5c8d6" />
          <stop offset="1" stopColor="#6b6f82" />
        </linearGradient>
      </defs>
      <Shadow id={id} cy={116} rx={40} />
      <path d="M50 96 H78 L84 110 H44 Z" fill={`url(#${id}-st)`} />
      <rect x="34" y="108" width="60" height="6" rx="3" fill={`url(#${id}-st)`} />
      <rect x="8" y="16" width="112" height="82" rx="9" fill={`url(#${id}-f)`} />
      <rect x="14" y="22" width="100" height="70" rx="4" fill={`url(#${id}-s)`} />
      <path d="M14 22 H70 L38 92 H14 Z" fill="#fff" opacity=".16" />
      <path d="M36 70 q14 -18 28 -6 t30 -14" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
      <circle cx="64" cy="95" r="1.6" fill="#8bf" />
    </>
  );
}

function Newspaper() {
  const id = 'pi-np';
  return (
    <>
      <defs>
        <linearGradient id={`${id}-p`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dcd5bd" />
        </linearGradient>
        <linearGradient id={`${id}-i`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fb4d9" />
          <stop offset="1" stopColor="#3d5d82" />
        </linearGradient>
      </defs>
      <Shadow id={id} cy={118} rx={44} />
      <rect x="22" y="14" width="96" height="98" rx="6" fill="#b9b19a" transform="rotate(5 70 63)" />
      <rect x="10" y="12" width="100" height="100" rx="6" fill={`url(#${id}-p)`} />
      <rect x="18" y="20" width="84" height="13" rx="2" fill="#20212b" />
      <rect x="22" y="25" width="44" height="3" rx="1.5" fill="#fff" opacity=".85" />
      <rect x="18" y="40" width="40" height="30" rx="2" fill={`url(#${id}-i)`} />
      <g fill="#3b3d4a">
        <rect x="64" y="40" width="38" height="4" rx="2" />
        <rect x="64" y="49" width="38" height="3" rx="1.5" opacity=".6" />
        <rect x="64" y="56" width="38" height="3" rx="1.5" opacity=".6" />
        <rect x="64" y="63" width="30" height="3" rx="1.5" opacity=".6" />
        <rect x="18" y="77" width="84" height="3" rx="1.5" opacity=".6" />
        <rect x="18" y="85" width="84" height="3" rx="1.5" opacity=".6" />
        <rect x="18" y="93" width="84" height="3" rx="1.5" opacity=".6" />
        <rect x="18" y="101" width="56" height="3" rx="1.5" opacity=".6" />
      </g>
    </>
  );
}

function Teddy() {
  const id = 'pi-td';
  return (
    <>
      <defs>
        <radialGradient id={`${id}-f`} cx=".4" cy=".3" r=".85">
          <stop offset="0" stopColor="#e8b073" />
          <stop offset=".6" stopColor="#c98a4b" />
          <stop offset="1" stopColor="#8d5527" />
        </radialGradient>
        <radialGradient id={`${id}-m`} cx=".4" cy=".3" r=".85">
          <stop offset="0" stopColor="#fbe3bf" />
          <stop offset="1" stopColor="#e1b988" />
        </radialGradient>
      </defs>
      <Shadow id={id} cy={118} rx={36} />
      <circle cx="34" cy="26" r="14" fill={`url(#${id}-f)`} />
      <circle cx="94" cy="26" r="14" fill={`url(#${id}-f)`} />
      <circle cx="34" cy="26" r="7" fill={`url(#${id}-m)`} />
      <circle cx="94" cy="26" r="7" fill={`url(#${id}-m)`} />
      <ellipse cx="44" cy="108" rx="13" ry="11" fill={`url(#${id}-f)`} />
      <ellipse cx="84" cy="108" rx="13" ry="11" fill={`url(#${id}-f)`} />
      <ellipse cx="44" cy="110" rx="7" ry="6" fill={`url(#${id}-m)`} />
      <ellipse cx="84" cy="110" rx="7" ry="6" fill={`url(#${id}-m)`} />
      <ellipse cx="64" cy="88" rx="27" ry="26" fill={`url(#${id}-f)`} />
      <ellipse cx="64" cy="92" rx="16" ry="16" fill={`url(#${id}-m)`} />
      <ellipse cx="36" cy="82" rx="10" ry="14" transform="rotate(24 36 82)" fill={`url(#${id}-f)`} />
      <ellipse cx="92" cy="82" rx="10" ry="14" transform="rotate(-24 92 82)" fill={`url(#${id}-f)`} />
      <circle cx="64" cy="46" r="31" fill={`url(#${id}-f)`} />
      <ellipse cx="64" cy="57" rx="15" ry="12" fill={`url(#${id}-m)`} />
      <ellipse cx="64" cy="51" rx="5.5" ry="4" fill="#3a2214" />
      <path d="M64 55 v5 M64 60 q-5 4 -9 1 M64 60 q5 4 9 1" fill="none" stroke="#3a2214" strokeWidth="2" strokeLinecap="round" />
      <circle cx="51" cy="40" r="4" fill="#1d1209" />
      <circle cx="77" cy="40" r="4" fill="#1d1209" />
      <circle cx="52.2" cy="38.8" r="1.3" fill="#fff" />
      <circle cx="78.2" cy="38.8" r="1.3" fill="#fff" />
      <path d="M64 76 l-14 -7 v14 z M64 76 l14 -7 v14 z" fill="#e23b4e" />
      <circle cx="64" cy="76" r="4" fill="#b61f33" />
    </>
  );
}

function Globe() {
  const id = 'pi-gl';
  return (
    <>
      <defs>
        <radialGradient id={`${id}-o`} cx=".38" cy=".3" r=".85">
          <stop offset="0" stopColor="#7fd2ff" />
          <stop offset=".55" stopColor="#2b78dc" />
          <stop offset="1" stopColor="#0a2a72" />
        </radialGradient>
        <linearGradient id={`${id}-l`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6fd16a" />
          <stop offset="1" stopColor="#2c8a43" />
        </linearGradient>
        <clipPath id={`${id}-c`}>
          <circle cx="64" cy="58" r="50" />
        </clipPath>
      </defs>
      <Shadow id={id} cy={116} />
      <circle cx="64" cy="58" r="50" fill={`url(#${id}-o)`} />
      <g clipPath={`url(#${id}-c)`} fill={`url(#${id}-l)`}>
        <path d="M22 30 C34 18 52 20 58 30 C62 40 52 44 48 54 C44 66 50 72 44 84 C38 94 28 80 26 66 C24 52 12 44 22 30 Z" />
        <path d="M72 24 C84 14 104 24 108 38 C112 50 98 52 94 62 C90 76 98 88 86 98 C74 104 70 86 74 72 C78 58 62 50 66 38 C68 32 66 28 72 24 Z" />
        <path d="M96 94 C104 90 114 94 112 102 C108 110 94 108 96 94 Z" />
      </g>
      <circle cx="64" cy="58" r="50" fill="none" stroke="#9fe0ff" strokeOpacity=".5" strokeWidth="2" />
      <Sphere id={id} rim={0.5} cy={58} />
    </>
  );
}

function Music() {
  const id = 'pi-mu';
  return (
    <>
      <defs>
        <linearGradient id={`${id}-h`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7d8093" />
          <stop offset=".5" stopColor="#e6e8f2" />
          <stop offset="1" stopColor="#7d8093" />
        </linearGradient>
        <linearGradient id={`${id}-c`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff4fa3" />
          <stop offset="1" stopColor="#6a2cf2" />
        </linearGradient>
      </defs>
      <Shadow id={id} cy={118} rx={42} />
      <path d="M26 80 C20 14 108 14 102 80" fill="none" stroke={`url(#${id}-h)`} strokeWidth="9" strokeLinecap="round" />
      <path d="M26 80 C20 14 108 14 102 80" fill="none" stroke="#2a2b36" strokeWidth="3" strokeLinecap="round" opacity=".35" transform="translate(0 3)" />
      <rect x="12" y="62" width="30" height="52" rx="14" fill={`url(#${id}-c)`} />
      <rect x="86" y="62" width="30" height="52" rx="14" fill={`url(#${id}-c)`} />
      <rect x="30" y="68" width="14" height="40" rx="7" fill="#1b1a26" />
      <rect x="84" y="68" width="14" height="40" rx="7" fill="#1b1a26" />
      <rect x="16" y="68" width="8" height="28" rx="4" fill="#fff" opacity=".3" />
      <rect x="90" y="68" width="8" height="28" rx="4" fill="#fff" opacity=".3" />
    </>
  );
}

function Racecar() {
  const id = 'pi-rc';
  return (
    <>
      <defs>
        <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff5a4d" />
          <stop offset=".6" stopColor="#d4161f" />
          <stop offset="1" stopColor="#7e0b14" />
        </linearGradient>
        <radialGradient id={`${id}-w`} cx=".4" cy=".4" r=".7">
          <stop offset="0" stopColor="#4a4c58" />
          <stop offset="1" stopColor="#101015" />
        </radialGradient>
      </defs>
      <Shadow id={id} cy={104} rx={54} ry={6} />
      <rect x="8" y="42" width="7" height="34" rx="2" fill="#1b1c24" />
      <rect x="4" y="38" width="22" height="7" rx="2" fill={`url(#${id}-b)`} />
      <path d="M14 84 L18 70 L52 66 L66 50 L84 50 L92 62 L120 76 L122 86 L108 90 L22 90 Z" fill={`url(#${id}-b)`} />
      <path d="M52 66 L66 50 L84 50 L92 62 Z" fill="#fff" opacity=".18" />
      <path d="M24 80 H100" stroke="#fff" strokeOpacity=".55" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="74" cy="56" r="7" fill="#f4f4f8" />
      <path d="M69 55 h10 v4 h-10 z" fill="#20222c" />
      <rect x="104" y="88" width="20" height="5" rx="2" fill="#1b1c24" />
      <g>
        <circle cx="34" cy="86" r="17" fill={`url(#${id}-w)`} />
        <circle cx="34" cy="86" r="8" fill="#b9bdcc" />
        <circle cx="34" cy="86" r="3" fill="#555968" />
        <circle cx="98" cy="87" r="15" fill={`url(#${id}-w)`} />
        <circle cx="98" cy="87" r="7" fill="#b9bdcc" />
        <circle cx="98" cy="87" r="2.6" fill="#555968" />
      </g>
    </>
  );
}

function Tennis() {
  const id = 'pi-tn';
  return (
    <>
      <defs>
        <radialGradient id={`${id}-b`} cx=".38" cy=".3" r=".85">
          <stop offset="0" stopColor="#f3ff6a" />
          <stop offset=".55" stopColor="#c3dd1f" />
          <stop offset="1" stopColor="#7a9206" />
        </radialGradient>
        <pattern id={`${id}-t`} width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".7" fill="#4a5a00" opacity=".18" />
        </pattern>
        <clipPath id={`${id}-c`}>
          <circle cx="64" cy="58" r="48" />
        </clipPath>
      </defs>
      <Shadow id={id} cy={114} rx={34} />
      <circle cx="64" cy="58" r="48" fill={`url(#${id}-b)`} />
      <circle cx="64" cy="58" r="48" fill={`url(#${id}-t)`} />
      <g clipPath={`url(#${id}-c)`} fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round">
        <path d="M8 40 C40 52 44 90 22 118" />
        <path d="M120 76 C88 64 84 26 106 0" />
      </g>
      <Sphere id={id} r={48} cy={58} rim={0.45} />
    </>
  );
}

function Hockey() {
  const id = 'pi-hk';
  return (
    <>
      <defs>
        <linearGradient id={`${id}-s`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e2b46c" />
          <stop offset="1" stopColor="#8a5a22" />
        </linearGradient>
        <linearGradient id={`${id}-p`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4d4f5b" />
          <stop offset="1" stopColor="#14151b" />
        </linearGradient>
      </defs>
      <Shadow id={id} cy={116} rx={46} />
      <path d="M26 8 L38 6 L70 92 L98 92 L98 104 L62 104 Z" fill={`url(#${id}-s)`} />
      <path d="M62 104 L98 104 L98 96 L66 96 Z" fill="#2a2b34" />
      <path d="M30 10 L36 9" stroke="#fff" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="92" cy="106" rx="24" ry="8" fill="#0d0d12" />
      <rect x="68" y="94" width="48" height="12" fill={`url(#${id}-p)`} />
      <ellipse cx="92" cy="94" rx="24" ry="8" fill="#2a2c36" />
      <ellipse cx="86" cy="92" rx="10" ry="2.6" fill="#fff" opacity=".25" />
    </>
  );
}

function Boxing() {
  const id = 'pi-bx';
  return (
    <>
      <defs>
        <radialGradient id={`${id}-g`} cx=".35" cy=".28" r=".95">
          <stop offset="0" stopColor="#ff6a5c" />
          <stop offset=".55" stopColor="#d7192a" />
          <stop offset="1" stopColor="#7c0a17" />
        </radialGradient>
        <linearGradient id={`${id}-c`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#b9bccb" />
          <stop offset=".5" stopColor="#fff" />
          <stop offset="1" stopColor="#b9bccb" />
        </linearGradient>
      </defs>
      <Shadow id={id} cy={118} rx={36} />
      <path d="M36 28 C60 6 108 14 108 52 C108 70 98 80 88 86 L88 100 L44 100 L44 86 C22 78 16 44 36 28 Z" fill={`url(#${id}-g)`} />
      <path d="M26 66 C14 62 14 82 32 88 C44 92 46 80 42 72 C38 64 30 66 26 66 Z" fill={`url(#${id}-g)`} />
      <path d="M26 66 C34 64 40 68 42 72" fill="none" stroke="#5e0711" strokeOpacity=".55" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M50 20 C70 12 94 20 98 40" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="5" strokeLinecap="round" />
      <rect x="40" y="96" width="52" height="20" rx="5" fill={`url(#${id}-c)`} />
      <path d="M48 104 h36 M48 110 h36" stroke="#8d90a3" strokeWidth="2" strokeLinecap="round" />
    </>
  );
}

const ICONS = {
  football: Football,
  basketball: Basketball,
  clapper: Clapper,
  tv: Tv,
  newspaper: Newspaper,
  teddy: Teddy,
  globe: Globe,
  music: Music,
  racecar: Racecar,
  tennis: Tennis,
  hockey: Hockey,
  boxing: Boxing,
};

export default function PhotoIcon({ name, size = 32, className = '' }) {
  const Shape = ICONS[name];
  if (!Shape) return null;
  return (
    <svg
      className={`photo-icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 128 128"
      aria-hidden="true"
      focusable="false"
    >
      <Shape />
    </svg>
  );
}

export const PHOTO_ICON_NAMES = Object.keys(ICONS);
