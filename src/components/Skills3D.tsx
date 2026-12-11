import { useRef, type CSSProperties, type PointerEvent } from 'react';
import { Bot, Brain, Code2, Eye, Layers, Library, MessageSquareText, ScanText, Wrench } from 'lucide-react';
import type { Locale, SkillGroup, SkillIcon } from '../data/portfolio';
import { useReducedMotion } from './motion';
import './Skills3D.css';

const ICONS: Record<SkillIcon, typeof Brain> = {
  brain: Brain, layers: Layers, eye: Eye, scan: ScanText, message: MessageSquareText, bot: Bot, code: Code2, library: Library, wrench: Wrench,
};

/**
 * Skill cards in 3D: each card floats on its own rhythm, tilts toward the pointer with a moving glare,
 * and its icon cube and chips sit on raised layers (translateZ) so they parallax against the card.
 * Reduced motion: static cards, no float or tilt.
 */
function SkillCard({ group, locale, index }: { group: SkillGroup; locale: Locale; index: number }) {
  const card = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const Icon = ICONS[group.icon];

  // Pointer tilt: read the rect once per frame and write CSS variables in the same frame (no layout thrash).
  const frame = useRef(0);
  const point = useRef({ x: 0, y: 0 });
  const move = (event: PointerEvent<HTMLElement>) => {
    if (reduced || event.pointerType === 'touch' || !card.current) return;
    point.current = { x: event.clientX, y: event.clientY };
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const node = card.current;
      if (!node) return;
      const r = node.getBoundingClientRect();
      const x = (point.current.x - r.left) / r.width;
      const y = (point.current.y - r.top) / r.height;
      node.style.setProperty('--rx', `${((0.5 - y) * 16).toFixed(2)}deg`);
      node.style.setProperty('--ry', `${((x - 0.5) * 18).toFixed(2)}deg`);
      node.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
      node.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
      node.classList.add('is-live');
    });
  };
  const leave = () => {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    const node = card.current;
    if (!node) return;
    ['--rx', '--ry', '--gx', '--gy'].forEach(name => node.style.removeProperty(name));
    node.classList.remove('is-live');
  };

  return (
    <li className="sk-slot" style={{ '--d': `${(index % 6) * -0.9}s` } as CSSProperties}>
      <article ref={card} className="sk-card" style={{ '--h': group.hue } as CSSProperties} onPointerMove={move} onPointerLeave={leave} aria-labelledby={`skill-${group.id}`}>
        <span className="sk-glare" aria-hidden="true" />
        <div className="sk-cube" aria-hidden="true">
          <span className="sk-face sk-front"><Icon /></span>
        </div>
        <h4 id={`skill-${group.id}`}>{group.label[locale]}</h4>
        <ul className="sk-chips">
          {group.items.map((item, i) => <li key={item} style={{ '--i': i } as CSSProperties}>{item}</li>)}
        </ul>
        <span className="sk-count mono" aria-hidden="true">{String(group.items.length).padStart(2, '0')}</span>
      </article>
    </li>
  );
}

export function Skills3D({ groups, locale, aiTitle, toolsTitle }: { groups: readonly SkillGroup[]; locale: Locale; aiTitle: string; toolsTitle: string }) {
  const ai = groups.filter(group => group.kind === 'ai');
  const tools = groups.filter(group => group.kind === 'tools');
  return (
    <div className="sk">
      <h3 className="sk-group-title"><span>{aiTitle}</span></h3>
      <ul className="sk-grid">{ai.map((group, i) => <SkillCard key={group.id} group={group} locale={locale} index={i} />)}</ul>
      <h3 className="sk-group-title"><span>{toolsTitle}</span></h3>
      <ul className="sk-grid">{tools.map((group, i) => <SkillCard key={group.id} group={group} locale={locale} index={i + 3} />)}</ul>
    </div>
  );
}
