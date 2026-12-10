export type DomReadyLevel = 'loading' | 'interactive' | 'complete';

export type LoaderStage =
  | 'blackout'
  | 'outlines'
  | 'lenses'
  | 'web_pulse'
  | 'typography'
  | 'flash'
  | 'fade_out'
  | 'done';

export interface LoadSignalSnapshot {
  domReadyState: DomReadyLevel;
  fontsReady: boolean;
  imagesLoaded: number;
  totalImages: number;
}

export function clampPercentage(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function computeRealLoadProgress(snapshot: LoadSignalSnapshot): number {
  const domWeight =
    snapshot.domReadyState === 'complete'
      ? 35
      : snapshot.domReadyState === 'interactive'
        ? 22
        : 8;

  const fontWeight = snapshot.fontsReady ? 30 : 0;

  let imageWeight = 0;
  if (snapshot.totalImages <= 0) {
    imageWeight = snapshot.domReadyState === 'complete' ? 35 : 18;
  } else {
    const clampedLoaded = Math.max(0, Math.min(snapshot.totalImages, snapshot.imagesLoaded));
    imageWeight = (clampedLoaded / snapshot.totalImages) * 35;
  }

  return clampPercentage(domWeight + fontWeight + imageWeight);
}

export function formatProgressCounter(value: number): string {
  const clamped = clampPercentage(value);
  return `${String(clamped).padStart(3, '0')}%`;
}

export function resolveLoaderStage(elapsedMs: number, displayProgress: number): LoaderStage {
  if (elapsedMs < 120) return 'blackout';
  if (displayProgress < 100 || elapsedMs < 1350) return 'typography';
  return 'flash';
}

export function shouldSkipLoader(search: string, prefersReducedMotion: boolean): boolean {
  if (prefersReducedMotion) return true;
  if (!search) return false;
  const params = new URLSearchParams(search);
  return params.get('skipLoader') === '1' || params.get('autostart') === '1';
}
