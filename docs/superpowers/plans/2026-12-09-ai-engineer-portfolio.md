# AI Engineer Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static, frontend-only AI Engineer portfolio SPA in `Portfolio/` grounded strictly in `CV Apply/main.tex` and `CV Apply/main.pdf`, centering on Projects and AI/ML/CV Technical Skills with a lightweight interactive 3D Neural Network & Point Cloud hero, EN/VI language switching, and high-readability Dark Mode for older readers.

**Architecture:** Single-page React + TypeScript + Vite application using Tailwind CSS for high-contrast accessible styling (`#0B1120` slate canvas, `18px`/`17px` body copy, `14px+` tags) and direct `three` (`BufferGeometry`, `Points`, `LineSegments`) inside a dedicated hero canvas component with WebGL fallback and motion controls. All CV content, `[TO DO]` placeholders, and EN/VI copy live in typed `Portfolio/src/data/` modules so new AI projects can be appended cleanly without editing UI components.

**Tech Stack:** React 19, TypeScript 5, Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`), Three.js (`three`, `@types/three`), Vitest, React Testing Library (`@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`).

**Spec:** `Portfolio/docs/superpowers/specs/2026-12-09-ai-engineer-portfolio-design.md`

## Global Constraints

- **Workspace placement:** All application source files, documentation (`Portfolio/docs/`), `package.json`, build config, tests, and static assets live inside `Portfolio/`. `CV Apply/` stays untouched (only `CV Apply/main.pdf` is copied to `Portfolio/public/main.pdf`).
- **Deployment model:** Static client-side SPA built to `Portfolio/dist/` with Vite `base: './'` and CV links referencing `${import.meta.env.BASE_URL}main.pdf`.
- **Data fidelity:** Strictly faithful to `CV Apply/main.tex` — Name `Lê Võ Nghĩa Hiệp`, Location `Ho Chi Minh City, Vietnam`, GitHub `https://github.com/benhiepcse`, GPA `3.4/4.0`, Academic Encouragement Scholarship (Type 3) Semesters 242 & 243, 13 coursework items, 3 real projects, 7 skill groups, and verbatim placeholders `[TO DO: Phone]`, `[TO DO: Email]`, `[TO DO: LinkedIn]`, `[TO DO: Portfolio]`.
- **Color & Accessibility:** Background `#0B1120`, surface `#131C31`, border `#2A3958`, primary text `#F8FAFC`, secondary text `#CBD5E1`, muted label text `#94A3B8`, primary accent `#38BDF8` (button text `#082F49`), secondary accents `#818CF8` / `#34D399`, keyboard focus ring `3px solid #FACC15` with `3px` offset. Body `18px` desktop / `17px` mobile, line-height `1.65–1.75`, minimum label/tag `14px`.
- **Localization & Motion:** Default locale `'en'`, persisted in `localStorage` (`portfolio.locale`), updating `document.documentElement.lang`. Respect `window.matchMedia('(prefers-reduced-motion: reduce)')` on load and provide explicit `Pause 3D` / `Resume 3D` toggle.

## Review Focus

- **Corrupted or restricted `localStorage`:** Non-`'en'`/`'vi'` stored strings or `localStorage` throwing in privacy mode must safely fall back to `'en'` without throwing.
- **Missing WebGL or `matchMedia`:** Restricted browsers where `canvas.getContext('webgl2')` / `WebGLRenderer` fails or `window.matchMedia` is undefined must render the static SVG fallback and default motion state cleanly without unhandled errors.
- **Subpath-safe PDF download:** `Portfolio/public/main.pdf` must exist as a non-empty binary matching `CV Apply/main.pdf`, and all download CTAs must use `${import.meta.env.BASE_URL}main.pdf`.
- **Non-clickable `[TO DO]` placeholders:** `[TO DO: Phone]` and `[TO DO: Email]` must render as clear informational badges/text, never as broken `tel:[TO DO: Phone]` or `mailto:[TO DO: Email]` links.
- **Category filter integrity across additions & locale switches:** Empty future categories (`'ai-ml'` until populated) must not appear as dead filter tabs, and switching EN/VI must preserve the active filter cleanly.

