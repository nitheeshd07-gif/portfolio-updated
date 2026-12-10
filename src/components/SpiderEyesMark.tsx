interface SpiderEyesMarkProps {
  className?: string;
  variant?: 'hero' | 'crest' | 'ambient';
  idPrefix?: string;
}

export function SpiderEyesMark({
  className = '',
  variant = 'hero',
  idPrefix = 'sm-eyes',
}: SpiderEyesMarkProps) {
  const isAmbient = variant === 'ambient';
  const lensFillId = `${idPrefix}-lens-grad`;
  const glowFilterId = `${idPrefix}-glow`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 96"
      fill="none"
      className={className}
    >
      <defs>
        <linearGradient id={lensFillId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="72%" stopColor="#EAEAEA" />
          <stop offset="100%" stopColor="#B8C0CC" />
        </linearGradient>
        <filter id={glowFilterId} x="-15%" y="-20%" width="130%" height="140%">
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation={isAmbient ? '5' : '2.5'}
            floodColor="#E62429"
            floodOpacity={isAmbient ? '0.65' : '0.45'}
          />
        </filter>
      </defs>

      <g filter={`url(#${glowFilterId})`}>
        {/* Left Eye: Crimson rim trace + matte obsidian outer mask bezel */}
        <path
          d="M 14 14 Q 64 26 108 56 Q 104 78 68 82 Q 20 76 14 14 Z"
          fill="#050505"
          stroke="#E62429"
          strokeWidth={isAmbient ? '2.4' : '1.9'}
          strokeLinejoin="round"
        />
        {/* Left Eye: Expressive luminous white inner lens */}
        <path
          d="M 26 24 Q 64 34 99 58 Q 95 72 68 74 Q 31 69 26 24 Z"
          fill={`url(#${lensFillId})`}
        />
        {/* Subtle Inner Mechanical Aperture Accent */}
        <path
          d="M 33 32 Q 62 40 91 59"
          stroke="#0A0A0A"
          strokeOpacity="0.16"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Right Eye: Crimson rim trace + matte obsidian outer mask bezel */}
        <path
          d="M 226 14 Q 176 26 132 56 Q 136 78 172 82 Q 220 76 226 14 Z"
          fill="#050505"
          stroke="#E62429"
          strokeWidth={isAmbient ? '2.4' : '1.9'}
          strokeLinejoin="round"
        />
        {/* Right Eye: Expressive luminous white inner lens */}
        <path
          d="M 214 24 Q 176 34 141 58 Q 145 72 172 74 Q 209 69 214 24 Z"
          fill={`url(#${lensFillId})`}
        />
        <path
          d="M 207 32 Q 178 40 149 59"
          stroke="#0A0A0A"
          strokeOpacity="0.16"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
