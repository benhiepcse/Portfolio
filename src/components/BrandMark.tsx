import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { qualityTier, supportsWebGL2, useAfterIdle, useReducedMotion } from './motion';

// ogl + the ElectricLogo shader live in their own chunk, loaded after the page is idle.
const ElectricLogo = lazy(() => import('./ElectricLogo'));

/** Original "LH" monogram for Lê Võ Nghĩa Hiệp: an L whose foot runs under the H. */
export const MONOGRAM_PATH = 'M0 0H6V34H20V40H0Z M14 0H20V28H14Z M30 0H36V40H30Z M20 14H30V20H20Z';

export function Monogram({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 36 40" aria-hidden="true" focusable="false">
      <path d={MONOGRAM_PATH} fill="currentColor" />
    </svg>
  );
}

const MONOGRAM_SRC = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="400" viewBox="0 0 36 40"><path d="${MONOGRAM_PATH}" fill="#fff"/></svg>`,
)}`;

/** The electric contour animates only while the hero is on screen or the mark is hovered/focused. */
function useHeroInView() {
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const hero = document.getElementById('top');
    if (!hero || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  return inView;
}

/** Header mark: a clean static monogram with a restrained ElectricLogo contour when motion and WebGL2 are available. */
export function BrandMark({ label, theme }: { label: string; theme: 'dark' | 'light' }) {
  const reduced = useReducedMotion();
  const ready = useAfterIdle();
  const heroInView = useHeroInView();
  const [engaged, setEngaged] = useState(false);
  // The contour reacts to the pointer and its shader costs ~0.7 s to compile on a throttled phone CPU,
  // so touch-first / low-tier devices keep the static mark.
  const capable = useMemo(() => typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    && window.matchMedia('(pointer: fine)').matches && qualityTier() !== 'low', []);
  const electric = ready && capable && !reduced && supportsWebGL2();
  return (
    <a
      className="brand-mark"
      href="#top"
      aria-label={label}
      onPointerEnter={() => setEngaged(true)}
      onPointerLeave={() => setEngaged(false)}
      onFocus={() => setEngaged(true)}
      onBlur={() => setEngaged(false)}
    >
      <span className="brand-mark-art">
        {electric && (
          <Suspense fallback={null}>
            <ElectricLogo
              className="brand-mark-electric"
              src={MONOGRAM_SRC}
              raster={160}
              paused={!heroInView && !engaged}
              theme={theme}
              color={theme === 'dark' ? '#efeaff' : '#3b2bb8'}
              glowColor={theme === 'dark' ? '#8b6cff' : '#6a57f2'}
              scale={0.4375}
              strands={2}
              thickness={1}
              bend={0.35}
              crackle={0.8}
              arcs={0.4}
              flicker={0.3}
              glow={0.8}
              speed={1.6}
              cursorRadius={28}
            />
          </Suspense>
        )}
        <Monogram className="brand-mark-static" />
      </span>
    </a>
  );
}
