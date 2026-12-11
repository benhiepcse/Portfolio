# Intro animation: gỡ bỏ và khôi phục

Tài liệu này chứa **toàn bộ code** của intro (mở đầu 3D) và hướng dẫn từng bước để **gỡ bỏ** hoặc **khôi phục** nó.
Dành cho người hoặc agent (Codex, Claude Code) sửa repo này. Code ở mục 5 được sao chép nguyên văn từ bản đang chạy, nên khi khôi phục chỉ cần dán lại, không cần viết lại.

> **Codex / agent:**
> - Khi chủ repo nói *"bỏ intro"*, làm theo **mục 3**.
> - Khi chủ repo nói *"khôi phục intro"*, làm theo **mục 4**.
> - Sau đó chạy kiểm tra ở **mục 6**.
> - Không commit, push hay deploy trừ khi được yêu cầu.

## 1. Intro là gì

- **Chuỗi hình ảnh (~3 s):** hạt sáng → mạng neural nở ra → logo LH tự vẽ → tên *Lê Võ Nghĩa Hiệp* và dòng chữ chuyên ngành → hero trượt vào.
- **Khi nào chạy:** một lần mỗi phiên trình duyệt (`sessionStorage` key `portfolio-intro-seen`). Không chạy khi người dùng bật *reduced motion* hoặc khi mở link có `#section`.
- **Hai phiên bản:**
  - **Desktop / máy mạnh:** GSAP timeline cộng cảnh Three.js (`introScene.ts`, tải song song).
  - **Điện thoại / máy yếu / không có WebGL2:** class `html.intro-lite`, toàn bộ bằng CSS keyframes, không tải GSAP hay Three.js.
- **Cách chạy:** intro là một **entry riêng** (`src/intro/boot.ts`, không dùng React), chạy trước bundle chính. Khung intro (`#intro`) nằm tĩnh trong `index.html`.
- **Thao tác bỏ qua:** không có nút Skip. Người xem bấm phím Esc, Enter hoặc Space, hoặc chạm/nhấn vào bất kỳ đâu trên màn hình. Khi intro bắt đầu, focus được đặt vào chính lớp phủ (`#intro`, `tabindex="-1"`).

## 2. Các file liên quan

| File | Vai trò | Khi gỡ |
|---|---|---|
| `src/intro/boot.ts` | Điều khiển intro (entry riêng) | **Xóa** |
| `src/intro/introScene.ts` | Cảnh Three.js | **Xóa** |
| `src/intro/intro.css` | Style intro, bản lite, hiệu ứng hero | **Xóa** |
| `src/__tests__/intro.test.ts` | Test intro | **Xóa** |
| `index.html` | Script chọn intro trong `<head>` + khung `#intro` | **Sửa** (bỏ 2 đoạn) |
| `vite.config.ts` | Plugin dev + entry `intro` + `manifest` | **Sửa** (thay cả file) |
| `scripts/build.mjs` | Chèn script intro vào `dist/index.html` | **Sửa** (bỏ 1 đoạn) |
| `src/main.tsx` | Render React bằng `startTransition` khi đang chạy intro | **Sửa** |
| `package.json` | `three`, `@types/three` | **Gỡ gói** |
| `src/components/device.ts` (`whenIntroDone`), `src/components/motion.ts`, `src/App.tsx`, `src/components/GridBeamBackground.tsx`, `src/motion/motionSystem.ts` | Chờ intro xong mới khởi động hiệu ứng | **Giữ nguyên**: khi không có class `intro-pending` chúng chạy ngay, không cần sửa |

`gsap` vẫn được trang chính dùng (cuộn, hiệu ứng xuất hiện), nên **không gỡ** `gsap`.

## 3. Gỡ intro

1. Xóa các file:
   ```powershell
   Remove-Item -Recurse -Force src/intro, src/__tests__/intro.test.ts
   ```
