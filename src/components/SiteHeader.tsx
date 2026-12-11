import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Menu, X } from 'lucide-react';
import { lockScroll, scrollToElement } from '../motion/scroll';

/** `href` overrides the default '#id' link, e.g. '#/certificates' for a separate page. */
export type NavItem = { id: string; label: string; href?: string };

/** Sticky header: mark left, section navigation centre; theme and language live in the floating utility menu. Below 1080px the navigation becomes a full-screen menu. */
export function SiteHeader({ brand, items, label, openLabel, closeLabel, page = 'home' }: {
  brand: ReactNode; items: NavItem[]; label: string; openLabel: string; closeLabel: string; page?: string;
}) {
  const [active, setActive] = useState('top');
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Scroll spy for aria-current.
  useEffect(() => {
    if (page !== 'home') { setActive(page); return; }
    const ids = ['top', ...items.filter(item => !item.href).map(item => item.id)];
    // At most one measurement per frame, however many scroll events arrive (Lenis fires one per frame).
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      const current = ids.filter(id => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line).pop();
      setActive(current ?? 'top');
    };
    const update = () => { if (!frame) frame = requestAnimationFrame(measure); };
    window.addEventListener('scroll', update, { passive: true });
    measure();
    return () => { window.removeEventListener('scroll', update); cancelAnimationFrame(frame); };
  }, [items, page]);

  // Full-screen menu: focus first link, trap Tab, close on Escape, lock page scroll, return focus.
  useEffect(() => {
    if (!open) return;
    const root = panel.current;
    const focusables = () => Array.from(root?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);
    focusables()[1]?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); setOpen(false); return; }
      if (event.key !== 'Tab') return;
      const list = focusables();
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lockScroll(true);
    const restore = trigger.current;
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      lockScroll(false);
      restore?.focus({ preventScroll: true });
    };
  }, [open]);

  // Close the menu if the viewport grows into the desktop layout.
  useEffect(() => {
    if (!open || typeof window.matchMedia !== 'function') return;
    const query = window.matchMedia('(min-width: 1080px)');
    const onChange = () => { if (query.matches) setOpen(false); };
    query.addEventListener?.('change', onChange);
    return () => query.removeEventListener?.('change', onChange);
  }, [open]);

  // Menu links: close the menu first (which restores page scrolling), then jump to the section.
  const goFromMenu = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setOpen(false);
    window.setTimeout(() => {
      const target = document.getElementById(id);
      if (!target) { window.location.hash = id; return; }
      history.pushState(null, '', '#' + id);
      scrollToElement(target);
    }, 0);
  };

  const links = (inMenu?: boolean) => items.map(item => (
    <li key={item.id}>
      <a
        href={item.href ?? '#' + item.id}
        aria-current={active === item.id ? 'true' : undefined}
        onClick={inMenu ? event => (item.href ? setOpen(false) : goFromMenu(event, item.id)) : undefined}
      >{item.label}</a>
    </li>
  ));

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <div className="site-brand">{brand}</div>
        <nav className="site-nav" aria-label={label}><ul>{links()}</ul></nav>
        <div className="site-controls">
          <button ref={trigger} type="button" className="menu-button" aria-expanded={open} aria-controls="site-menu" aria-label={openLabel} onClick={() => setOpen(true)}>
            <Menu aria-hidden="true" />
          </button>
        </div>
      </div>
      {open && createPortal(
        <div ref={panel} id="site-menu" className="site-menu" role="dialog" aria-modal="true" aria-label={label}>
          <div className="site-menu-top">
            {brand}
            <button type="button" className="menu-button" aria-label={closeLabel} onClick={() => setOpen(false)}><X aria-hidden="true" /></button>
          </div>
          <nav aria-label={label}><ul>{links(true)}</ul></nav>
        </div>,
        document.body,
      )}
    </header>
  );
}
