// Framework-free device / scheduling helpers (shared by the React app and the standalone intro entry).

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

let webgl2: boolean | null = null;
/** Probes WebGL2 once without keeping a context alive. */
export function supportsWebGL2() {
  if (webgl2 !== null) return webgl2;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    webgl2 = !!gl;
    (gl as WebGL2RenderingContext | null)?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    webgl2 = false;
  }
  return webgl2;
}

export function canObserve() {
  return typeof window !== 'undefined' && 'ResizeObserver' in window && 'IntersectionObserver' in window;
}

/** Run `cb` when the browser is idle (or after `timeout` ms). Returns a cancel function. */
/** Run `cb` when the browser is idle (or after `timeout` ms). Returns a cancel function. */
export function onIdle(cb: () => void, timeout = 1500) {
  const w = window as Window & { requestIdleCallback?: (fn: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
  if (w.requestIdleCallback) {
    const id = w.requestIdleCallback(cb, { timeout });
    return () => w.cancelIdleCallback?.(id);
  }
  const id = window.setTimeout(cb, 200);
  return () => window.clearTimeout(id);
}

export type QualityTier = 'high' | 'mid' | 'low';
/**
 * Coarse device tier for decorative rendering. 'low': touch-first small screens or ≤4 cores / ≤4 GB;
 * 'mid': laptops with 6 cores or less; 'high': everything else. Used to cap DPR and effect density.
 */
export function qualityTier(): QualityTier {
  if (typeof window === 'undefined') return 'mid';
  const nav = navigator as Navigator & { deviceMemory?: number };
  const cores = nav.hardwareConcurrency || 4;
  const memory = nav.deviceMemory ?? 8;
  const coarse = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
  if ((coarse && window.innerWidth < 900) || cores <= 4 || memory <= 4) return 'low';
  if (cores <= 6) return 'mid';
  return 'high';
}

/** Run `cb` once the cinematic intro has finished (immediately if there is none). Returns a cancel function. */
export function whenIntroDone(cb: () => void) {
  const html = document.documentElement;
  if (!html.classList.contains('intro-pending')) { cb(); return () => {}; }
  const observer = new MutationObserver(() => {
    if (!html.classList.contains('intro-pending')) { observer.disconnect(); cb(); }
  });
  observer.observe(html, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
}
