import { lazy, Suspense, useMemo, useState } from 'react';
import { qualityTier, useAfterIdle } from './motion';

// The WebThreads shader is decorative: load and compile it after first paint, in its own chunk.
const WebThreads = lazy(() => import('./WebThreads'));

/** Hero backdrop: WebThreads (adaptive resolution) with a static fallback; never blocks the first render. */
export function HeroBackdrop({ theme }: { theme: 'dark' | 'light' }) {
  const ready = useAfterIdle(1200);
  const [failed, setFailed] = useState(false);
  const tier = useMemo(qualityTier, []);
  // Render resolution per tier: the fragment shader cost scales with pixel count.
  const dpr = tier === 'high' ? 1.5 : tier === 'mid' ? 1.25 : 1;
  return (
    <div className="hero-backdrop" aria-hidden="true">
      {failed || !ready ? <div className={'hero-fallback' + (failed ? ' is-final' : '')} /> : (
        <Suspense fallback={<div className="hero-fallback" />}>
          <WebThreads
            lightMode={theme === 'light'}
            brightness={theme === 'dark' ? 0.6 : 0.9}
            opacity={theme === 'dark' ? 1 : 0.55}
            dpr={dpr}
            threadCount={tier === 'low' ? 5 : 6}
            onUnavailable={() => setFailed(true)}
          />
        </Suspense>
      )}
      <div className="hero-scrim" />
      <div className="grain" />
    </div>
  );
}