2. **`index.html`**, trong `<script>` của `<head>`: xóa nguyên đoạn dưới đây. Giữ đoạn theme/ngôn ngữ phía trên nó.
````html
      // Cinematic intro: once per session, never with reduced motion or when opening a #section link.
      try {
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!sessionStorage.getItem('portfolio-intro-seen') && !reduce && !location.hash) {
          var h = document.documentElement, nav = navigator;
          // intro-hero-wait keeps the hero hidden until its entrance. intro-lite (same rule as qualityTier()
          // 'low' in src/components/device.ts) selects the CSS-only intro that starts with the first frame.
          h.classList.add('intro-pending', 'intro-hero-wait');
          var coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
          if ((coarse && window.innerWidth < 900) || (nav.hardwareConcurrency || 4) <= 4 || (nav.deviceMemory || 8) <= 4) h.classList.add('intro-lite');
        }
      } catch (e) {}
````

3. **`index.html`**, trong `<body>`: xóa nguyên khung intro (ngay trước `<div id="root"></div>`):
````html
    <!-- Cinematic intro overlay (static so it paints with the first frame; driven by src/intro/boot.ts). -->
    <div id="intro" class="intro-root" role="dialog" aria-modal="true" aria-label="Lê Võ Nghĩa Hiệp" tabindex="-1">
      <div class="intro-gl" aria-hidden="true"></div>
      <span class="intro-orbits" aria-hidden="true"><i class="intro-orbit"></i><i class="intro-orbit"></i><i class="intro-orbit"></i></span>
      <span class="intro-core" aria-hidden="true"></span>
      <div class="intro-center" aria-hidden="true">
        <svg class="intro-logo" viewBox="-2 -2 40 44"><path d="M0 0H6V34H20V40H0Z M14 0H20V28H14Z M30 0H36V40H30Z M20 14H30V20H20Z" pathLength="1"/></svg>
        <p class="intro-name"><span class="intro-char-wrap"><span class="intro-char" style="--i:0">L</span></span><span class="intro-char-wrap"><span class="intro-char" style="--i:1">ê</span></span><span class="intro-char-wrap"><span class="intro-char" style="--i:2">&nbsp;</span></span><span class="intro-char-wrap"><span class="intro-char" style="--i:3">V</span></span><span class="intro-char-wrap"><span class="intro-char" style="--i:4">õ</span></span><span class="intro-char-wrap"><span class="intro-char" style="--i:5">&nbsp;</span></span><span class="intro-char-wrap"><span class="intro-char" style="--i:6">N</span></span><span class="intro-char-wrap"><span class="intro-char" style="--i:7">g</span></span><span class="intro-char-wrap"><span class="intro-char" style="--i:8">h</span></span><span class="intro-char-wrap"><span class="intro-char" style="--i:9">ĩ</span></span><span class="intro-char-wrap"><span class="intro-char" style="--i:10">a</span></span><span class="intro-char-wrap"><span class="intro-char" style="--i:11">&nbsp;</span></span><span class="intro-char-wrap"><span class="intro-char" style="--i:12">H</span></span><span class="intro-char-wrap"><span class="intro-char" style="--i:13">i</span></span><span class="intro-char-wrap"><span class="intro-char" style="--i:14">ệ</span></span><span class="intro-char-wrap"><span class="intro-char" style="--i:15">p</span></span></p>
        <p class="intro-tag" data-vi="Kỹ sư AI · Thị giác máy tính · Nhận thức robot">AI Engineering · Computer Vision · Robot Perception</p>
      </div>
    </div>
````

4. **`vite.config.ts`**: thay toàn bộ file bằng:
````ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    // Never inline fonts as base64 into the render-blocking CSS; small images may still be inlined.
    assetsInlineLimit: (file: string) => (/\.(woff2?|ttf|otf)$/.test(file) ? false : undefined),
  },
});
````

5. **`scripts/build.mjs`**: xóa nguyên đoạn:
````js
// Inject the intro entry ahead of the main bundle (and preload what it imports), using the manifest.
const manifest = JSON.parse(await readFile(resolve(root, 'dist/.vite/manifest.json'), 'utf8'));
const intro = manifest['src/intro/boot.ts'];
if (!intro) throw new Error('manifest: src/intro/boot.ts entry missing');
const prefix = base ?? './';
const preloads = (intro.imports ?? []).map(key => `<link rel="modulepreload" crossorigin href="${prefix}${manifest[key].file}">`).join('');
const introCss = (intro.css ?? []).map(file => `<link rel="stylesheet" crossorigin href="${prefix}${file}">`).join('');
page = page.replace('<script type="module" crossorigin', `${introCss}${preloads}<script type="module" crossorigin src="${prefix}${intro.file}"></script>\n    <script type="module" crossorigin`);
````

