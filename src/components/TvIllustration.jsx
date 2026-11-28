/**
 * Originale, abstrakte Fernseher-Illustration.
 * Enthält ausschließlich neutrale Formen – keine Senderlogos, keine Filmmotive.
 */
export default function TvIllustration() {
  return (
    <svg
      className="tv-svg"
      viewBox="0 0 560 420"
      role="img"
      aria-label="Abstrakte Illustration eines Fernsehers mit einer Streaming-Oberfläche und gelbem Licht"
    >
      <defs>
        <radialGradient id="glow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFD500" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#FFD500" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="banner" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2a2400" />
          <stop offset="100%" stopColor="#0f0f0f" />
        </linearGradient>
        <linearGradient id="wave" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFD500" stopOpacity="0" />
          <stop offset="60%" stopColor="#FFD500" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFE55C" />
        </linearGradient>
        <clipPath id="screenClip">
          <rect x="58" y="46" width="444" height="260" rx="10" />
        </clipPath>
      </defs>

      <ellipse cx="280" cy="210" rx="270" ry="200" fill="url(#glow)" />

      {/* Gehäuse */}
      <rect x="40" y="28" width="480" height="296" rx="22" fill="#121212" stroke="#2c2c2c" strokeWidth="2" />
      <rect x="58" y="46" width="444" height="260" rx="10" fill="#0b0b0b" />

      <g clipPath="url(#screenClip)">
        {/* Top-Leiste */}
        <rect x="58" y="46" width="444" height="34" fill="#101010" />
        <circle cx="80" cy="63" r="6" fill="#FFD500" />
        <rect x="94" y="58" width="46" height="10" rx="5" fill="#2e2e2e" />
        <rect x="150" y="58" width="36" height="10" rx="5" fill="#242424" />
        <rect x="196" y="58" width="36" height="10" rx="5" fill="#242424" />
        <rect x="448" y="56" width="40" height="14" rx="7" fill="#FFD500" />

        {/* Banner */}
        <rect x="74" y="94" width="412" height="108" rx="12" fill="url(#banner)" stroke="#2f2a0a" />
        <path d="M74 178 C150 120 210 190 290 148 S420 110 486 140 V202 H74 Z" fill="url(#wave)" opacity="0.28" />
        <path d="M74 190 C160 150 220 200 300 168 S420 140 486 160" fill="none" stroke="url(#wave)" strokeWidth="3" />
        <rect x="92" y="112" width="120" height="12" rx="6" fill="#ffffff" opacity="0.9" />
        <rect x="92" y="132" width="180" height="8" rx="4" fill="#ffffff" opacity="0.35" />
        <rect x="92" y="146" width="140" height="8" rx="4" fill="#ffffff" opacity="0.25" />
        <rect x="92" y="168" width="64" height="20" rx="10" fill="#FFD500" />
        <path d="M118 172.5v11l9-5.5-9-5.5Z" fill="#0a0a0a" />
        <circle cx="440" cy="148" r="26" fill="#FFD500" opacity="0.14" />
        <circle cx="440" cy="148" r="16" fill="#FFD500" opacity="0.9" />
        <path d="M436 140v16l13-8-13-8Z" fill="#0a0a0a" />

        {/* Kachel-Reihe */}
        <rect x="74" y="214" width="96" height="58" rx="9" fill="#1a1a1a" />
        <rect x="180" y="214" width="96" height="58" rx="9" fill="#1f1f1f" />
        <rect x="286" y="214" width="96" height="58" rx="9" fill="#1a1a1a" />
        <rect x="392" y="214" width="94" height="58" rx="9" fill="#1f1f1f" />
        <rect x="74" y="214" width="96" height="58" rx="9" fill="none" stroke="#FFD500" strokeWidth="2" />
        <rect x="84" y="254" width="52" height="6" rx="3" fill="#ffffff" opacity="0.5" />
        <rect x="190" y="254" width="40" height="6" rx="3" fill="#ffffff" opacity="0.25" />
        <rect x="296" y="254" width="46" height="6" rx="3" fill="#ffffff" opacity="0.25" />
        <rect x="402" y="254" width="36" height="6" rx="3" fill="#ffffff" opacity="0.25" />

        {/* Fortschritt */}
        <rect x="74" y="288" width="412" height="4" rx="2" fill="#262626" />
        <rect x="74" y="288" width="168" height="4" rx="2" fill="#FFD500" />
      </g>

      {/* Standfuß */}
      <path d="M236 324h88l10 34H226l10-34Z" fill="#161616" stroke="#2c2c2c" strokeWidth="2" />
      <rect x="190" y="356" width="180" height="10" rx="5" fill="#1c1c1c" stroke="#2c2c2c" strokeWidth="2" />
    </svg>
  );
}
