import { useEffect, useRef, useState } from 'react';

type Point = { x: number; y: number; z: number; size: number };
type Props = { label: string; hint: string };

function makePoints(count: number): Point[] {
  let seed = 1847;
  const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  return Array.from({ length: count }, () => {
    const angle = random() * Math.PI * 2;
    const height = random();
    const cap = height > 0.44 && height < 0.53 || height > 0.92;
    const radius = cap ? 0.68 : 0.48;
    return { x: Math.cos(angle) * radius, y: (height - 0.5) * 1.8, z: Math.sin(angle) * radius, size: 1.6 };
  });
}

export function PerceptionScene({ label, hint }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState(0);
  const english = label.startsWith('Interactive');
  const modes = english ? ['3D Perception', 'Depth Estimation', 'Object Detection'] : ['Thị giác 3D', 'Ước lượng độ sâu', 'Phát hiện vật thể'];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let context: CanvasRenderingContext2D | null = null;
    try { context = canvas.getContext('2d'); } catch { return; }
    if (!context) return;
    const points = makePoints(1600);
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0, pointerX = 0, pointerY = 0, width = 0, height = 0, animation = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 1.75);
      width = rect.width; height = rect.height;
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      context?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = () => {
      if (!context) return;
      context.clearRect(0, 0, width, height);
      const rotation = (reduceMotion ? 0.4 : frame * 0.0025) + pointerX * 0.18;
      const cos = Math.cos(rotation), sin = Math.sin(rotation);
      const projected = points.map((point) => {
        const x = point.x * cos - point.z * sin;
        const z = point.x * sin + point.z * cos;
        const depth = 3.6 + z;
        const scale = Math.min(width, height) * 0.72 / depth;
        return { x: width * 0.57 + x * scale, y: height * 0.5 + (point.y + pointerY * 0.12) * scale, z, size: point.size * (4.5 / depth) };
      }).sort((a, b) => b.z - a.z);
      for (const point of projected) {
        context.beginPath(); context.arc(point.x, point.y, point.size, 0, Math.PI * 2);
        context.fillStyle = mode === 1 ? `hsl(${(point.z + .7) * 165} 80% 58%)` : `rgba(131,217,175,${.65 - point.z * .45})`; context.fill();
      }
      if (mode !== 2) return;
      const xs = projected.map(point => point.x), ys = projected.map(point => point.y);
      const left = Math.min(...xs), top = Math.min(...ys);
      context.strokeStyle = 'rgba(142, 230, 176, 0.45)'; context.lineWidth = 1;
      context.strokeRect(left, top, Math.max(...xs) - left, Math.max(...ys) - top);
      context.fillStyle = 'rgba(242, 245, 243, 0.72)'; context.font = '11px ui-monospace, monospace';
      context.fillText(english ? 'Cluster bounds' : 'Biên cụm điểm', left, top - 9);
      
    };
    const onPointerMove = (event: PointerEvent) => {
      if (reduceMotion) return;
      cancelAnimationFrame(animation);
      animation = requestAnimationFrame(draw);
      const rect = canvas.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const observer = new ResizeObserver(() => { resize(); draw(); });
    observer.observe(canvas); canvas.addEventListener('pointermove', onPointerMove); resize(); draw();
    return () => { cancelAnimationFrame(animation); observer.disconnect(); canvas.removeEventListener('pointermove', onPointerMove); };
  }, [mode, english]);

  return <figure className="perception-scene">
    <div className="calibration-corners" aria-hidden="true" />
    <canvas ref={canvasRef} role="img" aria-label={label + ' · ' + modes[mode]} />
    <div className="scene-controls">{modes.map((name, i) => <button key={name} type="button" aria-pressed={mode === i} onClick={() => setMode(i)}>{name}</button>)}</div>
    <figcaption><span>{english ? 'Simulated point cloud' : 'Đám mây điểm mô phỏng'}</span><span>{hint}</span></figcaption>
  </figure>;
}