6. **`src/main.tsx`**: đổi `import { StrictMode, startTransition } from 'react';` thành `import { StrictMode } from 'react';`, rồi thay đoạn
````tsx
if (document.documentElement.classList.contains('intro-pending')) {
  // The page is hidden behind the intro: render in a transition so React yields to the intro's frames
  // instead of blocking the main thread in one long task.
  startTransition(() => root.render(app));
} else {
  flushSync(() => root.render(app));
}
````

   bằng một dòng:
````tsx
flushSync(() => root.render(app));
````

7. Gỡ gói Three.js:
   ```powershell
   npm uninstall three @types/three
   ```
8. Chạy kiểm tra ở **mục 6**. Mở trang sẽ thấy hero ngay, không có lớp phủ.

## 4. Khôi phục intro

1. Cài lại gói:
   ```powershell
   npm install three@^0.187.0
   npm install -D @types/three@^0.187.0
   ```
2. Tạo lại 4 file ở **mục 5** đúng đường dẫn, dán nguyên văn: `src/intro/boot.ts`, `src/intro/introScene.ts`, `src/intro/intro.css`, `src/__tests__/intro.test.ts`.
3. **`index.html`**, trong `<head>`: dán đoạn ở **mục 3, bước 2** vào trong `<script>`, ngay sau khối `try { … } catch (e) {}` đặt theme/ngôn ngữ (vẫn trong cùng thẻ `<script>`, trước `</script>`).
4. **`index.html`**, trong `<body>`: dán khung ở **mục 3, bước 3** làm phần tử đầu tiên của `<body>`, ngay trước `<div id="root"></div>`.
5. **`vite.config.ts`**: thay toàn bộ file bằng bản có intro:
````ts
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';

/**
 * The intro (src/intro/boot.ts) is its own entry so it starts before the main React bundle has
 * downloaded and parsed. In dev it is injected here; for production scripts/build.mjs injects the
 * built file (from the manifest) ahead of the main script.
 */
function introEntry(): Plugin {
  return {
    name: 'intro-entry',
    apply: 'serve',
    transformIndexHtml: html => html.replace('<div id="root"></div>', '<div id="root"></div>\n    <script type="module" src="/src/intro/boot.ts"></script>'),
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), introEntry()],
  build: {
    manifest: true,
    rollupOptions: {
      input: { index: resolve(import.meta.dirname, 'index.html'), intro: resolve(import.meta.dirname, 'src/intro/boot.ts') },
    },
    // Never inline fonts as base64 into the render-blocking CSS; small images may still be inlined.
    assetsInlineLimit: (file: string) => (/\.(woff2?|ttf|otf)$/.test(file) ? false : undefined),
  },
});
````

6. **`scripts/build.mjs`**: dán đoạn ở **mục 3, bước 5** ngay **sau** dòng `let page = template.replace('<div id="root"></div>', …);` và **trước** dòng `// Inline the entry stylesheets`.
7. **`src/main.tsx`**: thay toàn bộ file bằng:
````tsx
import { StrictMode, startTransition } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import './fonts.css';
import './index.css';
import App from './App';

const container = document.getElementById('root')!;
// The build prerenders the page into #root so text and the portrait paint before JavaScript runs.
// React then renders the real, interactive page in place (same markup for English visitors).
if (container.hasAttribute('data-prerendered')) document.documentElement.classList.add('prerendered');

const root = createRoot(container);
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);
if (document.documentElement.classList.contains('intro-pending')) {
  // The page is hidden behind the intro: render in a transition so React yields to the intro's frames
  // instead of blocking the main thread in one long task.
  startTransition(() => root.render(app));
} else {
  flushSync(() => root.render(app));
}
````

8. Chạy kiểm tra ở **mục 6**. Để xem lại intro trong trình duyệt, mở trang trong cửa sổ ẩn danh hoặc xóa `sessionStorage` key `portfolio-intro-seen`.

