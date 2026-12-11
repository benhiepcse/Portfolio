// Cinematic intro, standalone entry (no React). The overlay markup is static in index.html, so the
// glowing particle paints with the first frame and this tiny module drives the sequence as soon as
// it loads — it never waits for the main bundle, React or Three.js.
//
// Sequence (~3 s): particle → orbital neural network → logo draw → typography → staggered hero entrance.
// - Capable devices: GSAP timeline + Three.js network (loaded in parallel; the timeline never waits).
// - Phones / low tier (`html.intro-lite`, decided before first paint): pure CSS keyframes that start with
//   the first frame and run on the compositor even while React renders. No GSAP, no Three.js.
import { prefersReducedMotion, qualityTier, supportsWebGL2 } from '../components/device';
import type { IntroScene } from './introScene';
import './intro.css';

export const INTRO_SEEN_KEY = 'portfolio-intro-seen';

export function startIntro(): void {
  const html = document.documentElement;
  const el = document.getElementById('intro');
  if (!el) return;
  if (!html.classList.contains('intro-pending')) { el.remove(); return; }

  const page = document.getElementById('root');
  let heroStarted = false;
  /** Swap the hidden hero for its CSS entrance — only once React has rendered (no mid-animation DOM swap). */
  const heroIn = () => {
    if (heroStarted) return;
    heroStarted = true;
    if (page) page.inert = false;
    const go = () => {
      html.classList.remove('intro-hero-wait');
      html.classList.add('intro-hero-in');
      window.setTimeout(() => html.classList.remove('intro-hero-in'), 1300);
    };
    if (!page?.hasAttribute('data-prerendered')) { go(); return; }
    // Wait for React's first commit (it removes the marker), but never longer than 3 s.
    const failsafe = window.setTimeout(() => { watch.disconnect(); go(); }, 3000);
    const watch = new MutationObserver(() => {
      if (!page.hasAttribute('data-prerendered')) { watch.disconnect(); window.clearTimeout(failsafe); go(); }
    });
    watch.observe(page, { attributes: true, attributeFilter: ['data-prerendered'] });
  };
  const finish = () => {
    try { sessionStorage.setItem(INTRO_SEEN_KEY, '1'); } catch { /* still works without storage */ }
    heroIn();
    html.classList.remove('intro-pending');
    el.remove();
  };
  if (prefersReducedMotion()) { html.classList.remove('intro-hero-wait'); finish(); return; }

  // Localise the tagline from the saved language (the overlay HTML is English by default).
  if (html.lang === 'vi') el.querySelectorAll<HTMLElement>('[data-vi]').forEach(node => { node.textContent = node.dataset.vi ?? node.textContent; });

  // The page behind stays inert while it is covered; focus moves to the overlay (a dialog).
  // There is no Skip button: Escape / Enter / Space or a click / tap anywhere ends the intro early.
  if (page) page.inert = true;
  el.focus({ preventScroll: true });
  const isSkipKey = (event: KeyboardEvent) => event.key === 'Escape' || event.key === 'Enter' || event.key === ' ';

  const tier = qualityTier();
  // Lite (CSS) version: phones / low tier, or any device without WebGL2.
  if (html.classList.contains('intro-lite') || tier === 'low' || !supportsWebGL2()) {
    html.classList.add('intro-lite');
    runLite();
    return;
  }

  /** CSS-driven sequence: JS only listens for the overlay's own exit animation and handles skipping. */
  function runLite() {
    const onStart = (event: AnimationEvent) => { if (event.target === el && event.animationName === 'intro-out') heroIn(); };
    const onEnd = (event: AnimationEvent) => {
      if (event.target !== el || event.animationName !== 'intro-out') return;
      cleanup();
      finish();
    };
    const skipNow = () => html.classList.add('intro-skipping');
    const onKey = (event: KeyboardEvent) => { if (isSkipKey(event)) { event.preventDefault(); skipNow(); } };
    const cleanup = () => {
      el!.removeEventListener('animationstart', onStart);
      el!.removeEventListener('animationend', onEnd);
      document.removeEventListener('keydown', onKey);
      html.classList.remove('intro-skipping');
    };
    el!.addEventListener('animationstart', onStart);
    el!.addEventListener('animationend', onEnd);
    el!.addEventListener('pointerdown', skipNow);
    document.addEventListener('keydown', onKey);
  }

  // Uniforms live in plain objects that GSAP tweens from the very first frame. When the Three.js
  // scene arrives (in parallel), the render loop copies these values into it, so the timeline
  // never waits for the 3D layer.
  const u = { expand: 0, lines: 0, fade: 1, camZ: 7.2 };
  let scene: IntroScene | null = null;
  let disposed = false;
  let onSceneReady: (() => void) | null = null;
  const glHost = el.querySelector<HTMLElement>('.intro-gl');
  if (glHost) {
    import('./introScene').then(async ({ createIntroScene }) => {
      if (disposed) return;
      const s = createIntroScene(glHost, {
        nodes: tier === 'high' ? 360 : 260,
        pixelRatio: Math.min(window.devicePixelRatio || 1, tier === 'high' ? 1.5 : 1),
      });
      await s.ready;
      if (disposed) { s.dispose(); return; }
      scene = s;
      glHost.classList.add('is-ready'); // CSS fade-in, no pop when the scene joins mid-sequence
      onSceneReady?.();
    }).catch(() => { /* no 3D: the CSS particle and type still play */ });
  }

  import('gsap').then(({ gsap }) => {
    if (disposed) return;
    const q = gsap.utils.selector(el);
    const tick = (_t: number, deltaMs: number) => {
      if (!scene) return;
      scene.uniforms.uExpand.value = u.expand;
      scene.uniforms.uLines.value = u.lines;
      scene.uniforms.uFade.value = u.fade;
      scene.camera.position.z = u.camZ;
      scene.render(Math.min(deltaMs, 50) / 1000);
    };
    gsap.ticker.add(tick);
    const onResize = () => scene?.resize();
    window.addEventListener('resize', onResize);

    // ~3 s: particle 0.35 · network 1.0 · logo + type 1.0 · exit 0.7 · hero 0.7.
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, onComplete: complete });
    tl.fromTo(q('.intro-core'), { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35 })
      .addLabel('expand', 0.25)
      // Hold on the glowing particle until the 3D network is compiled (≤ 0.9 s) so its expansion is seen.
      .add(() => {
        if (scene) return;
        tl.pause();
        const resume = () => { onSceneReady = null; window.clearTimeout(cap); if (!disposed) tl.resume(); };
        const cap = window.setTimeout(resume, 900);
        onSceneReady = resume;
      }, 'expand')
      .to(u, { expand: 1, duration: 1.0, ease: 'expo.inOut' }, 'expand')
      .to(q('.intro-core'), { scale: 2.6, opacity: 0, duration: 0.6, ease: 'power2.out' }, 'expand+=0.1')
      .to(u, { lines: 1, duration: 0.6, ease: 'power2.out' }, 'expand+=0.3')
      .to(u, { camZ: 5.2, duration: 1.6, ease: 'power2.inOut' }, 'expand')
      .addLabel('logo', 'expand+=0.6')
      .fromTo(q('.intro-logo path'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.inOut' }, 'logo')
      .to(q('.intro-logo path'), { fillOpacity: 1, duration: 0.3, ease: 'power1.out' }, 'logo+=0.4')
      .fromTo(q('.intro-char'), { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, stagger: 0.02 }, 'logo+=0.25')
      .fromTo(q('.intro-tag'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 }, 'logo+=0.5')
      .addLabel('exit', '+=0.2')
      .to(u, { camZ: 0.8, duration: 0.75, ease: 'expo.in' }, 'exit')
      .to(u, { fade: 0, duration: 0.5, ease: 'power2.in' }, 'exit+=0.15')
      .to(q('.intro-center'), { opacity: 0, scale: 1.06, duration: 0.35, ease: 'power2.in' }, 'exit')
      .to(el, { opacity: 0, duration: 0.4, ease: 'power2.out' }, 'exit+=0.4')
      .addLabel('hero', 'exit+=0.3')
      .add(heroIn, 'hero');

    const skipToEnd = () => {
      if (tl.time() < tl.labels.exit) tl.seek('exit');
      tl.timeScale(1.6);
    };
    const onKey = (event: KeyboardEvent) => { if (isSkipKey(event)) { event.preventDefault(); skipToEnd(); } };
    document.addEventListener('keydown', onKey);
    el.addEventListener('pointerdown', skipToEnd);

    function complete() {
      disposed = true;
      gsap.ticker.remove(tick);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('keydown', onKey);
      scene?.dispose();
      scene = null;
      finish();
    }
  }).catch(finish);
}

startIntro();
