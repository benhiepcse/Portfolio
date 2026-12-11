import ElectricLogo from './ElectricLogo';
import { supportsWebGL2, useReducedMotion } from './motion';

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

/** Header mark: a clean static monogram with a restrained ElectricLogo contour when motion and WebGL2 are available. */
export function BrandMark({ label, theme }: { label: string; theme: 'dark' | 'light' }) {
  const reduced = useReducedMotion();
  const electric = !reduced && supportsWebGL2();
  return (
    <a className="brand-mark" href="#top" aria-label={label}>
      <span className="brand-mark-art">
        {electric && (
          <ElectricLogo
            className="brand-mark-electric"
            src={MONOGRAM_SRC}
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
        )}
        <Monogram className="brand-mark-static" />
      </span>
    </a>
  );
}
