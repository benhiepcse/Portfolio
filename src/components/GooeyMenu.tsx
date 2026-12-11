// Lucian UX/UI Prompt #460 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#460
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import type { Locale, LocalizedText } from '../data/portfolio';
import { prefersReducedMotion } from './motion';
import './GooeyMenu.css';

/**
 * One entry in the floating utility menu.
 * - `render` shows a panel next to the menu (the menu stays open while it is in use).
 * - `onSelect` runs an action and closes the menu.
 * Add a feature by declaring one more item; the menu's structure and animation do not change.
 */
export type UtilityItem = {
  id: string;
  label: LocalizedText;
  icon: ReactNode;
  render?: () => ReactNode;
  onSelect?: () => void;
};

type Labels = { menu: string; open: string; close: string };

const R_BASE = 94;
const MARGIN_DEG = 15;

/** Fan the items toward the side of the viewport that has room (away from the nearest corner). */
function fanOffsets(count: number, rect: DOMRect | null) {
  const cx = rect ? rect.left + rect.width / 2 : window.innerWidth;
  const cy = rect ? rect.top + rect.height / 2 : window.innerHeight;
  const toLeft = cx > window.innerWidth / 2;
  const toUp = cy > window.innerHeight / 2;
  const from = toLeft ? 180 : toUp ? 360 : 0;
  const to = toUp ? 270 : 90;
  const sign = Math.sign(to - from);
  const start = from + sign * MARGIN_DEG;
  const end = to - sign * MARGIN_DEG;
  const radius = R_BASE + Math.max(0, count - 4) * 22;
  return Array.from({ length: count }, (_, i) => {
    const deg = count === 1 ? (start + end) / 2 : start + ((end - start) * i) / (count - 1);
    const a = (deg * Math.PI) / 180;
    return { x: +(Math.cos(a) * radius).toFixed(1), y: +(Math.sin(a) * radius).toFixed(1) };
  });
}

