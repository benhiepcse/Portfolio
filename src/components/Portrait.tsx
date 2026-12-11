import { useRef, type CSSProperties, type PointerEvent } from 'react';
import type { Portrait as PortraitData } from '../data/portfolio';
import { useReducedMotion } from './motion';

/**
 * Hero portrait: a 4:5 frame cropped around face and shoulders with room on the left for the leftward gaze.
 * Frame: violet–green halo echoing the flowering wall and the WebThreads backdrop, plus four calibration corners.
 * Motion: clip-path reveal on load, slow halo breathing, and a gentle pointer tilt (mouse/pen only, off with reduced motion).
 */
export function Portrait({ data, alt }: { data: PortraitData; alt: string }) {
  const reduced = useReducedMotion();
  const frame = useRef<HTMLDivElement>(null);

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType === 'touch' || !frame.current) return;
    const rect = frame.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    frame.current.style.setProperty('--rx', `${(-y * 5).toFixed(2)}deg`);
    frame.current.style.setProperty('--ry', `${(x * 6).toFixed(2)}deg`);
    frame.current.style.setProperty('--px', `${(-x * 10).toFixed(1)}px`);
    frame.current.style.setProperty('--py', `${(-y * 10).toFixed(1)}px`);
  };
  const reset = () => {
    const node = frame.current;
    if (!node) return;
    ['--rx', '--ry', '--px', '--py'].forEach(name => node.style.removeProperty(name));
  };

  return (
    <figure className="hero-portrait">
      <span className="portrait-halo" aria-hidden="true" />
      <div ref={frame} className="portrait-frame" onPointerMove={move} onPointerLeave={reset} style={{} as CSSProperties}>
        <div className="portrait-clip">
          <img src={import.meta.env.BASE_URL + data.src} width={data.width} height={data.height} alt={alt} fetchPriority="high" decoding="async" />
        </div>
        <span className="portrait-corners" aria-hidden="true"><i /><i /><i /><i /></span>
      </div>
    </figure>
  );
}
