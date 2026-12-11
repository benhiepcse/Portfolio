// Lucian UX/UI Prompt #039 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#039
import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { Atom, BarChart3, Binary, Brain, CircuitBoard, Code2, Cpu, Dices, FlaskConical, FunctionSquare, GitBranch, Grid3x3, Layers, ListTree, MemoryStick, Network, Sigma, SquareTerminal, TestTubes, Users } from 'lucide-react';
import type { Course, CourseIcon, CourseTrack, Locale } from '../data/portfolio';
import { prefersReducedMotion } from './motion';

const ICONS: Record<CourseIcon, typeof Sigma> = {
  sigma: Sigma, function: FunctionSquare, grid: Grid3x3, dice: Dices, network: Network, chart: BarChart3,
  terminal: SquareTerminal, code: Code2, tree: ListTree, cpu: Cpu, layers: Layers, git: GitBranch, brain: Brain,
  atom: Atom, flask: FlaskConical, beaker: TestTubes, binary: Binary, chip: MemoryStick, circuit: CircuitBoard, users: Users,
};

type Text = { tabs: string; completed: string; upcoming: string; pending: string; scoreLabel: string };

function Rows({ courses, locale, text, listRef, leaving }: {
  courses: readonly Course[]; locale: Locale; text: Text; listRef?: React.Ref<HTMLUListElement>; leaving?: boolean;
}) {
  return (
    <ul ref={listRef} className={'u039-list' + (leaving ? ' is-leaving' : '')} aria-hidden={leaving || undefined}>
      {courses.map((course, index) => {
        const Icon = ICONS[course.icon];
        const upcoming = course.status === 'upcoming';
        const hasScore = Boolean(course.score || course.grade);
        return (
          <li key={course.id} className="u039-row" style={{ transitionDelay: `${index * 45}ms` } as CSSProperties}>
            <span className="u039-art" aria-hidden="true"><Icon /></span>
            <span className="u039-main">
              <b>{course.name[locale]}{upcoming && <span className="u039-badge">{text.upcoming}</span>}</b>
              <small>{course.code ? `${course.code} · ` : ''}{upcoming ? text.upcoming : text.completed}</small>
            </span>
            <em aria-label={`${text.scoreLabel}: ${hasScore ? [course.score, course.grade].filter(Boolean).join(' ') : upcoming ? '—' : text.pending}`}>
              <span className="u039-score">{course.score ?? '—'}</span>
              <span className={'u039-grade' + (hasScore ? '' : ' is-empty')}>{course.grade ?? (upcoming ? '—' : text.pending)}</span>
            </em>
          </li>
        );
      })}
    </ul>
  );
}

export function Coursework({ tracks, locale, text }: { tracks: readonly CourseTrack[]; locale: Locale; text: Text }) {
  const uid = useId().replace(/:/g, '');
  const [current, setCurrent] = useState(0);
  const [leaving, setLeaving] = useState<{ index: number; dir: number; id: number } | null>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pill = useRef<HTMLSpanElement>(null);
  const incoming = useRef<HTMLUListElement>(null);
  const outgoing = useRef<HTMLUListElement>(null);
  const direction = useRef(0);
  const first = useRef(true);

  const movePill = (animate: boolean) => {
    const tab = tabRefs.current[current];
    const node = pill.current;
    if (!tab || !node) return;
    if (!animate) node.style.transition = 'none';
    node.style.setProperty('--x', tab.offsetLeft + 'px');
    node.style.setProperty('--w', tab.offsetWidth + 'px');
    if (!animate) { void node.offsetWidth; node.style.transition = ''; }
  };

  useLayoutEffect(() => {
    movePill(!first.current);
    // Keep the selected tab visible inside the horizontally scrolling tab bar without moving the page.
    const bar = tabsRef.current;
    const tab = tabRefs.current[current];
    if (bar && tab && bar.scrollWidth > bar.clientWidth) {
      const left = tab.offsetLeft - 8;
      const right = tab.offsetLeft + tab.offsetWidth + 8 - bar.clientWidth;
      if (bar.scrollLeft > left) bar.scrollLeft = left;
      else if (bar.scrollLeft < right) bar.scrollLeft = right;
    }
    if (first.current) { first.current = false; return; }
    const dir = direction.current;
    const next = incoming.current;
    const old = outgoing.current;
    if (!next || prefersReducedMotion()) return;
    const rows = Array.from(next.children) as HTMLElement[];
    rows.forEach(row => { row.style.transform = `translateX(${dir * 70}%)`; row.style.opacity = '0'; });
    void next.offsetWidth;
    rows.forEach(row => { row.style.transform = ''; row.style.opacity = ''; });
    if (old) {
      void old.offsetWidth;
      (Array.from(old.children) as HTMLElement[]).forEach(row => { row.style.transform = `translateX(${-dir * 60}%)`; row.style.opacity = '0'; });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(() => setLeaving(null), prefersReducedMotion() ? 0 : 700);
    return () => clearTimeout(timer);
  }, [leaving]);

  // Keep the pill aligned when fonts load or the viewport changes.
  useEffect(() => {
    const realign = () => movePill(false);
    window.addEventListener('resize', realign);
    document.fonts?.ready.then(realign);
    return () => window.removeEventListener('resize', realign);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, locale]);

  function select(index: number, focus?: boolean) {
    if (index === current) { if (focus) tabRefs.current[index]?.focus(); return; }
    direction.current = index > current ? 1 : -1;
    setLeaving(prefersReducedMotion() ? null : { index: current, dir: direction.current, id: Date.now() });
    setCurrent(index);
    if (focus) tabRefs.current[index]?.focus();
  }

  return (
    <div className="ux u039">
      <div ref={tabsRef} className="u039-tabs" role="tablist" aria-label={text.tabs}>
        <span ref={pill} className="u039-pill" aria-hidden="true" />
        {tracks.map((track, index) => (
          <button
            key={track.id}
            ref={node => { tabRefs.current[index] = node; }}
            id={`${uid}-tab-${track.id}`}
            className="u039-tab"
            type="button"
            role="tab"
            aria-selected={index === current}
            aria-controls={`${uid}-panel`}
            tabIndex={index === current ? 0 : -1}
            onClick={() => select(index)}
            onKeyDown={event => {
              const last = tracks.length - 1;
              const next = event.key === 'ArrowRight' ? (index + 1) % tracks.length
                : event.key === 'ArrowLeft' ? (index - 1 + tracks.length) % tracks.length
                  : event.key === 'Home' ? 0 : event.key === 'End' ? last : -1;
              if (next >= 0) { event.preventDefault(); select(next, true); }
            }}
          >
            {track.label[locale]}<span className="u039-count">{track.courses.length}</span>
          </button>
        ))}
      </div>
      <div className="u039-panel" id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${tracks[current].id}`} tabIndex={0}>
        {leaving && <Rows key={'out' + leaving.id} listRef={outgoing} courses={tracks[leaving.index].courses} locale={locale} text={text} leaving />}
        <Rows key={'in' + current} listRef={incoming} courses={tracks[current].courses} locale={locale} text={text} />
      </div>
    </div>
  );
}
