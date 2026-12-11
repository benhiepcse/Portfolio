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

  const move = (event: PointerEvent<HTMLElement>) => {
    if (reduced || event.pointerType === 'touch' || !card.current) return;
    const r = card.current.getBoundingClientRect();
    const x = (event.clientX - r.left) / r.width;
    const y = (event.clientY - r.top) / r.height;
    card.current.style.setProperty('--rx', `${((0.5 - y) * 16).toFixed(2)}deg`);
    card.current.style.setProperty('--ry', `${((x - 0.5) * 18).toFixed(2)}deg`);
    card.current.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
    card.current.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
    card.current.classList.add('is-live');
  };
  const leave = () => {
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
