# AI Engineer Portfolio — Design Document

**Date:** 2026-12-09  
**Intent Source:** `Portfolio/docs/intent/ai-engineer-portfolio.md`  
**CV Data Source:** `CV Apply/main.tex` & `CV Apply/main.pdf`  
**Target Directory:** `Portfolio/`

---

## 1. Intent & Why

Build a static, frontend-only **AI Engineer** portfolio website for **Lê Võ Nghĩa Hiệp** (Junior in Computer Engineering at Ho Chi Minh City University of Technology — HCMUT, GPA 3.4/4.0) to accompany internship and job applications (`CV Apply`).

Recruiters and hiring managers typically scan a candidate's portfolio in under a minute. The site puts **Projects** and **Technical Skills** front and center while using a lightweight, interactive **3D Neural Network & Point Cloud** visual in the hero section to immediately communicate an AI / Computer Vision / 3D Perception engineering identity. At the same time, the **Dark Mode** UI is intentionally engineered for **high readability and accessibility for older viewers** (large typography, high color contrast, generous spacing, low visual clutter, and controllable motion).

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- **Recruiter-first hierarchy:** Showcase **Projects** and **AI/ML/CV Technical Skills** immediately after a concise Hero section.
- **Lightweight 3D centerpiece:** Render a custom procedural **3D Neural Network + Point Cloud** scene in Three.js (`Points` + `LineSegments`) with smooth pointer parallax, zero external `.glb` downloads, and instant first paint.
- **Older-reader-friendly Dark Mode:** High-contrast slate palette, minimum `17px–18px` body text, `14px+` tags/labels, generous spacing, calm motion, and both `prefers-reduced-motion` support and an explicit **Pause 3D** toggle.
- **Bilingual EN / VI:** Default to **English** (matching `CV Apply/main.tex`), with an accessible **EN / VI** language switcher persisted in `localStorage` that also updates `<html lang>`.
- **Extensible project catalog:** Store all projects, skills, education, and translations in strongly typed data modules (`Portfolio/src/data/`) so adding new AI projects later only requires appending entries to `projects.ts` without editing UI components.
- **CV synchronization:** Bundle a static copy of `CV Apply/main.pdf` at `Portfolio/public/main.pdf` for one-click download, and preserve all `[TO DO]` placeholders from `main.tex` verbatim.

### Non-Goals
- No 3D Humanoid Robot or heavy external 3D asset files.
- No backend server, database, CMS, or server-side contact form.
- No fabricated projects, metrics, or work experience not present in `CV Apply/main.tex`.

### Anti-Goals
- Tiny low-contrast gray text (`11px–13px` muted text on `#000000` black) that causes eye strain or halation for older readers.
- Aggressive neon glows, fast-flashing animations, or full-screen 3D visuals that obscure readable text.
- Fake skill percentage bars or buzzword filler.

---

## 3. Constraints

- **Workspace placement:** All application source files, documentation (`Portfolio/docs/`), `package.json`, build config, tests, and static assets live inside `Portfolio/`. Existing `CV Apply/` remains untouched (only `CV Apply/main.pdf` is copied to `Portfolio/public/main.pdf`).
- **Deployment model:** 100% static client-side SPA buildable via `npm run build` into `Portfolio/dist/`, configured with relative Vite base (`base: './'`) and `${import.meta.env.BASE_URL}main.pdf` so it deploys cleanly on both root domains (Vercel/Netlify) and subpath hosting (GitHub Pages).
- **Data fidelity:** Every personal detail, university record, scholarship, coursework list, project title, bullet point, GitHub URL, skill item, and `[TO DO]` placeholder comes strictly from `CV Apply/main.tex`. Project 1-sentence summaries are distilled strictly from the existing CV bullet points (no new claims), and Vietnamese translations keep technical terms and `[TO DO: ...]` placeholders verbatim.
- **Accessibility & Readability:**
  - Body text: `18px` (`1.125rem`) desktop / `17px` mobile, line-height `1.65–1.75`.
  - Minimum UI badge/caption font size: `14px` (`0.875rem`).
  - Color contrast: ≥ 7:1 (WCAG AAA) for primary body text; ≥ 4.5:1 (WCAG AA) for all secondary text, borders/labels, and interactive controls.
  - Full keyboard navigation, visible focus rings, semantic landmarks (`<header>`, `<main>`, `<section>`, `<footer>`), and skip-to-content link.

