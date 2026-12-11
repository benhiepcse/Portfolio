// Lucian UX/UI Prompt #226 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#226
import { useEffect, useRef } from 'react';
import { onIdle, prefersReducedMotion, qualityTier, whenIntroDone } from './device';
import './GridBeamBackground.css';

type Beam = { v: boolean; l: number; p: number; d: number; sp: number; len: number; c: number };

const C = 34;
const COL = ['129,140,248', '45,212,191', '244,114,182'];
const SPOT_R = 90;

/**
 * Site-wide background: the #226 grid with gliding beams and a cursor spotlight, plus a perspective
 * "floor" grid that drifts toward the viewer. Fixed behind every page.
 *
 * Performance notes
 * - The static grid is CSS (painted once). Beams and the cursor spotlight are drawn on one canvas,
 *   so moving the pointer no longer re-masks a full-viewport layer.
 * - Beam heads use a pre-rendered glow sprite instead of per-frame `shadowBlur`.
 * - DPR and beam count follow the device tier; the loop starts after idle, stops when the tab is
 *   hidden, and only redraws the spotlight on demand when no beams are running (reduced motion).
 */
export function GridBeamBackground() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    let cx: CanvasRenderingContext2D | null = null;
    try { cx = cv.getContext('2d'); } catch { cx = null; }
    if (!cx) return;
    const ctx = cx;
    const rm = prefersReducedMotion();
    const tier = qualityTier();
    const dprCap = tier === 'high' ? 1.5 : 1;
    let W = 0, H = 0, raf = 0, last = 0, acc = 0, running = false;
    let B: Beam[] = [];
    const pointer = { x: -999, y: -999, on: false };
    let dark = document.documentElement.dataset.theme !== 'light';
    const limit = () => (tier === 'low' ? 6 : Math.max(9, Math.min(16, Math.round((W * H) / 120000))));

    // Pre-rendered glowing beam heads, one per colour (replaces shadowBlur).
    const sprites = COL.map(c => {
      const s = document.createElement('canvas');
      s.width = s.height = 24;
      const g = s.getContext('2d');
      if (g) {
        const rg = g.createRadialGradient(12, 12, 0, 12, 12, 12);
        rg.addColorStop(0, `rgba(${c},1)`);
        rg.addColorStop(0.18, `rgba(${c},1)`);
        rg.addColorStop(0.4, `rgba(${c},.35)`);
        rg.addColorStop(1, `rgba(${c},0)`);
        g.fillStyle = rg;
        g.fillRect(0, 0, 24, 24);
      }
      return s;
    });

    const resize = () => {
      const dpr = Math.min(dprCap, window.devicePixelRatio || 1);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!running) draw();
    };
    const spawn = () => {
      const v = Math.random() < 0.5;
      const line = (1 + Math.floor(Math.random() * ((v ? W : H) / C - 1))) * C - 1;
      const dir = Math.random() < 0.5 ? 1 : -1;
      B.push({ v, l: line, p: dir > 0 ? -60 : (v ? H : W) + 60, d: dir, sp: 110 + Math.random() * 90, len: 50 + Math.random() * 40, c: Math.floor(Math.random() * 3) });
    };
    const drawSpotlight = () => {
      if (!pointer.on) return;
      const { x, y } = pointer;
      const g = ctx.createRadialGradient(x, y, 0, x, y, SPOT_R);
      const tint = dark ? '129,140,248' : '79,70,229';
      g.addColorStop(0, `rgba(${tint},${dark ? 0.55 : 0.45})`);
      g.addColorStop(1, `rgba(${tint},0)`);
      ctx.strokeStyle = g;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let gx = Math.floor((x - SPOT_R) / C) * C - 1; gx <= x + SPOT_R; gx += C) { ctx.moveTo(gx + 0.5, y - SPOT_R); ctx.lineTo(gx + 0.5, y + SPOT_R); }
      for (let gy = Math.floor((y - SPOT_R) / C) * C - 1; gy <= y + SPOT_R; gy += C) { ctx.moveTo(x - SPOT_R, gy + 0.5); ctx.lineTo(x + SPOT_R, gy + 0.5); }
      ctx.stroke();
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      drawSpotlight();
      for (const b of B) {
        const x0 = b.v ? b.l : b.p - b.d * b.len, y0 = b.v ? b.p - b.d * b.len : b.l, x1 = b.v ? b.l : b.p, y1 = b.v ? b.p : b.l;
        const g = ctx.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, 'rgba(' + COL[b.c] + ',0)');
        g.addColorStop(1, 'rgba(' + COL[b.c] + ',.95)');
        ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x0 + 0.5, y0 + 0.5); ctx.lineTo(x1 + 0.5, y1 + 0.5); ctx.stroke();
        ctx.drawImage(sprites[b.c], x1 + 0.5 - 12, y1 + 0.5 - 12);
      }
    };
    const frame = (now: number) => {
      raf = 0;
      if (!running) return;
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now;
      acc += dt; if (acc > 0.42 && B.length < limit()) { acc = 0; spawn(); }
      for (const b of B) b.p += b.d * b.sp * dt;
      B = B.filter(b => { const lim = (b.v ? H : W) + 70; return b.d > 0 ? b.p < lim : b.p > -70; });
      draw();
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf && running) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    // Pointer spotlight: when beams run it is drawn in the loop; otherwise redraw on demand (one rAF per move).
    let pending = 0;
    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX; pointer.y = e.clientY; pointer.on = e.pointerType !== 'touch';
      if (!running && !pending) pending = requestAnimationFrame(() => { pending = 0; draw(); });
    };
    const onLeave = () => { pointer.on = false; if (!running) draw(); };
    const onVisibility = () => {
      if (document.hidden) stop();
      else if (running) start();
    };
    const themeObserver = new MutationObserver(() => { dark = document.documentElement.dataset.theme !== 'light'; if (!running) draw(); });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    resize();

    // Beams are decorative: start them after the intro, at an idle moment.
    let cancelBeamIdle = () => {};
    const cancelIntro = rm ? () => {} : whenIntroDone(() => {
      cancelBeamIdle = onIdle(() => {
        for (let i = 0; i < 4; i++) { spawn(); B[i].p = (B[i].v ? H : W) * (0.2 + i * 0.18); }
        running = true;
        if (!document.hidden) start();
      }, 2000);
    });
    const cancelIdle = () => { cancelIntro(); cancelBeamIdle(); };

    return () => {
      cancelIdle();
      running = false;
      stop();
      cancelAnimationFrame(pending);
      themeObserver.disconnect();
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
      <canvas ref={canvas} className="u226-cv" />
      <div className="u226-glow" />
    </div>
  );
}
