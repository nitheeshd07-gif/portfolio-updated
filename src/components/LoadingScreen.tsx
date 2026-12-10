import { useEffect, useMemo, useRef, useState } from 'react';
import {
  computeRealLoadProgress,
  formatProgressCounter,
  resolveLoaderStage,
  shouldSkipLoader,
  type DomReadyLevel,
  type LoaderStage,
} from '../utils/loadingProgress';

interface LoadingScreenProps {
  onComplete: () => void;
}

interface AmbientParticle {
  id: number;
  left: string;
  top: string;
  size: number;
  driftX: string;
  driftY: string;
  duration: string;
  delay: string;
}

const AMBIENT_PARTICLES: AmbientParticle[] = [
  { id: 1, left: '12%', top: '24%', size: 2, driftX: '10px', driftY: '-22px', duration: '7.5s', delay: '0s' },
  { id: 2, left: '22%', top: '68%', size: 2.5, driftX: '-12px', driftY: '-18px', duration: '8.2s', delay: '0.6s' },
  { id: 3, left: '34%', top: '18%', size: 1.8, driftX: '8px', driftY: '-16px', duration: '6.8s', delay: '1.1s' },
  { id: 4, left: '41%', top: '79%', size: 2, driftX: '-6px', driftY: '-24px', duration: '9.1s', delay: '0.3s' },
  { id: 5, left: '53%', top: '14%', size: 2.2, driftX: '14px', driftY: '-14px', duration: '7.2s', delay: '1.5s' },
  { id: 6, left: '62%', top: '72%', size: 1.8, driftX: '-9px', driftY: '-20px', duration: '8.4s', delay: '0.8s' },
  { id: 7, left: '74%', top: '28%', size: 2.5, driftX: '11px', driftY: '-22px', duration: '7.9s', delay: '0.2s' },
  { id: 8, left: '85%', top: '61%', size: 2, driftX: '-14px', driftY: '-17px', duration: '8.7s', delay: '1.3s' },
  { id: 9, left: '17%', top: '46%', size: 1.5, driftX: '7px', driftY: '-15px', duration: '6.5s', delay: '0.9s' },
  { id: 10, left: '81%', top: '41%', size: 1.6, driftX: '-8px', driftY: '-19px', duration: '7.6s', delay: '0.4s' },
  { id: 11, left: '28%', top: '86%', size: 2, driftX: '9px', driftY: '-21px', duration: '8.8s', delay: '1.7s' },
  { id: 12, left: '68%', top: '85%', size: 1.8, driftX: '-11px', driftY: '-16px', duration: '7.1s', delay: '0.5s' },
  { id: 13, left: '47%', top: '34%', size: 1.5, driftX: '6px', driftY: '-12px', duration: '6.4s', delay: '1.2s' },
  { id: 14, left: '91%', top: '22%', size: 2, driftX: '-10px', driftY: '-20px', duration: '8.1s', delay: '0.7s' },
];

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [displayProgress, setDisplayProgress] = useState(0);
  const [stage, setStage] = useState<LoaderStage>('blackout');
  const [isFadingOut, setIsFadingOut] = useState(false);

  const realProgressRef = useRef(10);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (shouldSkipLoader(window.location.search, prefersReducedMotion)) {
      completedRef.current = true;
      onCompleteRef.current();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let fontsReady = false;
    let unmounted = false;
    const startTime = performance.now();

    const readDomReady = (): DomReadyLevel => {
      if (document.readyState === 'complete') return 'complete';
      if (document.readyState === 'interactive') return 'interactive';
      return 'loading';
    };

    const getEagerImages = () =>
      Array.from(document.images).filter(
        (img) => img.getAttribute('loading') !== 'lazy',
      );

    const updateRealSignal = () => {
      const imgs = getEagerImages();
      const loadedCount = imgs.filter((img) => img.complete).length;
      realProgressRef.current = computeRealLoadProgress({
        domReadyState: readDomReady(),
        fontsReady,
        imagesLoaded: loadedCount,
        totalImages: imgs.length,
      });
    };

    const handleAssetChange = () => {
      updateRealSignal();
    };

    document.addEventListener('readystatechange', handleAssetChange);
    window.addEventListener('load', handleAssetChange);

    const trackedImages = getEagerImages();
    trackedImages.forEach((img) => {
      if (!img.complete) {
        img.addEventListener('load', handleAssetChange, { once: true });
        img.addEventListener('error', handleAssetChange, { once: true });
      }
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready
        .then(() => {
          if (!unmounted) {
            fontsReady = true;
            updateRealSignal();
          }
        })
        .catch(() => {
          if (!unmounted) {
            fontsReady = true;
            updateRealSignal();
          }
        });
    } else {
      fontsReady = true;
    }

    // Safety ceiling so no stalled remote asset can trap the portfolio behind the loader
    const safetyTimer = window.setTimeout(() => {
      fontsReady = true;
      realProgressRef.current = 100;
    }, 4500);

    updateRealSignal();

    let rafId = 0;
    let currentSmooth = 0;
    let flashStartedAt: number | null = null;
    let fadeTimer = 0;
    let doneTimer = 0;

    const tick = (now: number) => {
      if (unmounted || completedRef.current) return;

      const elapsed = now - startTime;
      updateRealSignal();

      const target = realProgressRef.current;
      // Smoothly interpolate real asset readiness from 000% to 100%
      const paceCap = target >= 100 ? Math.min(100, (elapsed / 1280) * 100) : target;
      const delta = paceCap - currentSmooth;
      if (delta > 0.2) {
        currentSmooth = Math.min(paceCap, currentSmooth + Math.max(0.8, delta * 0.14));
      } else if (target >= 100 && elapsed >= 1280) {
        currentSmooth = 100;
      }

      const roundedProgress = Math.min(100, Math.round(currentSmooth));
      setDisplayProgress(roundedProgress);

      if (flashStartedAt === null) {
        const nextStage = resolveLoaderStage(elapsed, roundedProgress);
        setStage(nextStage);

        if (nextStage === 'flash' && roundedProgress >= 100) {
          flashStartedAt = now;
          fadeTimer = window.setTimeout(() => {
            if (unmounted) return;
            setStage('fade_out');
            setIsFadingOut(true);
            doneTimer = window.setTimeout(() => {
              if (!unmounted && !completedRef.current) {
                completedRef.current = true;
                document.body.style.overflow = previousOverflow;
                onCompleteRef.current();
              }
            }, 440);
          }, 260);
        }
      }

      if (flashStartedAt === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      unmounted = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
      document.removeEventListener('readystatechange', handleAssetChange);
      window.removeEventListener('load', handleAssetChange);
      trackedImages.forEach((img) => {
        img.removeEventListener('load', handleAssetChange);
        img.removeEventListener('error', handleAssetChange);
      });
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const formattedCounter = useMemo(
    () => formatProgressCounter(displayProgress),
    [displayProgress],
  );

  const showTypography =
    stage === 'typography' || stage === 'flash' || stage === 'fade_out';
  const isFlashing = stage === 'flash';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading Nitheesh Reddy portfolio, ${formattedCounter}`}
      data-testid="spider-loading-screen"
      data-loader-stage={stage}
      data-loader-progress={formattedCounter}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#050505] px-6 transition-opacity duration-500 ease-out ${
        isFadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle dark red ambient cinematic lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(138, 12, 18, 0.22) 0%, rgba(65, 5, 8, 0.1) 34%, rgba(5, 5, 5, 0) 68%)',
          opacity: stage === 'blackout' ? 0.2 : isFlashing ? 1 : 0.72,
        }}
      />

      {/* Final 100% subtle crimson flash */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          isFlashing ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(230, 36, 41, 0.26) 0%, rgba(130, 12, 16, 0.12) 38%, rgba(5, 5, 5, 0) 72%)',
        }}
      />

      {/* Very faint crimson ambient dust motes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {AMBIENT_PARTICLES.map((particle) => (
          <span
            key={particle.id}
            className="animate-loader-particle absolute rounded-full bg-[#E62429]/55 blur-[0.5px]"
            style={
              {
                left: particle.left,
                top: particle.top,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                '--drift-x': particle.driftX,
                '--drift-y': particle.driftY,
                '--particle-dur': particle.duration,
                '--particle-delay': particle.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Centered Minimal Typography & Progress Line with Spider-Man Eyes at the End */}
      <div
        className={`relative z-10 flex w-full max-w-[330px] flex-col transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:max-w-[440px] ${
          showTypography ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
        }`}
      >
        <h1 className="font-sora text-center text-[1.45rem] font-extrabold tracking-[0.22em] text-white uppercase sm:text-[1.85rem] sm:tracking-[0.28em]">
          NITHEESH REDDY
        </h1>

        {/* Thin loading progress line + Spider-Eyes at the leading end of the line */}
        <div className="relative mt-5 flex items-center">
          <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full w-full rounded-full bg-gradient-to-r from-[#8f1015] via-[#E62429] to-[#ff4d53] shadow-[0_0_14px_rgba(230,36,41,0.85)]"
              style={{
                transformOrigin: 'left center',
                transform: `scaleX(${displayProgress / 100})`,
              }}
            />
          </div>

          {/* Sculpted Spider-Man Eyes anchored directly to the moving end of the loading line */}
          <div
            aria-hidden="true"
            data-testid="loader-line-spider-eyes"
            className="pointer-events-none absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${displayProgress}%`,
            }}
          >
            <svg
              viewBox="0 0 64 26"
              className="h-4 w-9 overflow-visible drop-shadow-[0_0_12px_rgba(230,36,41,0.75)] transition-transform duration-200 ease-out sm:h-[18px] sm:w-10"
              style={{
                transform: `scale(${isFlashing ? 1.2 : 1})`,
              }}
            >
              <defs>
                <linearGradient id="tipSpiderLensLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="70%" stopColor="#dde3ed" />
                  <stop offset="100%" stopColor="#8d96a6" />
                </linearGradient>
                <linearGradient id="tipSpiderLensRight" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="70%" stopColor="#dde3ed" />
                  <stop offset="100%" stopColor="#8d96a6" />
                </linearGradient>
                <filter id="tipEyesGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation={isFlashing ? '2.4' : '1.2'} result="glow" />
                  <feMerge>
                    <feMergeNode in="glow" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Sculpted outer carbon-black rim with subtle crimson trace */}
              <path
                d="M 4 4 C 11 5, 20 10, 27 16 C 28 17, 28 19, 26 20 C 21 23, 12 22, 6 17 C 3 14, 2 9, 2 5 C 2 4.3, 3 4, 4 4 Z"
                fill="#070709"
                stroke={isFlashing ? '#ff4d53' : '#E62429'}
                strokeWidth="1"
                strokeOpacity={isFlashing ? 1 : 0.78}
              />
              <path
                d="M 60 4 C 53 5, 44 10, 37 16 C 36 17, 36 19, 38 20 C 43 23, 52 22, 58 17 C 61 14, 62 9, 62 5 C 62 4.3, 61 4, 60 4 Z"
                fill="#070709"
                stroke={isFlashing ? '#ff4d53' : '#E62429'}
                strokeWidth="1"
                strokeOpacity={isFlashing ? 1 : 0.78}
              />

              {/* Illuminated realistic white eye lenses */}
              <g filter="url(#tipEyesGlow)">
                <path
                  d="M 6 6.5 C 11.5 7.5, 19.5 11.5, 25 16.5 C 25.6 17, 25.5 18.2, 24.6 18.8 C 20.5 21, 13.5 20.2, 8.5 16.5 C 5.6 14.3, 4.4 10.5, 4.5 7.5 C 4.5 6.8, 5.2 6.4, 6 6.5 Z"
                  fill="url(#tipSpiderLensLeft)"
                />
                <path
                  d="M 58 6.5 C 52.5 7.5, 44.5 11.5, 39 16.5 C 38.4 17, 38.5 18.2, 39.4 18.8 C 43.5 21, 50.5 20.2, 55.5 16.5 C 58.4 14.3, 59.6 10.5, 59.5 7.5 C 59.5 6.8, 58.8 6.4, 58 6.5 Z"
                  fill="url(#tipSpiderLensRight)"
                />
              </g>
            </svg>
          </div>
        </div>

        {/* Monospace metadata row: PORTFOLIO & 000% */}
        <div className="mt-4 flex items-center justify-between font-mono text-[11px] tracking-[0.24em] uppercase sm:text-xs">
          <span className="text-zinc-300">PORTFOLIO</span>
          <span className="font-medium tabular-nums text-white">
            {formattedCounter.slice(0, 3)}
            <span className="text-[#E62429]">%</span>
          </span>
        </div>
      </div>
    </div>
  );
}