---

## 4. Approaches Considered

| Approach | Summary | Trade-offs | Decision |
|---|---|---|---|
| **A. React + TypeScript + Vite + direct Three.js + Tailwind CSS** | Static SPA with typed `src/data/` modules and a focused `three` (`BufferGeometry`, `Points`, `LineSegments`) canvas hook in the Hero. | Smallest WebGL bundle among React options, instant load, easy control over `prefers-reduced-motion` and pause/visibility lifecycle, clean typed extensibility for future projects and EN/VI i18n. Requires careful imperative Three.js cleanup in React `useEffect`. | **Selected** |
| **B. React + TypeScript + Vite + React Three Fiber (`@react-three/fiber` + `drei`)** | Same React/Tailwind setup, using declarative JSX for the 3D scene. | Convenient for multi-scene 3D apps, but adds reconciler overhead, larger bundle size, and React version peer-dependency friction for a single Hero canvas. | Rejected |
| **C. Vanilla TypeScript/HTML/CSS + Vite + Three.js** | No UI framework; manual DOM updates for EN/VI and project filtering. | Smallest raw JS footprint, but manual DOM management becomes brittle as project filters, detail views, and ARIA accessibility states grow. | Rejected |

---

## 5. Architecture & Module Design (`Portfolio/`)

### Directory Layout
```text
Portfolio/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
├── public/
│   └── main.pdf                  # Copied from ../CV Apply/main.pdf
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css                 # Tailwind v4 + custom accessible tokens & focus styles
    ├── types/
    │   └── portfolio.ts          # Strict TS interfaces for Profile, Project, SkillGroup, Locale
    ├── data/
    │   ├── profile.ts            # Identity, [TO DO] placeholders, GitHub URL, Education, Coursework
    │   ├── projects.ts           # Extensible project catalog (3 projects from main.tex + category tags)
    │   ├── skills.ts             # 7 skill groups from main.tex, prioritized with AI/CV/ML first
    │   └── i18n.ts               # EN (default) & VI UI strings + localized section/project copy
    ├── hooks/
    │   ├── useLanguage.ts        # EN/VI state + localStorage persistence + <html lang> sync
    │   └── useReducedMotion.ts   # Media query listener + user Pause 3D override
    └── components/
        ├── Navbar.tsx            # Sticky header, skip link, section anchors, EN/VI, Pause 3D, Download CV
        ├── Hero.tsx              # AI Engineer intro, CTAs, quick profile summary + 3D canvas frame
        ├── NeuralPointCloud.tsx  # Three.js Neural Network + Point Cloud canvas + WebGL fallback
        ├── ProjectsSection.tsx   # Category filter tabs + accessible Project cards (scalable grid)
        ├── SkillsSection.tsx     # AI-prioritized Skill category cards (no fake progress bars)
        ├── EducationSection.tsx  # HCMUT GPA, Scholarship, and grouped Relevant Coursework
        └── ContactFooter.tsx     # GitHub, Location, [TO DO] fields clearly badged, Download CV
```

### Data & Extensibility Design
- `ProjectItem` interface includes `id`, `title`, `role` (`en` / `vi`), `category` (`'ai-optimization' | 'fullstack' | 'embedded' | 'ai-ml'`), `featured: boolean`, `githubUrl: string`, `techStack: string[]`, `summary` (`en` / `vi`), and `highlights` (`en[]` / `vi[]`).
- Adding new AI projects later only requires appending an object to `PROJECTS` in `Portfolio/src/data/projects.ts`. Category filter tabs in `ProjectsSection.tsx` automatically hide empty categories (so `'ai-ml'` only appears once an `'ai-ml'` project is added, avoiding empty-tab dead ends today while remaining ready).
- Contact fields keep the exact placeholders from `main.tex`:
  - Phone: `[TO DO: Phone]`
  - Email: `[TO DO: Email]`
  - LinkedIn: `[TO DO: LinkedIn]`
  - Portfolio: `[TO DO: Portfolio]`
  - GitHub: `https://github.com/benhiepcse` (live external link with `target="_blank" rel="noopener noreferrer"`)

---

## 6. Visual, Typography & 3D Specification

