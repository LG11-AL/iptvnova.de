import { useId } from 'react';
import Link from './Link.jsx';

/**
 * Originales Logo: „NOVA“-Wortmarke (ohne Zusatz), bei der das O ein Verlaufs-Ring mit
 * Play-Symbol ist; im Ring-Spalt sitzt ein kleiner „Nova“-Funke.
 */
export function RingMark({ className }) {
  const id = `lg${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff8a3d" />
          <stop offset="0.38" stopColor="#ff2f92" />
          <stop offset="0.72" stopColor="#8a3ffc" />
          <stop offset="1" stopColor="#3b5bff" />
        </linearGradient>
      </defs>
      {/* Ring + Funke kreisen dauerhaft, das Play-Symbol bleibt stehen */}
      <g className="logo-orbit">
        <g transform="rotate(-35 20 20)">
          <circle
            cx="20"
            cy="20"
            r="15"
            fill="none"
            stroke={`url(#${id})`}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="76 18.2"
          />
        </g>
        <path
          d="M26 1.5c.35 2.6 1.2 3.5 3.8 3.8-2.6.35-3.45 1.2-3.8 3.8-.35-2.6-1.2-3.45-3.8-3.8 2.6-.3 3.45-1.2 3.8-3.8Z"
          fill={`url(#${id})`}
        />
      </g>
      <path d="M16.5 13.5v13l11-6.5Z" fill={`url(#${id})`} />
    </svg>
  );
}

export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label="IPTV Nova – zur Startseite">
      <span className="logo-main" aria-hidden="true">
        N<RingMark className="logo-o" />
        VA
      </span>
    </Link>
  );
}