export function GooeyMenu({ items, locale, labels }: { items: UtilityItem[]; locale: Locale; labels: Labels }) {
  const uid = useId().replace(/:/g, '');
  const [open, setOpenState] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [hover, setHover] = useState(-1);
  const [offsets, setOffsets] = useState(() => items.map(() => ({ x: 0, y: 0 })));
  const [gooOn, setGooOn] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const fab = useRef<HTMLButtonElement>(null);
  const fabBlob = useRef<HTMLElement>(null);
  const blobs = useRef<(HTMLElement | null)[]>([]);
  const actions = useRef<(HTMLButtonElement | null)[]>([]);
  const panel = useRef<HTMLDivElement>(null);
  const gooTimer = useRef(0);
  const openRef = useRef(false);

  const squish = (k: number) => {
    if (prefersReducedMotion() || !fabBlob.current?.animate) return;
    fabBlob.current.animate(
      [{ transform: 'scale(1)' }, { transform: `scale(${k})`, offset: 0.3 }, { transform: 'scale(1.06)', offset: 0.65 }, { transform: 'scale(1)' }],
      { duration: 560, easing: 'ease-out' },
    );
  };

  const setOpen = useCallback((value: boolean, focusFab?: boolean) => {
    if (openRef.current === value) { if (!value && focusFab) fab.current?.focus({ preventScroll: true }); return; }
    openRef.current = value;
    window.clearTimeout(gooTimer.current);
    if (value) {
      setOffsets(fanOffsets(items.length, fab.current?.getBoundingClientRect() ?? null));
      setGooOn(true);
    } else {
      gooTimer.current = window.setTimeout(() => { if (!openRef.current) setGooOn(false); }, prefersReducedMotion() ? 0 : 900);
      setActive(null);
    }
    setHover(-1);
    setOpenState(value);
    squish(value ? 0.86 : 0.9);
    if (!value && focusFab) fab.current?.focus({ preventScroll: true });
  }, [items.length]);

  useEffect(() => () => window.clearTimeout(gooTimer.current), []);

  // Click or tap outside closes the menu.
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', outside, true);
    return () => document.removeEventListener('pointerdown', outside, true);
  }, [open, setOpen]);

  // Move focus into a panel opened from the keyboard.
  const focusPanel = useRef(false);
  useLayoutEffect(() => {
    if (!active || !focusPanel.current) return;
    focusPanel.current = false;
    panel.current?.querySelector<HTMLElement>('button, [href], [tabindex]:not([tabindex="-1"])')?.focus({ preventScroll: true });
  }, [active]);

  function choose(index: number, viaKeyboard: boolean) {
    const item = items[index];
    if (!openRef.current) return;
    const { x, y } = offsets[index];
    const blob = blobs.current[index];
    if (!prefersReducedMotion() && blob?.animate) {
      blob.animate(
        [{ transform: `translate(${x}px,${y}px) scale(1.1)` }, { transform: `translate(${x}px,${y}px) scale(1.28)` }, { transform: `translate(${x}px,${y}px) scale(1)` }],
        { duration: 260, easing: 'ease-out' },
      );
    }
    if (item.render) {
      focusPanel.current = viaKeyboard;
      setActive(current => (current === item.id ? null : item.id));
      return;
    }
    const hadFocus = document.activeElement === actions.current[index];
    window.setTimeout(() => {
      if (!root.current?.isConnected) return;
      item.onSelect?.();
      setOpen(false, hadFocus);
    }, prefersReducedMotion() ? 0 : 200);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!openRef.current) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      if (active) {
        const index = items.findIndex(item => item.id === active);
        setActive(null);
        actions.current[index]?.focus({ preventScroll: true });
      } else {
        setOpen(false, true);
      }
      return;
    }
    const index = actions.current.indexOf(document.activeElement as HTMLButtonElement);
    const onToggle = document.activeElement === fab.current;
    if ((index >= 0 || onToggle) && /^Arrow(Left|Up|Right|Down)$/.test(event.key)) {
      event.preventDefault();
      const d = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1;
      const n = items.length;
      actions.current[index < 0 ? (d > 0 ? 0 : n - 1) : (index + d + n) % n]?.focus({ preventScroll: true });
    }
  }

  const activeItem = items.find(item => item.id === active);

  return (
    <div
      ref={root}
      className={'ux u460' + (open ? ' is-open' : '')}
      onKeyDown={onKeyDown}
      onBlur={event => {
        const next = event.relatedTarget as Node | null;
        if (openRef.current && next && !root.current?.contains(next)) setOpen(false);
      }}
    >
      <svg className="u460-defs" aria-hidden="true" focusable="false">
        <filter id={uid + 'g'} x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="b" />
          <feColorMatrix in="b" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -11" result="g" />
          <feComposite in="SourceGraphic" in2="g" operator="atop" />
        </filter>
      </svg>
      <div className="u460-st">
        <div className="u460-sh" aria-hidden="true">
          <div className="u460-goo" style={gooOn ? { filter: `url(#${uid}g)` } : undefined}>
            {items.map((item, i) => (
              <i
                key={item.id}
                ref={node => { blobs.current[i] = node; }}
                className={'u460-bb' + (hover === i ? ' is-hov' : '') + (active === item.id ? ' is-act' : '')}
                style={{ '--u460-i': i, '--u460-n': items.length, '--u460-tx': open ? offsets[i].x + 'px' : '0px', '--u460-ty': open ? offsets[i].y + 'px' : '0px' } as CSSProperties}
              />
            ))}
            <i ref={fabBlob} className="u460-bb is-fab" />
          </div>
        </div>
        <button
          ref={fab}
          type="button"
          className="u460-fab"
          aria-label={open ? labels.close : labels.open}
          aria-expanded={open}
          aria-controls={uid + 'm'}
          onClick={() => setOpen(!openRef.current)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
        </button>
        <div className="u460-ic" id={uid + 'm'} role="group" aria-label={labels.menu}>
          {items.map((item, i) => (
            <button
              key={item.id}
              ref={node => { actions.current[i] = node; }}
              type="button"
              className={'u460-a' + (active === item.id ? ' is-act' : '')}
              style={{ '--u460-i': i, '--u460-n': items.length, '--u460-tx': open ? offsets[i].x + 'px' : '0px', '--u460-ty': open ? offsets[i].y + 'px' : '0px' } as CSSProperties}
              aria-label={item.label[locale]}
              title={item.label[locale]}
              tabIndex={open ? 0 : -1}
              aria-hidden={open ? undefined : true}
              {...(item.render ? { 'aria-expanded': active === item.id, 'aria-controls': uid + 'p' } : {})}
              onPointerEnter={() => { if (openRef.current) setHover(i); }}
              onPointerLeave={() => setHover(-1)}
              onFocus={() => { if (openRef.current) setHover(i); }}
              onBlur={() => setHover(-1)}
              onClick={event => choose(i, event.detail === 0)}
            >
              {item.icon}
            </button>
          ))}
        </div>
      </div>
      {open && activeItem?.render && (
        <div ref={panel} id={uid + 'p'} className="u460-panel" role="group" aria-label={activeItem.label[locale]} key={activeItem.id}>
          <p className="u460-panel-title">{activeItem.label[locale]}</p>
          {activeItem.render()}
        </div>
      )}
    </div>
  );
}