---

### Task 1: Project Scaffolding, Accessible Theme Tokens & CV Asset Setup

**Files:**
- Create: `Portfolio/package.json`
- Create: `Portfolio/tsconfig.json`
- Create: `Portfolio/tsconfig.app.json`
- Create: `Portfolio/tsconfig.node.json`
- Create: `Portfolio/vite.config.ts`
- Create: `Portfolio/vitest.config.ts`
- Create: `Portfolio/index.html`
- Create: `Portfolio/src/index.css`
- Create: `Portfolio/src/test/setup.ts`
- Create: `Portfolio/src/App.tsx`
- Create: `Portfolio/src/main.tsx`
- Create: `Portfolio/public/main.pdf` (copied from `CV Apply/main.pdf`)
- Test: `Portfolio/src/__tests__/setup.smoke.test.tsx`

**Interfaces:**
- Produces: Working Vite + Vitest + TypeScript + Tailwind v4 toolchain inside `Portfolio/`, base CSS variables and focus-visible rules (`#0B1120`, `#131C31`, `#F8FAFC`, `#38BDF8`, `#FACC15`), and static `Portfolio/public/main.pdf`.

- [ ] **Step 1: Initialize git repo in `Portfolio/` and create `Portfolio/package.json` + TS/Vite/Vitest configs**

  Configure `Portfolio/vite.config.ts` with `base: './'`, React plugin, and `@tailwindcss/vite`, and `Portfolio/vitest.config.ts` with `environment: 'jsdom'` and `setupFiles: ['./src/test/setup.ts']`. Install runtime dependencies (`react`, `react-dom`, `three`, `lucide-react`) and dev dependencies (`typescript`, `vite`, `@vitejs/plugin-react`, `tailwindcss`, `@tailwindcss/vite`, `@types/react`, `@types/react-dom`, `@types/three`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`) inside `Portfolio/`.

- [ ] **Step 2: Copy `CV Apply/main.pdf` to `Portfolio/public/main.pdf`**

  Copy `d:\Antigravity IDE\CV Apply\main.pdf` to `d:\Antigravity IDE\Portfolio\public\main.pdf` without modifying `CV Apply/`.

- [ ] **Step 3: Write `Portfolio/index.html` and `Portfolio/src/index.css` with accessible typography & Dark Mode tokens**

  In `Portfolio/index.html`: set `<html lang="en">`, load Google Fonts `Inter` (with Vietnamese subset) and `JetBrains Mono`, and set title `Lê Võ Nghĩa Hiệp — AI Engineer Portfolio`.
  In `Portfolio/src/index.css`: import Tailwind v4, define CSS custom properties for `#0B1120`, `#131C31`, `#2A3958`, `#F8FAFC`, `#CBD5E1`, `#94A3B8`, `#38BDF8`, `#082F49`, `#818CF8`, `#34D399`, `#FACC15`; set base `html` font-size `100%`, `body` `font-size: 1.0625rem` (`17px`) mobile / `1.125rem` (`18px`) `md:` with `line-height: 1.7`; set global `:focus-visible` outline `3px solid #FACC15; outline-offset: 3px;`.

- [ ] **Step 4: Write failing smoke test `Portfolio/src/__tests__/setup.smoke.test.tsx`**

```tsx
import { existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App';

describe('Portfolio baseline setup', () => {
  it('renders the application shell and includes public/main.pdf', () => {
    const pdfPath = resolve(process.cwd(), 'public/main.pdf');
    expect(existsSync(pdfPath)).toBe(true);
    expect(statSync(pdfPath).size).toBeGreaterThan(1000);
    render(<App />);
    expect(screen.getByRole('main')).toBeInTheDocument();
  });
});
```

- [ ] **Step 5: Run smoke test to confirm failure before `App.tsx`, implement minimal `Portfolio/src/App.tsx` + `Portfolio/src/main.tsx`, and re-run**

  Run (in `Portfolio/`): `npx vitest run src/__tests__/setup.smoke.test.tsx`
  Expected: PASS (`1 passed`), `npx tsc --noEmit` exits `0`.

- [ ] **Step 6: Commit Task 1**

```bash
git add -A
git commit -m "chore: scaffold Portfolio Vite React TS Tailwind Three.js setup"
```

---

### Task 2: Typed Portfolio Data Layer (`CV Apply/main.tex` Fidelity) & EN/VI Localization

**Files:**
- Create: `Portfolio/src/types/portfolio.ts`
- Create: `Portfolio/src/data/profile.ts`
- Create: `Portfolio/src/data/projects.ts`
- Create: `Portfolio/src/data/skills.ts`
- Create: `Portfolio/src/data/i18n.ts`
- Test: `Portfolio/src/data/__tests__/cvFidelity.test.ts`

**Interfaces:**
- Produces:
  - `export type Locale = 'en' | 'vi';`
  - `export type LocalizedText = Record<Locale, string>;`
  - `export type ProjectCategory = 'ai-ml' | 'ai-optimization' | 'fullstack' | 'embedded';`
  - `export interface ProjectItem { id: string; title: string; role: LocalizedText; category: ProjectCategory; featured: boolean; githubUrl: string; techStack: string[]; summary: LocalizedText; highlights: Record<Locale, string[]>; }`
  - `export interface SkillGroup { id: string; title: LocalizedText; priority: 'ai-core' | 'engineering'; items: string[]; }`
  - `export interface ProfileData { name: string; title: LocalizedText; location: LocalizedText; githubUrl: string; githubLabel: string; todoContacts: { key: 'phone' | 'email' | 'linkedin' | 'portfolio'; label: LocalizedText; placeholder: string; }[]; education: { university: LocalizedText; location: LocalizedText; degree: LocalizedText; gpa: string; period: LocalizedText; scholarship: LocalizedText; coursework: string[]; }; }`
  - `export const PROFILE: ProfileData`
  - `export const PROJECTS: ProjectItem[]`
  - `export const SKILL_GROUPS: SkillGroup[]`
  - `export const UI_COPY: Record<Locale, ...>`

- [ ] **Step 1: Write `Portfolio/src/types/portfolio.ts` with all strict domain interfaces**

  Define `Locale`, `LocalizedText`, `ProjectCategory`, `ProjectItem`, `SkillGroup`, `ProfileData`, and `UiCopy`.

- [ ] **Step 2: Write failing data-fidelity test `Portfolio/src/data/__tests__/cvFidelity.test.ts`**

```ts
import { describe, expect, it } from 'vitest';
import { PROFILE } from '../profile';
import { PROJECTS } from '../projects';
import { SKILL_GROUPS } from '../skills';
import { UI_COPY } from '../i18n';

describe('CV data fidelity against main.tex', () => {
  it('preserves identity, education, scholarship, coursework, and [TO DO] placeholders', () => {
    expect(PROFILE.name).toBe('Lê Võ Nghĩa Hiệp');
    expect(PROFILE.githubUrl).toBe('https://github.com/benhiepcse');
    expect(PROFILE.education.gpa).toBe('3.4/4.0');
    expect(PROFILE.education.coursework).toHaveLength(13);
    expect(PROFILE.todoContacts.map((c) => c.placeholder)).toEqual([
      '[TO DO: Phone]',
      '[TO DO: Email]',
      '[TO DO: LinkedIn]',
      '[TO DO: Portfolio]',
    ]);
  });

  it('contains all 3 projects from main.tex with real GitHub URLs and bilingual copy', () => {
    expect(PROJECTS).toHaveLength(3);
    expect(PROJECTS.map((p) => p.title)).toEqual([
      'Invigilation Allocation Problem (IAP)',
      'Smart E-Mobility Hub',
      'Embedded Traffic Light Control System',
    ]);
    for (const project of PROJECTS) {
      expect(project.githubUrl).toMatch(/^https:\/\/github\.com\//);
      expect(project.summary.en.length).toBeGreaterThan(20);
      expect(project.summary.vi.length).toBeGreaterThan(20);
      expect(project.highlights.en.length).toBe(3);
      expect(project.highlights.vi.length).toBe(3);
    }
  });

  it('orders AI/ML/CV/Robot Perception skill groups first across all 7 groups', () => {
    expect(SKILL_GROUPS).toHaveLength(7);
    expect(SKILL_GROUPS.slice(0, 4).every((g) => g.priority === 'ai-core')).toBe(true);
  });

  it('provides matching EN and VI UI keys', () => {
    expect(Object.keys(UI_COPY.en).sort()).toEqual(Object.keys(UI_COPY.vi).sort());
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

  Run: `npx vitest run src/data/__tests__/cvFidelity.test.ts`
  Expected: FAIL because data modules do not exist yet.

- [ ] **Step 4: Implement `profile.ts`, `projects.ts`, `skills.ts`, and `i18n.ts` strictly from `CV Apply/main.tex`**

  - `profile.ts`: exact name, HCMUT Computer Engineering Junior, GPA `3.4/4.0`, `Aug. 2024 -- Oct. 2028 (Expected)`, Academic Encouragement Scholarship (Type 3) Semesters 242 & 243 (Academic Year 2024–2025), all 13 courses verbatim, `https://github.com/benhiepcse`, and the 4 `[TO DO: ...]` placeholders.
  - `projects.ts`: the 3 projects verbatim in English (with 1-sentence summary distilled strictly from the 3 bullets, no invented metrics) + natural Vietnamese translations keeping technical terms verbatim.
  - `skills.ts`: order AI-core groups first (`ML & Deep Learning`, `Computer Vision & VLMs`, `NLP & Robot Perception`, `Frameworks & Libraries`), followed by engineering groups (`Programming Languages`, `Developer Tools`, `Languages`).
  - `i18n.ts`: complete `en` and `vi` dictionaries for navbar, hero, filter labels, section headings, accessibility toggle labels, and `[TO DO]` guidance note.

- [ ] **Step 5: Run data fidelity test and typecheck**

  Run: `npx vitest run src/data/__tests__/cvFidelity.test.ts` and `npx tsc --noEmit`
  Expected: PASS (`4 passed`), zero TS errors.

- [ ] **Step 6: Commit Task 2**

```bash
git add src/types src/data
git commit -m "feat: add typed CV data layer and EN/VI localization"
```

---

### Task 3: Language & Reduced-Motion State Hooks

**Files:**
- Create: `Portfolio/src/hooks/useLanguage.ts`
- Create: `Portfolio/src/hooks/useReducedMotion.ts`
- Test: `Portfolio/src/hooks/__tests__/hooks.test.ts`

**Interfaces:**
- Produces:
  - `export function useLanguage(): { locale: Locale; setLocale: (next: Locale) => void; toggleLocale: () => void }`
  - `export function useReducedMotion(): { isPaused: boolean; prefersReducedMotion: boolean; togglePaused: () => void }`

- [ ] **Step 1: Write failing tests in `Portfolio/src/hooks/__tests__/hooks.test.ts`**

```ts
import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useLanguage } from '../useLanguage';
import { useReducedMotion } from '../useReducedMotion';

describe('useLanguage', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = 'en';
  });

  it('defaults to en on invalid stored value and persists toggles to localStorage + <html lang>', () => {
    window.localStorage.setItem('portfolio.locale', 'fr-invalid');
    const { result } = renderHook(() => useLanguage());
    expect(result.current.locale).toBe('en');
    act(() => result.current.toggleLocale());
    expect(result.current.locale).toBe('vi');
    expect(window.localStorage.getItem('portfolio.locale')).toBe('vi');
    expect(document.documentElement.lang).toBe('vi');
  });

  it('falls back safely when localStorage throws', () => {
    const spy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError');
    });
    const { result } = renderHook(() => useLanguage());
    expect(result.current.locale).toBe('en');
    spy.mockRestore();
  });
});

describe('useReducedMotion', () => {
  it('starts paused when prefers-reduced-motion matches and handles missing matchMedia', () => {
    const original = window.matchMedia;
    window.matchMedia = vi.fn().mockReturnValue({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }) as unknown as typeof window.matchMedia;

    const { result } = renderHook(() => useReducedMotion());
    expect(result.current.prefersReducedMotion).toBe(true);
    expect(result.current.isPaused).toBe(true);
    act(() => result.current.togglePaused());
    expect(result.current.isPaused).toBe(false);

    window.matchMedia = undefined as unknown as typeof window.matchMedia;
    const { result: fallbackResult } = renderHook(() => useReducedMotion());
    expect(fallbackResult.current.prefersReducedMotion).toBe(false);
    expect(fallbackResult.current.isPaused).toBe(false);

    window.matchMedia = original;
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

  Run: `npx vitest run src/hooks/__tests__/hooks.test.ts`
  Expected: FAIL because hooks do not exist yet.

- [ ] **Step 3: Implement `useLanguage.ts` and `useReducedMotion.ts`**

  - `useLanguage`: wraps `localStorage.getItem`/`setItem` in `try/catch`, accepts only `'en' | 'vi'`, syncs `document.documentElement.lang` inside `useEffect`.
  - `useReducedMotion`: safely checks `typeof window.matchMedia === 'function'`, supports both modern `addEventListener('change', ...)` and legacy `addListener`, tracks `userOverride` separately so manual `togglePaused()` overrides system preference cleanly.

- [ ] **Step 4: Run tests to verify they pass**

  Run: `npx vitest run src/hooks/__tests__/hooks.test.ts`
  Expected: PASS (`3 passed`).

- [ ] **Step 5: Commit Task 3**

```bash
git add src/hooks
git commit -m "feat: add accessible language and reduced-motion hooks"
```

---

### Task 4: Accessible Navbar, Hero & Interactive 3D Neural Network + Point Cloud

**Files:**
- Create: `Portfolio/src/components/Navbar.tsx`
- Create: `Portfolio/src/components/NeuralPointCloud.tsx`
- Create: `Portfolio/src/components/Hero.tsx`
- Test: `Portfolio/src/components/__tests__/HeroAndNav.test.tsx`

**Interfaces:**
- Consumes: `Locale`, `PROFILE`, `UI_COPY` from Tasks 2–3.
- Produces:
  - `Navbar({ locale, onToggleLocale, is3dPaused, onToggle3d }: NavbarProps)`
  - `NeuralPointCloud({ isPaused, onTogglePaused, locale }: NeuralPointCloudProps)`
  - `Hero({ locale, is3dPaused, onToggle3d }: HeroProps)`

- [ ] **Step 1: Write failing tests in `Portfolio/src/components/__tests__/HeroAndNav.test.tsx`**

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Navbar } from '../Navbar';
import { Hero } from '../Hero';
import { NeuralPointCloud } from '../NeuralPointCloud';

describe('Navbar, Hero, and NeuralPointCloud', () => {
  it('renders skip link, section navigation, EN/VI switcher, 3D pause toggle, and PDF link', async () => {
    const user = userEvent.setup();
    const onToggleLocale = vi.fn();
    const onToggle3d = vi.fn();

    render(
      <Navbar
        locale="en"
        onToggleLocale={onToggleLocale}
        is3dPaused={false}
        onToggle3d={onToggle3d}
      />
    );

    expect(screen.getByRole('link', { name: /skip to main content/i })).toHaveAttribute('href', '#main-content');
    const cvLink = screen.getByRole('link', { name: /download cv/i });
    expect(cvLink.getAttribute('href')).toMatch(/main\.pdf$/);

    await user.click(screen.getByRole('button', { name: /en\s*\/\s*vi/i }));
    expect(onToggleLocale).toHaveBeenCalledTimes(1);

    const pauseBtn = screen.getByRole('button', { name: /pause 3d/i });
    expect(pauseBtn).toHaveAttribute('aria-pressed', 'false');
    await user.click(pauseBtn);
    expect(onToggle3d).toHaveBeenCalledTimes(1);
  });

  it('renders NeuralPointCloud static SVG fallback cleanly when WebGL is unavailable', () => {
    const spy = vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    render(<NeuralPointCloud isPaused={false} onTogglePaused={vi.fn()} locale="en" />);
    expect(screen.getByTestId('neural-svg-fallback')).toBeInTheDocument();
    spy.mockRestore();
  });

  it('renders Hero with AI Engineer positioning, View Projects CTA, and CV download', () => {
    render(<Hero locale="en" is3dPaused={true} onToggle3d={vi.fn()} />);
    expect(screen.getByRole('heading', { level: 1, name: /lê võ nghĩa hiệp/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /view projects/i })).toHaveAttribute('href', '#projects');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

  Run: `npx vitest run src/components/__tests__/HeroAndNav.test.tsx`
  Expected: FAIL because components do not exist yet.

- [ ] **Step 3: Implement `Navbar.tsx`, `NeuralPointCloud.tsx`, and `Hero.tsx`**

  - `Navbar.tsx`: `<header>` with visually-hidden-until-focused skip link (`href="#main-content"`), brand link, concise anchor nav (`#projects`, `#skills`, `#education`, `#contact`), accessible `EN / VI` toggle button, `Pause 3D` / `Resume 3D` button with `aria-pressed={is3dPaused}`, and `Download CV` link pointing to `${import.meta.env.BASE_URL}main.pdf` (`download="Le_Vo_Nghia_Hiep_CV.pdf"`). Mobile-friendly wrap/drawer with large tap targets (`min-h-[44px]`).
  - `NeuralPointCloud.tsx`: Probes `canvas.getContext('webgl2') || canvas.getContext('webgl')` before instantiating `THREE.WebGLRenderer`; if null or constructor throws, renders a clean, high-contrast accessible `<svg data-testid="neural-svg-fallback" aria-hidden="true">` neural graph + point cloud illustration. When WebGL is available: builds ~1,000 point cloud particles (`THREE.Points`) + ~48 neural nodes and distance-thresholded edges (`THREE.LineSegments`), caps `dpr <= 2`, uses `IntersectionObserver` + `document.visibilitychange` + `isPaused` to pause/resume `requestAnimationFrame` (rendering one calm static frame when `isPaused` is true), smooth clamped pointer parallax, and full `dispose()` cleanup on unmount. Includes an overlay-free caption/status bar below the 3D frame with a quick `Pause 3D` / `Resume 3D` button.
  - `Hero.tsx`: 2-column responsive layout (`lg:grid-cols-12`, text `lg:col-span-7`, 3D frame `lg:col-span-5`) so text never sits over moving 3D particles; large crisp H1, AI Engineer role eyebrow, concise CV-grounded summary, high-contrast CTAs (`View Projects`, `Download CV (PDF)`, `GitHub`), and quick factual stats strip (HCMUT Computer Engineering · GPA `3.4/4.0` · IELTS `6.0`).

- [ ] **Step 4: Run tests and verify they pass**

  Run: `npx vitest run src/components/__tests__/HeroAndNav.test.tsx`
  Expected: PASS (`3 passed`).

- [ ] **Step 5: Commit Task 4**

```bash
git add src/components/Navbar.tsx src/components/NeuralPointCloud.tsx src/components/Hero.tsx src/components/__tests__/HeroAndNav.test.tsx
git commit -m "feat: add accessible navbar, hero, and 3D neural point cloud"
```

---

### Task 5: Projects Centerpiece (Filterable & Extensible) & AI-Prioritized Skills Section

**Files:**
- Create: `Portfolio/src/components/ProjectsSection.tsx`
- Create: `Portfolio/src/components/SkillsSection.tsx`
- Test: `Portfolio/src/components/__tests__/ProjectsAndSkills.test.tsx`

**Interfaces:**
- Consumes: `Locale`, `PROJECTS`, `SKILL_GROUPS`, `UI_COPY` from Task 2.
- Produces:
  - `ProjectsSection({ locale }: { locale: Locale })`
  - `SkillsSection({ locale }: { locale: Locale })`

- [ ] **Step 1: Write failing tests in `Portfolio/src/components/__tests__/ProjectsAndSkills.test.tsx`**

```tsx
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ProjectsSection } from '../ProjectsSection';
import { SkillsSection } from '../SkillsSection';

describe('ProjectsSection and SkillsSection', () => {
  it('filters projects by populated categories and hides empty categories', async () => {
    const user = userEvent.setup();
    render(<ProjectsSection locale="en" />);

    expect(screen.getByText('Invigilation Allocation Problem (IAP)')).toBeInTheDocument();
    expect(screen.getByText('Smart E-Mobility Hub')).toBeInTheDocument();
    expect(screen.getByText('Embedded Traffic Light Control System')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^AI & ML$/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /embedded/i }));
    expect(screen.getByText('Embedded Traffic Light Control System')).toBeInTheDocument();
    expect(screen.queryByText('Smart E-Mobility Hub')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /all/i }));
    expect(screen.getByText('Smart E-Mobility Hub')).toBeInTheDocument();
  });

  it('displays AI/ML/CV skill groups before engineering groups without progress bars', () => {
    render(<SkillsSection locale="en" />);
    const section = screen.getByRole('region', { name: /technical skills/i });
    const headings = within(section).getAllByRole('heading', { level: 3 });
    expect(headings.map((h) => h.textContent)).toEqual([
      'ML & Deep Learning',
      'Computer Vision & VLMs',
      'NLP & Robot Perception',
      'Frameworks & Libraries',
      'Programming Languages',
      'Developer Tools',
      'Languages',
    ]);
    expect(within(section).queryByRole('progressbar')).not.toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

  Run: `npx vitest run src/components/__tests__/ProjectsAndSkills.test.tsx`
  Expected: FAIL because components do not exist yet.

- [ ] **Step 3: Implement `ProjectsSection.tsx` and `SkillsSection.tsx`**

  - `ProjectsSection.tsx`: `<section id="projects" aria-labelledby="projects-heading">`. Computes available filter tabs dynamically from `PROJECTS` categories (`'all'` + only categories that have `>= 1` project), marks active filter button with `aria-pressed`, resets to `'all'` if current filter ever becomes empty, and renders spacious high-contrast cards (`#131C31`, `#2A3958` border, `17px–18px` body text, `14px+` tech pills, clear `View on GitHub` external link).
  - `SkillsSection.tsx`: `<section id="skills" aria-labelledby="skills-heading">`. Groups `ai-core` cards cleanly in a prominent 2-column grid at the top with a subtle "AI Engineering Core" section label, followed by `engineering` cards below, using crisp readable badges (`>= 14px`, high contrast `#E2E8F0` on `#1E293B`).

- [ ] **Step 4: Run tests to verify they pass**

  Run: `npx vitest run src/components/__tests__/ProjectsAndSkills.test.tsx`
  Expected: PASS (`2 passed`).

- [ ] **Step 5: Commit Task 5**

```bash
git add src/components/ProjectsSection.tsx src/components/SkillsSection.tsx src/components/__tests__/ProjectsAndSkills.test.tsx
git commit -m "feat: add filterable projects centerpiece and AI-prioritized skills section"
```

---

### Task 6: Education Section, Contact Footer (`[TO DO]` Placeholders) & Full App Integration

**Files:**
- Create: `Portfolio/src/components/EducationSection.tsx`
- Create: `Portfolio/src/components/ContactFooter.tsx`
- Modify: `Portfolio/src/App.tsx`
- Test: `Portfolio/src/__tests__/App.integration.test.tsx`

**Interfaces:**
- Consumes: `PROFILE`, `UI_COPY`, `useLanguage`, `useReducedMotion`, and all section components from Tasks 2–5.
- Produces:
  - `EducationSection({ locale }: { locale: Locale })`
  - `ContactFooter({ locale }: { locale: Locale })`
  - Complete `App()` integrating `Navbar`, `<main id="main-content">`, `Hero`, `ProjectsSection`, `SkillsSection`, `EducationSection`, and `ContactFooter`.

- [ ] **Step 1: Write failing integration test in `Portfolio/src/__tests__/App.integration.test.tsx`**

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';

describe('Full Portfolio App integration', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = 'en';
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  });

  it('renders all CV sections, keeps [TO DO] fields non-broken, and switches EN -> VI cleanly', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();

    expect(screen.getByText(/3\.4\/4\.0/)).toBeInTheDocument();
    expect(screen.getByText(/Academic Encouragement Scholarship/i)).toBeInTheDocument();

    for (const placeholder of ['[TO DO: Phone]', '[TO DO: Email]', '[TO DO: LinkedIn]', '[TO DO: Portfolio]']) {
      const node = screen.getByText(placeholder);
      expect(node).toBeInTheDocument();
      expect(node.closest('a')).toBeNull();
    }

    const githubLinks = screen.getAllByRole('link', { name: /github/i });
    expect(githubLinks.some((a) => a.getAttribute('href') === 'https://github.com/benhiepcse')).toBe(true);

    await user.click(screen.getByRole('button', { name: /en\s*\/\s*vi/i }));
    expect(document.documentElement.lang).toBe('vi');
    expect(screen.getByRole('heading', { level: 2, name: /dự án/i })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

  Run: `npx vitest run src/__tests__/App.integration.test.tsx`
  Expected: FAIL because `EducationSection`, `ContactFooter`, and full `App.tsx` are not implemented yet.

- [ ] **Step 3: Implement `EducationSection.tsx`, `ContactFooter.tsx`, and wire `App.tsx`**

  - `EducationSection.tsx`: `<section id="education" aria-labelledby="education-heading">` displaying HCMUT, degree + expected graduation (`Aug. 2024 – Oct. 2028`), GPA badge (`3.4/4.0`), Academic Encouragement Scholarship (Type 3, Semesters 242 & 243), and readable grid of all 13 Relevant Coursework items.
  - `ContactFooter.tsx`: `<footer id="contact">` displaying Location (`Ho Chi Minh City, Vietnam`), active GitHub link (`https://github.com/benhiepcse`), Download CV (`${import.meta.env.BASE_URL}main.pdf`), and clearly styled, non-link `[TO DO: Phone]`, `[TO DO: Email]`, `[TO DO: LinkedIn]`, `[TO DO: Portfolio]` placeholder cards so they are honest and never create broken `mailto:`/`tel:` links.
  - `App.tsx`: Connects `useLanguage()` and `useReducedMotion()` and renders `<Navbar />`, `<main id="main-content">`, `<Hero />`, `<ProjectsSection />`, `<SkillsSection />`, `<EducationSection />`, and `<ContactFooter />`.

- [ ] **Step 4: Run full test suite, typecheck, and production build**

  Run:
  - `npx tsc --noEmit`
  - `npx vitest run`
  - `npm run build`
  Expected: All unit & integration tests PASS, `tsc --noEmit` exits `0`, `npm run build` outputs `Portfolio/dist/` with `main.pdf` included.

- [ ] **Step 5: Commit Task 6**

```bash
git add src/components/EducationSection.tsx src/components/ContactFooter.tsx src/App.tsx src/__tests__/App.integration.test.tsx
git commit -m "feat: integrate education, contact footer, and full portfolio app"
```

---

### Task 7: Headless Browser Visual, Accessibility & Runtime Verification

**Files:**
- No source code edits expected unless verification reveals a defect.

- [ ] **Step 1: Verify static build serves `/main.pdf` and renders cleanly on Desktop (`1440x900`) and Mobile (`390x844`)**

  Start `npx vite preview --port 4173` inside `Portfolio/` (in the same test command or outside sandbox as needed), open via Chrome DevTools MCP (`modern-web-guidance` alignment check), and verify:
  - Zero console errors or uncaught exceptions.
  - `GET /main.pdf` returns HTTP `200` (`application/pdf`).
  - Body computed `font-size >= 17px`, contrast on dark slate `#0B1120` is crisp, no overlapping text over the 3D Neural + Point Cloud canvas, EN/VI toggle and Pause 3D toggle work interactively, and mobile layout (`390x844`) has zero horizontal overflow.

- [ ] **Step 2: Capture screenshots or report exact verification results back to the user**
