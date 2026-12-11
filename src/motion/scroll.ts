// Tiny scroll API shared by components. The motion system registers Lenis here when it is active;
// otherwise native scrolling (with CSS scroll-padding for the sticky header) is used.
import { prefersReducedMotion } from '../components/motion';

export type Scroller = { scrollTo: (target: HTMLElement) => void; lock: (locked: boolean) => void };
let scroller: Scroller | null = null;

export function setScroller(next: Scroller | null) { scroller = next; }

export function scrollToElement(target: HTMLElement) {
  if (scroller) scroller.scrollTo(target);
  else target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
}

/** Stop smooth scrolling while a full-screen layer (mobile menu) is open. */
export function lockScroll(locked: boolean) { scroller?.lock(locked); }