### Color System (High-Contrast Dark Slate)
- **Page Background:** `#0B1120` (deep slate-navy, avoiding `#000000` halation)
- **Card / Surface:** `#131C31` with `#2A3958` 1px border (hover border `#38BDF8`)
- **Primary Text:** `#F8FAFC` (~17:1 contrast on `#0B1120`)
- **Secondary Text:** `#CBD5E1` (~11.5:1 contrast on `#0B1120`)
- **Muted Label Text:** `#94A3B8` (~6.2:1 contrast on `#0B1120`, WCAG AA+ even at 14px)
- **Primary Interactive Accent:** `#38BDF8` (sky blue) with `#082F49` dark text on filled primary buttons (~9.6:1 contrast)
- **Secondary Accent (3D / highlights):** `#818CF8` (soft indigo) and `#34D399` (emerald for GPA/scholarship badges)
- **Keyboard Focus Ring:** `3px solid #FACC15` with `3px` offset (`:focus-visible`)

### Typography & Layout
- **Fonts:** `Inter` (loaded with Vietnamese subset) for UI/body, `JetBrains Mono` for technical tags and `[TO DO]` badges.
- **Scale:**
  - `h1`: `clamp(2.25rem, 4vw, 3.5rem)` (`36px–56px`), bold, tight tracking
  - `h2`: `clamp(1.75rem, 2.8vw, 2.25rem)` (`28px–36px`)
  - `h3`: `1.375rem` (`22px`)
  - Body: `1.125rem` (`18px`) desktop / `1.0625rem` (`17px`) mobile, line-height `1.7`, max paragraph width `68ch`
  - Tags / Metadata: minimum `0.875rem` (`14px`) with generous padding (`px-3 py-1.5`)
- **Layout:** Centered container (`max-w-6xl`, generous vertical section spacing `py-16 md:py-24`) so older readers never feel overwhelmed by cramped multi-panel dashboards.

### 3D Neural Network & Point Cloud (`NeuralPointCloud.tsx`)
- **Visual structure:**
  - **Point Cloud Halo:** ~1,000 procedural 3D points (`THREE.Points`) distributed across a calm spherical/toroidal manifold with soft circular sprite/shader attenuation in `#38BDF8` and `#818CF8`.
  - **Neural Network Core:** ~48 nodes connected via distance-thresholded edges (`THREE.LineSegments`) plus subtle traveling highlight pulses across edges.
- **Readability protection:** On desktop (`lg:`), the Hero uses a balanced 2-column split (text on the left `lg:col-span-7`, 3D frame on the right `lg:col-span-5`) with no floating text over bright particles; on smaller screens, the 3D visual sits in a dedicated compact `280px`-tall framed container below/above the intro without overlapping text.
- **Performance & Motion Controls:**
  - `dpr` capped at `Math.min(window.devicePixelRatio, 2)`.
  - Pauses render loop when `document.hidden` is true or when `IntersectionObserver` detects the canvas is scrolled out of view.
  - Respects `window.matchMedia('(prefers-reduced-motion: reduce)')` on initial load and exposes a clear **"Pause 3D" / "Resume 3D"** button in the navbar (and below the canvas) that renders a single clean static 3D frame when paused.
  - If WebGL fails to initialize (e.g., older browser or disabled GPU), gracefully renders a clean static SVG neural/point-cloud illustration in the same container with zero console crashes.

---

## 7. Verification Strategy (What Builder & Tests Must Cover)

- **Unit & Component Tests (Vitest + React Testing Library):**
  - Data integrity tests verifying `profile.ts`, `projects.ts`, and `skills.ts` match `CV Apply/main.tex` (including exact `[TO DO: ...]` placeholders, GitHub URLs, GPA `3.4/4.0`, all 3 projects, and all 7 skill categories).
  - Language toggle tests verifying default English rendering, switching to Vietnamese, `<html lang>` update, and `localStorage` persistence.
  - Project filter tests verifying `All`, `AI & Optimization`, `Full-Stack`, and `Embedded` filtering works and empty future categories are not shown prematurely.
  - Accessibility & motion tests verifying `Pause 3D` button toggles state and updates `aria-pressed`, `prefers-reduced-motion` starts paused, and fallback renders cleanly when WebGL context creation returns `null`.
- **Build & Browser Verification:**
  - `npm run typecheck` (`tsc --noEmit`), `npm test` (Vitest), and `npm run build` (Vite production bundle) all pass with zero errors.
  - Visual & runtime check in headless browser (Desktop `1440px` + Mobile `390px`), verifying zero console errors, `/main.pdf` resolves with HTTP 200, and text/contrast/3D rendering look clean.
