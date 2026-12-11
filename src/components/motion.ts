import { useEffect, useState } from 'react';

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(prefersReducedMotion);
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    query.addEventListener?.('change', update);
    return () => query.removeEventListener?.('change', update);
  }, []);
  return reduced;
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
export function onIdle(cb: () => void, timeout = 1500) {
  const w = window as Window & { requestIdleCallback?: (fn: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
  if (w.requestIdleCallback) {
    const id = w.requestIdleCallback(cb, { timeout });
    return () => w.cancelIdleCallback?.(id);
  }
  const id = window.setTimeout(cb, 200);
  return () => window.clearTimeout(id);
}

/** True once the page has loaded and the browser had an idle moment: use it to defer decorative effects. */
export function useAfterIdle(timeout = 1500) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let cancel = () => {};
    const go = () => { cancel = onIdle(() => setReady(true), timeout); };
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
    return () => { window.removeEventListener('load', go); cancel(); };
  }, [timeout]);
  return ready;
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
