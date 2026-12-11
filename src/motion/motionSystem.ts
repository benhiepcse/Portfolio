// Motion system: GSAP ScrollTrigger reveals + Lenis smooth scrolling, loaded lazily after first paint.
// One ticker drives everything (Lenis runs inside gsap.ticker), so there are no competing rAF loops.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { prefersReducedMotion } from '../components/motion';
import { setScroller } from './scroll';

/** Elements that fade up when they first scroll into view. None of them use `transform` themselves. */
const REVEAL = [
  '.section-heading', '.about-grid', '.project-group', '.sk-grid', '.sk-group-title', '.u039',
  '#education > .panel', '.edu-side', '.cert-empty', '.cert-grid', '.contact-grid', '.footer-note',
].join(',');

export const EASE = 'expo.out'; // matches the CSS --ease-out curve cubic-bezier(.16, 1, .3, 1)
const HEADER_OFFSET = 64 + 16;

/** Absolute scroll position for an element, measured at click time (independent of Lenis' cached state). */
const targetY = (el: HTMLElement) => Math.max(0, el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET);

export function initMotion(): () => void {
  gsap.registerPlugin(ScrollTrigger);
  const reduced = prefersReducedMotion();
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const cleanups: (() => void)[] = [];

  // ---- Smooth scrolling (desktop pointers only; touch keeps native momentum scrolling) ----
  if (!reduced && finePointer) {
    const lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1, autoRaf: false });
    document.documentElement.style.scrollBehavior = 'auto';
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setScroller({
      scrollTo: target => lenis.scrollTo(targetY(target), { duration: 1 }),
      lock: locked => (locked ? lenis.stop() : lenis.start()),
    });
    // In-page anchors (#about, #top…) scroll through Lenis with the sticky-header offset.
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      const id = link?.getAttribute('href')?.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!link || !target) return;
      event.preventDefault();
      history.pushState(null, '', '#' + id);
      lenis.scrollTo(targetY(target), { duration: 1 });
    };
    document.addEventListener('click', onClick);
    // Hold smooth scrolling while the intro covers the page.
    const html = document.documentElement;
    let introWatch: MutationObserver | null = null;
    if (html.classList.contains('intro-pending')) {
      lenis.stop();
      introWatch = new MutationObserver(() => {
        if (!html.classList.contains('intro-pending')) { lenis.start(); introWatch?.disconnect(); }
      });
      introWatch.observe(html, { attributes: true, attributeFilter: ['class'] });
    }
    cleanups.push(() => {
      introWatch?.disconnect();
      document.removeEventListener('click', onClick);
      gsap.ticker.remove(tick);
      setScroller(null);
      lenis.destroy();
      document.documentElement.style.scrollBehavior = '';
    });
  }

  // ---- Section reveals (once, only for content still below the fold) ----
  const ctx = gsap.context(() => {
    if (reduced) return;
    const all = gsap.utils.toArray<HTMLElement>(REVEAL);
    // Skip nested matches (a heading inside the contact grid) and anything already on screen.
    const targets = all.filter(el => !all.some(other => other !== el && other.contains(el)) && el.getBoundingClientRect().top > window.innerHeight * 0.95);
    if (!targets.length) return;
    // Opacity only (not visibility) so keyboard focus can still reach content before it is revealed.
    gsap.set(targets, { opacity: 0, y: 28 });
    ScrollTrigger.batch(targets, {
      start: 'top 90%',
      once: true,
      onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: EASE, stagger: 0.08, overwrite: true, clearProps: 'opacity,transform' }),
    });
    // Reveal immediately if keyboard focus lands inside a hidden block.
    const onFocus = (event: FocusEvent) => {
      const block = (event.target as Element).closest?.(REVEAL) as HTMLElement | null;
      if (block && Number(gsap.getProperty(block, 'opacity')) < 1) gsap.to(block, { opacity: 1, y: 0, duration: 0.3, ease: EASE, overwrite: true, clearProps: 'opacity,transform' });
    };
    document.addEventListener('focusin', onFocus);
    return () => document.removeEventListener('focusin', onFocus);
  });
  cleanups.push(() => ctx.revert());

  // ---- Pause decorative CSS loops while their section is off screen ----
  const skills = document.getElementById('focus');
  if (skills && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(([entry]) => skills.classList.toggle('is-offscreen', !entry.isIntersecting), { rootMargin: '200px 0px' });
    io.observe(skills);
    cleanups.push(() => { io.disconnect(); skills.classList.remove('is-offscreen'); });
  }

  // Late-loading fonts and images shift positions: re-measure triggers once.
  const refresh = () => ScrollTrigger.refresh();
  document.fonts?.ready.then(refresh);
  window.addEventListener('load', refresh, { once: true });
  cleanups.push(() => window.removeEventListener('load', refresh));

  return () => cleanups.splice(0).reverse().forEach(fn => fn());
}