## 5. Code đầy đủ

### `src/intro/boot.ts`

````ts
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
````

### `src/intro/introScene.ts`

````ts
// Intro WebGL scene (Three.js): one glowing particle that expands into an orbital neural network.
// Every node animates on the GPU from a few uniforms, so GSAP only tweens numbers; nothing is
// recomputed on the CPU per frame. Loaded on demand and fully disposed when the intro ends.
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Group, LineSegments, PerspectiveCamera, Points, Scene,
  ShaderMaterial, WebGLRenderer,
} from 'three';

export type IntroUniforms = {
  uExpand: { value: number }; // 0 → particle at the centre, 1 → full network
  uLines: { value: number }; // connection opacity
  uFade: { value: number }; // global fade for the exit
  uTime: { value: number };
  uPixel: { value: number };
};

export type IntroScene = {
  uniforms: IntroUniforms;
  camera: PerspectiveCamera;
  group: Group;
  /** Resolves once both programs are linked (non-blocking with KHR_parallel_shader_compile). */
  ready: Promise<void>;
  render: (dt: number) => void;
  resize: () => void;
  dispose: () => void;
};

const NODE_VERT = /* glsl */ `
  attribute vec3 aTarget;
  attribute float aSeed;
  uniform float uExpand;
  uniform float uTime;
  uniform float uPixel;
  uniform float uFade;
  varying float vHue;
  varying float vAlpha;
  void main() {
    // Each node leaves the core with its own delay, then breathes slightly.
    float t = smoothstep(aSeed * 0.45, aSeed * 0.45 + 0.55, uExpand);
    vec3 p = aTarget * t;
    p += 0.035 * vec3(sin(uTime * 1.3 + aSeed * 40.0), cos(uTime * 1.1 + aSeed * 31.0), sin(uTime * 0.9 + aSeed * 17.0)) * t;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float size = mix(2.2, 1.0, aSeed) * (0.6 + 0.4 * t);
    gl_PointSize = size * uPixel * 30.0 / -mv.z;
    vHue = aSeed;
    vAlpha = (0.35 + 0.65 * t) * uFade;
  }
`;
const NODE_FRAG = /* glsl */ `
  varying float vHue;
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    float core = smoothstep(0.5, 0.0, d);
    float glow = core * core;
    vec3 violet = vec3(0.55, 0.42, 1.0);
    vec3 cyan = vec3(0.32, 0.66, 1.0);
    vec3 pink = vec3(1.0, 0.55, 0.95);
    vec3 col = mix(mix(violet, cyan, smoothstep(0.0, 0.6, vHue)), pink, smoothstep(0.75, 1.0, vHue));
    gl_FragColor = vec4(col * (0.8 + glow), min(1.0, glow * 1.4) * vAlpha);
  }
`;
const LINE_VERT = /* glsl */ `
  attribute vec3 aTarget;
  attribute float aSeed;
  uniform float uExpand;
  varying float vSeed;
  void main() {
    float t = smoothstep(aSeed * 0.45, aSeed * 0.45 + 0.55, uExpand);
    vSeed = aSeed;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(aTarget * t, 1.0);
  }
`;
const LINE_FRAG = /* glsl */ `
  uniform float uLines;
  uniform float uFade;
  varying float vSeed;
  void main() {
    vec3 col = mix(vec3(0.45, 0.4, 1.0), vec3(0.3, 0.7, 1.0), vSeed);
    gl_FragColor = vec4(col, 0.34 * uLines * uFade);
  }
`;

