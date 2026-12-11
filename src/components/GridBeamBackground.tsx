// Lucian UX/UI Prompt #226 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#226
import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from './motion';
import './GridBeamBackground.css';

type Beam = { v: boolean; l: number; p: number; d: number; sp: number; len: number; c: string };

const C = 34;
const COL = ['129,140,248', '45,212,191', '244,114,182'];

/**
 * Site-wide background: the #226 grid with gliding beams and a cursor spotlight, stretched to the viewport,
 * plus a perspective "floor" grid that drifts toward the viewer for depth. Fixed behind every page.
 * Reduced motion: grid only, no beams or drift.
 */
export function GridBeamBackground() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const onMove = (e: PointerEvent) => {
      el.style.setProperty('--mx', e.clientX.toFixed(0) + 'px');
      el.style.setProperty('--my', e.clientY.toFixed(0) + 'px');
    };
    const onLeave = () => { el.style.setProperty('--mx', '-200px'); el.style.setProperty('--my', '-200px'); };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    let cx: CanvasRenderingContext2D | null = null;
    try { cx = cv.getContext('2d'); } catch { cx = null; }
    const rm = prefersReducedMotion();
    let W = 0, H = 0, raf = 0, last = 0, acc = 0, visible = !document.hidden;
    let B: Beam[] = [];
    const limit = () => Math.max(9, Math.min(18, Math.round((W * H) / 110000)));

    const resize = () => {
      if (!cx) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const spawn = () => {
      const v = Math.random() < 0.5;
      const line = (1 + Math.floor(Math.random() * ((v ? W : H) / C - 1))) * C - 1;
      const dir = Math.random() < 0.5 ? 1 : -1;
      B.push({ v, l: line, p: dir > 0 ? -60 : (v ? H : W) + 60, d: dir, sp: 110 + Math.random() * 90, len: 50 + Math.random() * 40, c: COL[Math.floor(Math.random() * 3)] });
    };
    const draw = () => {
      if (!cx) return;
      cx.clearRect(0, 0, W, H);
      B.forEach(b => {
        const x0 = b.v ? b.l : b.p - b.d * b.len, y0 = b.v ? b.p - b.d * b.len : b.l, x1 = b.v ? b.l : b.p, y1 = b.v ? b.p : b.l;
        const g = cx!.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, 'rgba(' + b.c + ',0)');
        g.addColorStop(1, 'rgba(' + b.c + ',.95)');
        cx!.strokeStyle = g; cx!.lineWidth = 1.6; cx!.beginPath(); cx!.moveTo(x0 + 0.5, y0 + 0.5); cx!.lineTo(x1 + 0.5, y1 + 0.5); cx!.stroke();
        cx!.fillStyle = 'rgba(' + b.c + ',1)'; cx!.shadowColor = 'rgba(' + b.c + ',1)'; cx!.shadowBlur = 8;
        cx!.beginPath(); cx!.arc(x1 + 0.5, y1 + 0.5, 1.8, 0, 6.2832); cx!.fill(); cx!.shadowBlur = 0;
      });
    };
    const frame = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now;
      acc += dt; if (acc > 0.42 && B.length < limit()) { acc = 0; spawn(); }
      B.forEach(b => { b.p += b.d * b.sp * dt; });
      B = B.filter(b => { const lim = (b.v ? H : W) + 70; return b.d > 0 ? b.p < lim : b.p > -70; });
      draw();
      raf = requestAnimationFrame(frame);
    };
    const run = () => { if (!raf && visible && !rm && cx) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    const onVisibility = () => { visible = !document.hidden; run(); };

    resize();
    if (cx && !rm) {
      for (let i = 0; i < 4; i++) { spawn(); B[i].p = (B[i].v ? H : W) * (0.2 + i * 0.18); }
      draw();
      run();
    }
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div ref={root} className="ux u226 site-bg" aria-hidden="true">
      <div className="u226-floor"><i /></div>
      <div className="u226-gd" />
      <div className="u226-gl" />
      <canvas ref={canvas} className="u226-cv" />
      <div className="u226-glow" />
    </div>
  );
}
