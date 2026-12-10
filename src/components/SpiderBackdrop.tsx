import { useEffect, useRef } from 'react';
import { SpiderEyesMark } from './SpiderEyesMark';

export function SpiderBackdrop() {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    let rafId = 0;
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const x = event.clientX;
      const y = event.clientY;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        el.style.setProperty('--mx', `${x}px`);
        el.style.setProperty('--my', `${y}px`);
        el.style.opacity = '1';
      });
    };

    const handlePointerLeave = () => {
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    >
      {/* Interactive Cursor Crimson Spotlight */}
      <div
        ref={glowRef}
        className="absolute inset-0 opacity-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(560px circle at var(--mx, 50%) var(--my, 50%), rgba(230, 36, 41, 0.16), transparent 65%)',
        }}
      />

      {/* Full Radial Atmospheric Spider-Web Woven Across Entire Viewport */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="absolute inset-0 h-full w-full opacity-[0.16]"
      >
        <g stroke="#FFFFFF" strokeOpacity="0.48" strokeWidth="0.8">
          {Array.from({ length: 18 }, (_, idx) => {
            const angle = (idx * Math.PI * 2) / 18;
            const x2 = 720 + Math.cos(angle) * 1200;
            const y2 = 340 + Math.sin(angle) * 1200;
            return <line key={idx} x1="720" y1="340" x2={x2.toFixed(1)} y2={y2.toFixed(1)} />;
          })}
          {[140, 260, 390, 540, 710, 900, 1120].map((r) => {
            const pts = Array.from({ length: 18 }, (_, i) => {
              const a1 = (i * Math.PI * 2) / 18;
              const a2 = ((i + 1) * Math.PI * 2) / 18;
              const mid = a1 + Math.PI / 18;
              const x1 = 720 + Math.cos(a1) * r;
              const y1 = 340 + Math.sin(a1) * r;
              const x2 = 720 + Math.cos(a2) * r;
              const y2 = 340 + Math.sin(a2) * r;
              const qx = 720 + Math.cos(mid) * (r * 0.91);
              const qy = 340 + Math.sin(mid) * (r * 0.91);
              return `${i === 0 ? `M ${x1.toFixed(1)} ${y1.toFixed(1)}` : ''} Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
            }).join(' ');
            return <path key={r} d={pts} strokeOpacity="0.34" />;
          })}
        </g>
      </svg>

      {/* Atmospheric Spider-Man Eyes Focusing Subtlety in the Deep Background */}
      <div className="animate-spider-eyes absolute top-[14%] right-[7%] hidden w-[220px] opacity-25 sm:block lg:w-[280px]">
        <SpiderEyesMark variant="ambient" idPrefix="backdrop-eyes" className="h-auto w-full" />
      </div>
    </div>
  );
}
