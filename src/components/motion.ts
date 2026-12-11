import { useEffect, useState } from 'react';
import { onIdle, prefersReducedMotion, whenIntroDone } from './device';

export { canObserve, onIdle, prefersReducedMotion, qualityTier, supportsWebGL2, whenIntroDone } from './device';
export type { QualityTier } from './device';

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

/** True once the page has loaded and the browser had an idle moment: use it to defer decorative effects. */
export function useAfterIdle(timeout = 1500) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    // Decorative work waits for page load, the end of the intro, then an idle moment.
    let cancel = () => {};
    let cancelIntro = () => {};
    const go = () => { cancelIntro = whenIntroDone(() => { cancel = onIdle(() => setReady(true), timeout); }); };
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
    return () => { window.removeEventListener('load', go); cancelIntro(); cancel(); };
  }, [timeout]);
  return ready;
}

