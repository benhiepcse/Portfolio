import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';

// The real overlay markup from index.html.
const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
const overlay = html.match(/<div id="intro"[\s\S]*?(?=\s*<div id="root">)/)![0];

async function boot(pending: boolean) {
  document.body.innerHTML = overlay + '<div id="root"><main id="main-content"><h1>Page</h1></main></div>';
  document.documentElement.classList.toggle('intro-pending', pending);
  document.documentElement.classList.toggle('intro-hero-wait', pending);
  vi.resetModules();
  await import('../intro/boot');
}

afterEach(() => {
  document.documentElement.classList.remove('intro-pending', 'intro-lite', 'intro-hero-in', 'intro-hero-wait', 'intro-skipping');
  document.documentElement.lang = 'en';
  document.body.innerHTML = '';
});

describe('Cinematic intro (standalone entry)', () => {
  it('locks the page behind it, focuses the overlay, and ends early on a tap (CSS / lite path)', async () => {
    // jsdom has no WebGL, so the CSS-driven lite intro runs; CSS animations do not run in jsdom,
    // so the overlay's own exit animation events are dispatched by hand.
    await boot(true);
    const html = document.documentElement;
    const root = document.getElementById('root')!;
    const intro = document.getElementById('intro')!;
    expect(html).toHaveClass('intro-lite');
    expect(root.inert).toBe(true);
    expect(document.querySelector('.intro-skip')).toBeNull();
    expect(intro).toHaveFocus();
    await userEvent.click(intro);
    expect(html).toHaveClass('intro-skipping');
    const fire = (type: string) => {
      const event = new Event(type);
      Object.defineProperty(event, 'animationName', { value: 'intro-out' });
      intro.dispatchEvent(event);
    };
    fire('animationstart');
    expect(root.inert).toBe(false);
    expect(html).toHaveClass('intro-hero-in');
    fire('animationend');
    await waitFor(() => expect(html).not.toHaveClass('intro-pending'));
    expect(document.getElementById('intro')).toBeNull();
    expect(html).not.toHaveClass('intro-hero-wait');
  });

  it('removes the overlay at once when no intro is pending', async () => {
    await boot(false);
    expect(document.getElementById('intro')).toBeNull();
  });

  it('shows Vietnamese labels for Vietnamese visitors', async () => {
    document.documentElement.lang = 'vi';
    await boot(true);
    expect(document.querySelector('.intro-tag')).toHaveTextContent('Kỹ sư AI');
  });
});
