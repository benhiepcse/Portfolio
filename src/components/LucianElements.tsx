// Lucian UX/UI Prompts #447, #448, #402, #435 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/
import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import { ArrowUpRight, Check, Copy, Download, FileText, Github, Linkedin, Mail, Phone, X } from 'lucide-react';
import type { Locale } from '../data/portfolio';
import toggleArt from './toggle-art.json';
import './LucianElements.css';

const vars = (values: Record<string, string | number>) => values as CSSProperties;

/* #447 · Day–night dark mode toggle. Colours live inside the switch; state mirrors the root theme. */
export function ThemeToggle({ dark, onToggle, label }: { dark: boolean; onToggle: () => void; label: string }) {
  return (
    <div className="ux u447">
      <button
        type="button"
        className="u447-b"
        role="switch"
        aria-checked={dark}
        aria-label={label}
        onClick={onToggle}
        dangerouslySetInnerHTML={{ __html: toggleArt }}
      />
    </div>
  );
}

/* #448 · Globe language picker, limited to English and Tiếng Việt. */
const LANGUAGES = [
  { value: 'en' as const, name: 'English', code: 'EN', lang: 'en' },
  { value: 'vi' as const, name: 'Tiếng Việt', code: 'VI', lang: 'vi' },
];

type Label = { key: number; name: string; lang: string; out: boolean };

export function LanguageSelect({ locale, onChange, label, changedPrefix }: {
  locale: Locale; onChange: (value: Locale) => void; label: string; changedPrefix: string;
}) {
  const uid = useId().replace(/:/g, '');
  const current = LANGUAGES.findIndex(option => option.value === locale);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(current);
  const [labels, setLabels] = useState<Label[]>([{ key: 0, name: LANGUAGES[current].name, lang: LANGUAGES[current].lang, out: false }]);
  const [spin, setSpin] = useState(0);
  const [announce, setAnnounce] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const lb = useRef<HTMLSpanElement>(null);
  const shown = useRef(locale);

  // Keep the label in sync when the locale changes from anywhere.
  useEffect(() => {
    if (shown.current === locale) return;
    shown.current = locale;
    const next = LANGUAGES[current];
    setLabels(previous => [...previous.filter(item => !item.out).map(item => ({ ...item, out: true })), { key: Date.now(), name: next.name, lang: next.lang, out: false }]);
    setSpin(value => value + 1);
    const timer = setTimeout(() => setLabels(previous => previous.filter(item => !item.out)), 420);
    return () => clearTimeout(timer);
  }, [locale, current]);

  // Animate the label width to the incoming language name.
  useLayoutEffect(() => {
    const box = lb.current;
    const span = box?.querySelector<HTMLSpanElement>('span:not(.is-out)');
    if (box && span && span.offsetWidth) box.style.width = span.offsetWidth + 'px';
  }, [labels]);
  useEffect(() => {
    document.fonts?.ready.then(() => {
      const box = lb.current;
      const span = box?.querySelector<HTMLSpanElement>('span:not(.is-out)');
      if (box && span && span.offsetWidth) box.style.width = span.offsetWidth + 'px';
    });
  }, []);

  useEffect(() => { if (open) list.current?.focus({ preventScroll: true }); }, [open]);
  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (open && !wrap.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside, true);
    return () => document.removeEventListener('pointerdown', outside, true);
  }, [open]);

  function show() { setActive(current); setOpen(true); }
  function close(back?: boolean) { setOpen(false); if (back) button.current?.focus({ preventScroll: true }); }
  function pick(index: number) {
    close(true);
    if (index === current) return;
    onChange(LANGUAGES[index].value);
    setAnnounce(changedPrefix + LANGUAGES[index].name);
  }

  return (
    <div ref={root} className={'ux u448' + (open ? ' is-open' : '')}>
      <div ref={wrap} className="u448-w">
        <button
          ref={button}
          type="button"
          className="u448-b"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={uid + 'p'}
          aria-label={`${label}: ${LANGUAGES[current].name}`}
          onClick={() => (open ? close() : show())}
          onKeyDown={event => { if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); show(); } }}
        >
          <span key={spin} className={'u448-g' + (spin ? ' is-spin' : '')} aria-hidden="true">
            <svg viewBox="0 0 22 22">
              <defs><clipPath id={uid + 'c'}><circle cx="11" cy="11" r="8.6" /></clipPath></defs>
              <circle cx="11" cy="11" r="8.6" />
              <g clipPath={`url(#${uid}c)`}>
                <g className="mer"><path d="M-13 2.4c-4.2 2.6-4.2 14.6 0 17.2M-13 2.4c4.2 2.6 4.2 14.6 0 17.2M-5 2.4c-4.2 2.6-4.2 14.6 0 17.2M-5 2.4c4.2 2.6 4.2 14.6 0 17.2M3 2.4c-4.2 2.6-4.2 14.6 0 17.2M3 2.4c4.2 2.6 4.2 14.6 0 17.2M11 2.4c-4.2 2.6-4.2 14.6 0 17.2M11 2.4c4.2 2.6 4.2 14.6 0 17.2M19 2.4c-4.2 2.6-4.2 14.6 0 17.2M19 2.4c4.2 2.6 4.2 14.6 0 17.2M27 2.4c-4.2 2.6-4.2 14.6 0 17.2M27 2.4c4.2 2.6 4.2 14.6 0 17.2" /></g>
                <path d="M2.6 8.2h16.8M2.6 13.8h16.8" />
              </g>
            </svg>
          </span>
          <span ref={lb} className="u448-lb">
            {labels.map(item => <span key={item.key} lang={item.lang} className={item.out ? 'is-out' : item.key ? 'is-in' : undefined}>{item.name}</span>)}
          </span>
          <svg className="u448-cv" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.6 6 7.6l3-3" /></svg>
        </button>
        <ul
          ref={list}
          id={uid + 'p'}
          className="u448-p"
          role="listbox"
          aria-label={label}
          tabIndex={-1}
          aria-activedescendant={open ? `${uid}o${active}` : undefined}
          onKeyDown={event => {
            const key = event.key;
            if (key === 'ArrowDown') { event.preventDefault(); setActive(value => (value + 1) % LANGUAGES.length); }
            else if (key === 'ArrowUp') { event.preventDefault(); setActive(value => (value - 1 + LANGUAGES.length) % LANGUAGES.length); }
            else if (key === 'Home') { event.preventDefault(); setActive(0); }
            else if (key === 'End') { event.preventDefault(); setActive(LANGUAGES.length - 1); }
            else if (key === 'Enter' || key === ' ') { event.preventDefault(); pick(active); }
            else if (key === 'Escape') { event.preventDefault(); event.stopPropagation(); close(true); }
            else if (key === 'Tab') close();
          }}
        >
          {LANGUAGES.map((option, index) => (
            <li
              key={option.value}
              id={`${uid}o${index}`}
              className={'u448-o' + (open && index === active ? ' is-act' : '')}
              role="option"
              lang={option.lang}
              aria-selected={index === current}
              style={vars({ '--i': index })}
              onPointerEnter={() => { if (open) setActive(index); }}
              onClick={() => pick(index)}
            >
              <span>{option.name}</span><em>{option.code}</em>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5" /></svg>
            </li>
          ))}
        </ul>
      </div>
      <p className="u448-live" role="status">{announce}</p>
    </div>
  );
}

