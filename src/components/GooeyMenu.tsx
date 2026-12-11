// Lucian UX/UI Prompts #460 (floating button) and #410 (settings sheet) · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Settings2 } from 'lucide-react';
import type { Locale, LocalizedText } from '../data/portfolio';
import { prefersReducedMotion } from './motion';
import './GooeyMenu.css';

/**
 * One row in the Settings sheet.
 * - `render` shows a control on the right of the row (switch, picker…).
 * - `onSelect` turns the row into a button that runs an action.
 * Add a feature by declaring one more item; the sheet's structure and animation do not change.
 */
export type UtilityItem = {
  id: string;
  label: LocalizedText;
  icon: ReactNode;
  render?: () => ReactNode;
  onSelect?: () => void;
};

type Labels = { menu: string; open: string; close: string; done: string; saved: string };

/**
 * Floating button (#460 blob, + turns into ×) that opens the Settings sheet (#410).
 * `changeKey` should change whenever a setting changes so the emblem can react.
 */
export function GooeyMenu({ items, locale, labels, changeKey }: { items: UtilityItem[]; locale: Locale; labels: Labels; changeKey: string }) {
  const uid = useId().replace(/:/g, '');
  const [open, setOpenState] = useState(false);
  const [saved, setSaved] = useState(false);
  const [live, setLive] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const fab = useRef<HTMLButtonElement>(null);
  const fabBlob = useRef<HTMLElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const emblem = useRef<HTMLSpanElement>(null);
  const openRef = useRef(false);
  const focusSheet = useRef(false);
  const timers = useRef<number[]>([]);

  const squish = (k: number) => {
    if (prefersReducedMotion() || !fabBlob.current?.animate) return;
    fabBlob.current.animate(
      [{ transform: 'scale(1)' }, { transform: `scale(${k})`, offset: 0.3 }, { transform: 'scale(1.06)', offset: 0.65 }, { transform: 'scale(1)' }],
      { duration: 560, easing: 'ease-out' },
    );
  };
  const bump = (cls: 'is-hop' | 'is-tap') => {
    const node = emblem.current;
    if (!node) return;
    node.classList.remove('is-hop', 'is-tap');
    void node.getBoundingClientRect();
    node.classList.add(cls);
  };

  const setOpen = useCallback((value: boolean, focusFab?: boolean) => {
    if (openRef.current !== value) {
      openRef.current = value;
      timers.current.forEach(clearTimeout);
      timers.current = [];
      setSaved(false);
      setOpenState(value);
      squish(value ? 0.86 : 0.9);
    }
    if (!value && focusFab) fab.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // A setting changed: the emblem gives a little tap.
  const firstKey = useRef(changeKey);
  useEffect(() => {
    if (changeKey === firstKey.current) return;
    firstKey.current = changeKey;
    if (openRef.current) bump('is-tap');
  }, [changeKey]);

  // Click or tap outside closes the sheet.
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', outside, true);
    return () => document.removeEventListener('pointerdown', outside, true);
  }, [open, setOpen]);

  // Opened from the keyboard: move focus to the first control in the sheet.
  useLayoutEffect(() => {
    if (!open || !focusSheet.current) return;
    focusSheet.current = false;
    sheet.current?.querySelector<HTMLElement>('button, [href], [tabindex]:not([tabindex="-1"])')?.focus({ preventScroll: true });
  }, [open]);

  function done() {
    if (saved) return;
    setSaved(true);
    bump('is-hop');
    setLive(labels.saved);
    const hadFocus = sheet.current?.contains(document.activeElement) ?? false;
    timers.current.push(window.setTimeout(() => setOpen(false, hadFocus), prefersReducedMotion() ? 600 : 1100));
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape' && openRef.current) {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false, true);
    }
  }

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
      <div className="u460-st">
        <div className="u460-sh" aria-hidden="true">
          <i ref={fabBlob} className="u460-bb is-fab" />
        </div>
        <button
          ref={fab}
          type="button"
          className="u460-fab"
          aria-label={open ? labels.close : labels.open}
          aria-expanded={open}
          aria-controls={uid + 's'}
          aria-haspopup="dialog"
          onClick={event => { focusSheet.current = event.detail === 0; setOpen(!openRef.current); }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
        </button>
      </div>

      <div
        ref={sheet}
        id={uid + 's'}
        className="u410-s"
        role="dialog"
        aria-labelledby={uid + 't'}
        aria-hidden={open ? undefined : true}
        inert={!open}
      >
        <div className="u410-hd">
          <span ref={emblem} className="u410-ck" aria-hidden="true" onAnimationEnd={() => emblem.current?.classList.remove('is-hop', 'is-tap')}><Settings2 /></span>
          <b id={uid + 't'}>{labels.menu}</b>
        </div>
        {items.map(item => item.onSelect ? (
          <button key={item.id} type="button" className="u410-r is-action" onClick={() => { item.onSelect?.(); setOpen(false, true); }}>
            <span className="u410-lb"><span className="u410-ic" aria-hidden="true">{item.icon}</span>{item.label[locale]}</span>
          </button>
        ) : (
          <div key={item.id} className="u410-r" role="group" aria-label={item.label[locale]}>
            <span className="u410-lb"><span className="u410-ic" aria-hidden="true">{item.icon}</span>{item.label[locale]}</span>
            <span className="u410-ctl">{item.render?.()}</span>
          </div>
        ))}
        <button type="button" className={'u410-go' + (saved ? ' is-ok' : '')} onClick={done}>
          <span>{labels.done}</span>
          <span aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-6.5" /></svg>{labels.saved}</span>
        </button>
      </div>
      <p className="u410-live" role="status">{live}</p>
    </div>
  );
}
