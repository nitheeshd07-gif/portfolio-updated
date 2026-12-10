import spidermanHangingImg from '../assets/images/spiderman_hanging_original.jpg';

export function HangingSpiderHero() {
  // Full 16-spoke, 8-ring radial spider-web spanning the pure-black hero stage
  const cx = 450;
  const cy = 220;
  const spokeCount = 18;
  const maxRadius = 620;
  const ringRadii = [68, 124, 184, 248, 316, 390, 470, 560];

  const spokes = Array.from({ length: spokeCount }, (_, idx) => {
    const angle = (idx * Math.PI * 2) / spokeCount - Math.PI / 2;
    return {
      angle,
      x2: Number((cx + Math.cos(angle) * maxRadius).toFixed(1)),
      y2: Number((cy + Math.sin(angle) * maxRadius).toFixed(1)),
    };
  });

  const rings = ringRadii.map((r, ringIdx) => {
    const sag = 0.89 + (ringIdx % 2) * 0.022;
    const segments = spokes.map((spoke, i) => {
      const next = spokes[(i + 1) % spokes.length];
      const x1 = cx + Math.cos(spoke.angle) * r;
      const y1 = cy + Math.sin(spoke.angle) * r;
      const x2 = cx + Math.cos(next.angle) * r;
      const y2 = cy + Math.sin(next.angle) * r;
      const midAngle = spoke.angle + Math.PI / spokeCount;
      const qx = cx + Math.cos(midAngle) * (r * sag);
      const qy = cy + Math.sin(midAngle) * (r * sag);
      return `${i === 0 ? `M ${x1.toFixed(1)} ${y1.toFixed(1)}` : ''} Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    });
    return {
      radius: r,
      opacity: Math.max(0.1, 0.36 - ringIdx * 0.03),
      d: segments.join(' '),
    };
  });

  return (
    <div className="relative flex h-[340px] w-full items-start justify-center overflow-hidden rounded-2xl border border-[#242424] bg-[#000000] sm:h-[420px]">
      {/* Deep Obsidian Radial Studio Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(165, 18, 28, 0.22) 0%, rgba(18, 2, 4, 0.45) 45%, #000000 88%)',
        }}
      />

      {/* Full Radial Spider-Web Layer Behind the Original Photo */}
      <svg
        aria-hidden="true"
        viewBox="0 0 900 440"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <radialGradient id="fullWebHeroRadial" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#D4D4D4" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.04" />
          </radialGradient>
        </defs>
        {spokes.map((spoke, i) => (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={spoke.x2}
            y2={spoke.y2}
            stroke="url(#fullWebHeroRadial)"
            strokeWidth={i % 2 === 0 ? '1.15' : '0.75'}
          />
        ))}
        {rings.map((ring) => (
          <path
            key={ring.radius}
            d={ring.d}
            stroke="#FFFFFF"
            strokeOpacity={ring.opacity}
            strokeWidth="0.95"
            fill="none"
          />
        ))}
      </svg>

      {/* Original Upside-Down Hanging Spider-Man Blended Seamlessly Over the Full Web */}
      <img
        src={spidermanHangingImg}
        alt="Original Spider-Man hanging upside down from a silk web line across a full spider web"
        className="animate-spider-hang relative z-10 h-[112%] w-auto max-w-full object-contain object-top select-none mix-blend-lighten"
      />

      {/* Soft Bottom Vignette So Hero Heading Transition Is Seamless */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-[#030303] via-[#030303]/60 to-transparent"
      />
    </div>
  );
}