/* #402 · Contact link buttons. Same width, staggered spring-in, press response and truthful link feedback. */
export type ContactLink = {
  key: string;
  title: string;
  detail: string;
  /** For 'copy' tiles: the value to put on the clipboard (no link is opened). */
  href: string;
  kind: 'external' | 'mail' | 'tel' | 'download' | 'copy';
  icon: 'github' | 'linkedin' | 'mail' | 'phone' | 'cv';
};

const ICONS = { github: Github, linkedin: Linkedin, mail: Mail, phone: Phone, cv: FileText };

export function ContactLinks({ links, text, notify }: {
  links: ContactLink[];
  text: { newTab: string; opening: string; opened: string; openingMail: string; calling: string; cvRequested: string; copyHint: string; copied: string; copyFailed: string };
  notify: (message: string) => void;
}) {
  const [state, setState] = useState<{ key: string; phase: 'busy' | 'ok' } | null>(null);
  const [live, setLive] = useState('');
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  async function copy(link: ContactLink) {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    let done = false;
    try {
      await navigator.clipboard.writeText(link.href);
      done = true;
    } catch {
      // Fallback for browsers or contexts without the async clipboard API.
      const area = document.createElement('textarea');
      area.value = link.href;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try { done = document.execCommand('copy'); } catch { done = false; }
      area.remove();
    }
    notify(done ? text.copied : `${text.copyFailed} ${link.href}`);
    if (!done) return;
    setState({ key: link.key, phase: 'ok' });
    timers.current.push(window.setTimeout(() => setState(null), 1600));
  }

  function feedback(link: ContactLink) {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (link.kind === 'download') { notify(text.cvRequested); return; }
    const busy = link.kind === 'external' ? text.opening : link.kind === 'mail' ? text.openingMail : text.calling;
    setState({ key: link.key, phase: 'busy' });
    setLive(`${link.title}: ${busy}`);
    if (link.kind === 'external') {
      timers.current.push(window.setTimeout(() => { setState({ key: link.key, phase: 'ok' }); setLive(`${link.title}: ${text.opened}`); }, 500));
      timers.current.push(window.setTimeout(() => setState(null), 1900));
    } else {
      timers.current.push(window.setTimeout(() => setState(null), 1200));
    }
  }

  return (
    <div className="ux u402">
      <ul className="u402-st">
        {links.map((link, index) => {
          const Icon = ICONS[link.icon];
          const external = link.kind === 'external';
          const phase = state?.key === link.key ? state.phase : null;
          const busyText = external ? text.opening : link.kind === 'mail' ? text.openingMail : text.calling;
          return (
            <li key={link.key}>
              {link.kind === 'copy' ? (
                <button
                  type="button"
                  className={'u402-b' + (phase === 'ok' ? ' is-ok' : '')}
                  data-brand={link.key}
                  style={vars({ '--i': index })}
                  aria-label={`${link.title}: ${link.detail} (${text.copyHint})`}
                  onClick={() => { void copy(link); }}
                >
                  <span className="u402-ic" aria-hidden="true"><Icon /></span>
                  <span className="u402-lb" aria-hidden="true">
                    <span className="u402-tx"><b>{link.title}</b><small>{link.detail}</small></span>
                    <span className="u402-ss">
                      <i><svg viewBox="0 0 18 18"><path d="M4 9.4l3.2 3.1L14 5.6" /></svg></i>
                      <em><span>{text.copied}</span><span>{text.copied}</span></em>
                    </span>
                  </span>
                  <span className="u402-go" aria-hidden="true"><Copy /></span>
                </button>
              ) : (
              <a
                className={'u402-b' + (phase === 'busy' ? ' is-busy' : '') + (phase === 'ok' ? ' is-ok' : '')}
                data-brand={link.key}
                style={vars({ '--i': index })}
                href={link.href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                {...(link.kind === 'download' ? { download: '' } : {})}
                aria-label={`${link.title}: ${link.detail}${external ? ` (${text.newTab})` : ''}`}
                onClick={(event: MouseEvent<HTMLAnchorElement>) => { if (!event.defaultPrevented) feedback(link); }}
              >
                <span className="u402-ic" aria-hidden="true"><Icon /></span>
                <span className="u402-lb" aria-hidden="true">
                  <span className="u402-tx"><b>{link.title}</b><small>{link.detail}</small></span>
                  <span className="u402-ss">
                    <i><svg viewBox="0 0 18 18"><path d="M4 9.4l3.2 3.1L14 5.6" /></svg></i>
                    <em><span>{busyText}</span><span>{text.opened}</span></em>
                  </span>
                </span>
                <span className="u402-go" aria-hidden="true">{link.kind === 'download' ? <Download /> : <ArrowUpRight />}</span>
              </a>
              )}
            </li>
          );
        })}
      </ul>
      <p className="u402-live" role="status">{live}</p>
    </div>
  );
}

/* #435 · Toast used for CV download feedback. */
export function Toast({ message, dismiss, label }: { message: string; dismiss: () => void; label: string }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(dismiss, 4500);
    return () => clearTimeout(timer);
  }, [message, dismiss]);
  return (
    <div className="ux u435" role="status" aria-live="polite">
      {message && (
        <div className="u435-t is-in">
          <span className="u435-ic"><span className="ok"><Check /></span></span>
          <span className="u435-tx"><b>{message}</b></span>
          <button type="button" className="u435-x" onClick={dismiss} aria-label={label}><X /></button>
        </div>
      )}
    </div>
  );
}

export function StatusChip({ children, tone = 'positive' }: { children: ReactNode; tone?: 'positive' | 'active' | 'neutral' }) {
  return <span className={'chip chip-' + tone}><i aria-hidden="true" />{children}</span>;
}