/** Deterministic pseudo-random so the network looks the same on every visit. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

function buildNetwork(count: number) {
  const rand = rng(7);
  const targets = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  // Three tilted orbital rings plus an inner shell.
  const rings = [
    { r: 2.35, tiltX: 1.15, tiltZ: 0.25, share: 0.3 },
    { r: 1.75, tiltX: -0.55, tiltZ: 0.9, share: 0.25 },
    { r: 2.9, tiltX: 0.35, tiltZ: -0.6, share: 0.2 },
  ];
  const ringOf = new Int16Array(count);
  let i = 0;
  rings.forEach((ring, k) => {
    const n = Math.floor(count * ring.share);
    for (let j = 0; j < n; j++, i++) {
      const a = (j / n) * Math.PI * 2 + rand() * 0.08;
      const jitter = 1 + (rand() - 0.5) * 0.08;
      let x = Math.cos(a) * ring.r * jitter, y = (rand() - 0.5) * 0.12, z = Math.sin(a) * ring.r * jitter;
      // tilt around X then Z
      const cx = Math.cos(ring.tiltX), sx = Math.sin(ring.tiltX);
      [y, z] = [y * cx - z * sx, y * sx + z * cx];
      const cz = Math.cos(ring.tiltZ), sz = Math.sin(ring.tiltZ);
      [x, y] = [x * cz - y * sz, x * sz + y * cz];
      targets.set([x, y, z], i * 3);
      seeds[i] = rand();
      ringOf[i] = k;
    }
  });
  for (; i < count; i++) {
    const u = rand() * 2 - 1, th = rand() * Math.PI * 2, r = 0.9 + rand() * 0.45;
    const s = Math.sqrt(1 - u * u);
    targets.set([Math.cos(th) * s * r, u * r, Math.sin(th) * s * r], i * 3);
    seeds[i] = rand();
    ringOf[i] = -1;
  }
  // Connections: each node links to its two nearest neighbours (computed once, O(n²) with n ≤ 360).
  const pairs: number[] = [];
  const dist = (a: number, b: number) => {
    const dx = targets[a * 3] - targets[b * 3], dy = targets[a * 3 + 1] - targets[b * 3 + 1], dz = targets[a * 3 + 2] - targets[b * 3 + 2];
    return dx * dx + dy * dy + dz * dz;
  };
  for (let a = 0; a < count; a++) {
    let b1 = -1, b2 = -1, d1 = Infinity, d2 = Infinity;
    for (let b = 0; b < count; b++) {
      if (a === b) continue;
      const d = dist(a, b);
      if (d < d1) { d2 = d1; b2 = b1; d1 = d; b1 = b; } else if (d < d2) { d2 = d; b2 = b; }
    }
    if (b1 > a) pairs.push(a, b1);
    if (b2 > a && d2 < 0.9) pairs.push(a, b2);
    // occasional long "synapse" from the inner shell to a ring
    if (ringOf[a] === -1 && a % 9 === 0) pairs.push(a, Math.floor(seeds[a] * (count * 0.75)));
  }
  const lineTargets = new Float32Array(pairs.length * 3);
  const lineSeeds = new Float32Array(pairs.length);
  pairs.forEach((n, k) => { lineTargets.set(targets.subarray(n * 3, n * 3 + 3), k * 3); lineSeeds[k] = Math.max(seeds[n], seeds[pairs[k ^ 1]]); });
  return { targets, seeds, lineTargets, lineSeeds };
}

export function createIntroScene(container: HTMLElement, opts: { nodes: number; pixelRatio: number }): IntroScene {
  const renderer = new WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(opts.pixelRatio);
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  container.appendChild(renderer.domElement);

  const scene = new Scene();
  const camera = new PerspectiveCamera(50, 1, 0.1, 50);
  camera.position.set(0, 0, 7.2);
  const group = new Group();
  group.rotation.set(0.35, 0, -0.12);
  scene.add(group);

  const uniforms: IntroUniforms = { uExpand: { value: 0 }, uLines: { value: 0 }, uFade: { value: 1 }, uTime: { value: 0 }, uPixel: { value: opts.pixelRatio } };
  const net = buildNetwork(opts.nodes);

  // Positions stay at the origin; the vertex shaders read aTarget. A bounding sphere avoids culling.
  const nodeGeo = new BufferGeometry();
  nodeGeo.setAttribute('position', new BufferAttribute(new Float32Array(opts.nodes * 3), 3));
  nodeGeo.setAttribute('aTarget', new BufferAttribute(net.targets, 3));
  nodeGeo.setAttribute('aSeed', new BufferAttribute(net.seeds, 1));
  nodeGeo.computeBoundingSphere();
  nodeGeo.boundingSphere!.radius = 4;
  const nodeMat = new ShaderMaterial({ uniforms, vertexShader: NODE_VERT, fragmentShader: NODE_FRAG, transparent: true, depthWrite: false, blending: AdditiveBlending });
  const points = new Points(nodeGeo, nodeMat);

  const lineGeo = new BufferGeometry();
  lineGeo.setAttribute('position', new BufferAttribute(new Float32Array(net.lineTargets.length), 3));
  lineGeo.setAttribute('aTarget', new BufferAttribute(net.lineTargets, 3));
  lineGeo.setAttribute('aSeed', new BufferAttribute(net.lineSeeds, 1));
  lineGeo.computeBoundingSphere();
  lineGeo.boundingSphere!.radius = 4;
  const lineMat = new ShaderMaterial({ uniforms, vertexShader: LINE_VERT, fragmentShader: LINE_FRAG, transparent: true, depthWrite: false, blending: AdditiveBlending });
  const lines = new LineSegments(lineGeo, lineMat);

  group.add(lines, points);

  const resize = () => {
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep the network the same visual size on portrait screens.
    camera.fov = w < h ? 62 : 50;
    camera.updateProjectionMatrix();
  };
  resize();
  // compileAsync uses KHR_parallel_shader_compile where available: the driver links in the background
  // while the CSS particle is on screen, instead of stalling the first animated frame.
  const ready = renderer.compileAsync(scene, camera).then(() => undefined, () => undefined);

  return {
    uniforms, camera, group, resize, ready,
    render: dt => {
      uniforms.uTime.value += dt;
      group.rotation.y += dt * (0.25 + 0.5 * uniforms.uExpand.value);
      renderer.render(scene, camera);
    },
    dispose: () => {
      nodeGeo.dispose(); lineGeo.dispose(); nodeMat.dispose(); lineMat.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}
````

### `src/intro/intro.css`

````css
/* Intro overlay. Hidden unless <html> has .intro-pending (set before first paint by index.html). */
.intro-root { display: none; }
.intro-pending .intro-root {
  position: fixed; inset: 0; z-index: 200; display: grid; place-items: center; overflow: hidden;
  background: radial-gradient(60% 50% at 50% 50%, #0b0820 0%, #000 70%);
  color: #f4f1ff;
  /* Failsafe: if JavaScript never runs, the overlay removes itself after 8 s. */
  animation: intro-failsafe 0.4s 8s forwards;
}
html[data-theme="light"].intro-pending .intro-root { background: radial-gradient(60% 50% at 50% 50%, #ece8ff 0%, #fafafa 70%); color: #17132e; }
.intro-pending body { overflow: hidden; }
@keyframes intro-failsafe { to { opacity: 0; visibility: hidden; } }

.intro-gl { position: absolute; inset: 0; opacity: 0; transition: opacity .5s cubic-bezier(.16, 1, .3, 1); }
.intro-gl.is-ready { opacity: 1; }
.intro-gl canvas { display: block; width: 100%; height: 100%; }

/* Lite version (no WebGL / low tier): three tilted orbit rings, transform-only animation. */
.intro-orbits { display: none; position: absolute; left: 50%; top: 50%; width: 0; height: 0; }
.is-lite .intro-orbits { display: block; }
.intro-orbit { position: absolute; left: 50%; top: 50%; border-radius: 50%; opacity: 0; border: 1px solid rgba(139, 108, 255, .55); box-shadow: 0 0 18px rgba(139, 108, 255, .35), inset 0 0 18px rgba(82, 168, 255, .2); }
.intro-orbit:nth-child(1) { width: min(76vw, 460px); height: min(28vw, 170px); margin: max(-14vw, -85px) 0 0 max(-38vw, -230px); transform-origin: center; animation: intro-spin-a 9s linear infinite; }
.intro-orbit:nth-child(2) { width: min(62vw, 380px); height: min(62vw, 380px); margin: max(-31vw, -190px) 0 0 max(-31vw, -190px); border-color: rgba(82, 168, 255, .45); border-style: dashed; animation: intro-spin-b 14s linear infinite; }
.intro-orbit:nth-child(3) { width: min(88vw, 540px); height: min(36vw, 220px); margin: max(-18vw, -110px) 0 0 max(-44vw, -270px); border-color: rgba(244, 114, 182, .4); animation: intro-spin-c 11s linear infinite; }
@keyframes intro-spin-a { from { rotate: 24deg; } to { rotate: 384deg; } }
@keyframes intro-spin-b { to { rotate: -360deg; } }
@keyframes intro-spin-c { from { rotate: -32deg; } to { rotate: 328deg; } }

/* The first frame: a single glowing particle (pure CSS, visible before any JS loads). */
.intro-core {
  position: absolute; left: 50%; top: 50%; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%;
  background: #fff; box-shadow: 0 0 18px 6px rgba(139, 108, 255, .9), 0 0 60px 20px rgba(82, 168, 255, .45);
  animation: intro-pulse 1.4s ease-in-out infinite alternate;
}
@keyframes intro-pulse { to { transform: scale(1.25); } }

.intro-center { position: relative; z-index: 1; display: grid; justify-items: center; gap: 14px; text-align: center; pointer-events: none; }
.intro-logo { width: 64px; height: 72px; overflow: visible; filter: drop-shadow(0 0 12px rgba(139, 108, 255, .85)); }
.intro-logo path { fill: currentColor; fill-opacity: 0; stroke: currentColor; stroke-width: 0.9; stroke-dasharray: 1; stroke-dashoffset: 1; stroke-linejoin: round; }
.intro-name { margin: 6px 0 0; font: 600 clamp(26px, 4.4vw, 48px)/1.1 var(--font-sans); letter-spacing: -.03em; }
.intro-char-wrap { display: inline-block; overflow: hidden; vertical-align: bottom; padding-bottom: .12em; margin-bottom: -.12em; }
.intro-char { display: inline-block; opacity: 0; will-change: transform, opacity; }
.intro-tag { margin: 0; font: 500 12px/1.5 var(--font-mono); letter-spacing: .18em; text-transform: uppercase; opacity: 0; color: color-mix(in srgb, currentColor 70%, transparent); }

.intro-root:focus { outline: none; }

@media (prefers-reduced-motion: reduce) { .intro-pending .intro-root { display: none; } }

/* ---------------------------------------------------------------
   Lite intro (phones / low tier): the whole sequence is CSS keyframes that start with the first
   frame and only animate transform/opacity, so they keep running on the compositor while the main
   thread loads JavaScript and renders React. Times are seconds from first paint (~2.75 s total).
   --------------------------------------------------------------- */
.intro-lite .intro-orbits { display: block; }
.intro-lite.intro-pending .intro-root { animation: intro-out 0.4s 2.35s both, intro-failsafe 0.4s 8s forwards; }
.intro-lite .intro-core { animation: intro-core-in 0.35s cubic-bezier(.16, 1, .3, 1) both, intro-core-out 0.6s 0.35s ease-out forwards; }
.intro-lite .intro-orbit { animation-name: intro-orbit-in, intro-orbit-out; animation-duration: 0.9s, 0.6s; animation-delay: calc(0.25s + var(--o) * 0.1s), 1.95s; animation-timing-function: cubic-bezier(.16, 1, .3, 1), cubic-bezier(.7, 0, .84, 0); animation-fill-mode: both, forwards; }
.intro-lite .intro-orbit:nth-child(1) { --o: 0; } .intro-lite .intro-orbit:nth-child(2) { --o: 1; } .intro-lite .intro-orbit:nth-child(3) { --o: 2; }
.intro-lite .intro-orbits { animation: intro-spin 10s linear infinite; }
.intro-lite .intro-logo path { animation: intro-draw 0.6s 0.85s ease-in-out both, intro-fill 0.3s 1.25s ease-out both; }
.intro-lite .intro-char { animation: intro-char-in 0.5s calc(1.1s + var(--i) * 0.02s) cubic-bezier(.16, 1, .3, 1) both; }
.intro-lite .intro-tag { animation: intro-tag-in 0.4s 1.35s cubic-bezier(.16, 1, .3, 1) both; }
.intro-lite .intro-center { animation: intro-center-out 0.35s 1.95s ease-in forwards; }
/* Skipped (key or tap): jump straight to a quick fade. */
.intro-lite.intro-skipping .intro-root { animation: intro-out 0.3s 0s both; }

@keyframes intro-core-in { from { transform: scale(.2); opacity: 0; } }
@keyframes intro-core-out { to { transform: scale(2.6); opacity: 0; } }
@keyframes intro-orbit-in { from { transform: scale(.1); opacity: 0; } to { transform: scale(1); opacity: 1; } }
@keyframes intro-orbit-out { to { transform: scale(2.4); opacity: 0; } }
@keyframes intro-spin { to { rotate: 360deg; } }
@keyframes intro-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes intro-fill { to { fill-opacity: 1; } }
@keyframes intro-char-in { from { transform: translateY(110%); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes intro-tag-in { from { transform: translateY(10px); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes intro-center-out { to { transform: scale(1.06); opacity: 0; } }
@keyframes intro-out { to { opacity: 0; } }

/* ---------------------------------------------------------------
   Hero entrance (both intro versions). The hero stays hidden while .intro-hero-wait is set; the intro
   swaps it for .intro-hero-in once the overlay starts leaving AND React has rendered, so the animated
   elements are never replaced mid-animation. Compositor-only (transform/opacity).
   --------------------------------------------------------------- */
html.intro-hero-wait .site-header, html.intro-hero-wait .hero-copy, html.intro-hero-wait .hero-portrait, html.intro-hero-wait .u460 { opacity: 0; }
html.intro-hero-in .site-header { animation: hero-down 0.6s cubic-bezier(.16, 1, .3, 1) both; }
html.intro-hero-in .hero-copy { animation: hero-up 0.7s 0.04s cubic-bezier(.16, 1, .3, 1) both; }
html.intro-hero-in .hero-copy > * { animation: hero-up-sm 0.6s cubic-bezier(.16, 1, .3, 1) both; }
html.intro-hero-in .hero-copy > :nth-child(1) { animation-delay: 0.1s; } html.intro-hero-in .hero-copy > :nth-child(2) { animation-delay: 0.14s; }
html.intro-hero-in .hero-copy > :nth-child(3) { animation-delay: 0.18s; } html.intro-hero-in .hero-copy > :nth-child(4) { animation-delay: 0.22s; }
html.intro-hero-in .hero-copy > :nth-child(5) { animation-delay: 0.26s; } html.intro-hero-in .hero-copy > :nth-child(6) { animation-delay: 0.3s; }
html.intro-hero-in .hero-copy > :nth-child(7) { animation-delay: 0.34s; }
html.intro-hero-in .hero-portrait { animation: hero-scale 0.8s 0.12s cubic-bezier(.16, 1, .3, 1) both; }
html.intro-hero-in .u460 { animation: hero-pop 0.5s 0.35s cubic-bezier(.34, 1.56, .64, 1) both; }
@keyframes hero-down { from { transform: translateY(-24px); opacity: 0; } }
@keyframes hero-up { from { transform: translateY(28px); opacity: 0; } }
@keyframes hero-up-sm { from { transform: translateY(18px); opacity: 0; } }
@keyframes hero-scale { from { transform: scale(.96); opacity: 0; } }
@keyframes hero-pop { from { transform: scale(0); opacity: 0; } }
.intro-lite .intro-orbit:nth-child(1) { rotate: 24deg; } .intro-lite .intro-orbit:nth-child(3) { rotate: -32deg; }
````

### `src/__tests__/intro.test.ts`

````ts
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
````

## 6. Kiểm tra sau khi gỡ hoặc khôi phục

```powershell
npm.cmd run typecheck
npm.cmd test
npm.cmd run build -- --base=/Portfolio/
```

Trong Git Bash trên Windows, thêm `MSYS_NO_PATHCONV=1` trước lệnh build.

- **Sau khi gỡ:** không còn thư mục `src/intro`. `dist/index.html` không có `id="intro"` và không có `assets/intro-*.js`.
- **Sau khi khôi phục:**
  - `dist/index.html` có `<script type="module" crossorigin src="/Portfolio/assets/intro-….js">` đứng **trước** script chính, cùng `id="intro"`.
  - Test `src/__tests__/intro.test.ts` đạt.
- **Số liệu hiệu năng của intro:** xem `PERFORMANCE_REPORT.md` mục 14 và 14.1.
