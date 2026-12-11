# Agent notes · Portfolio

Bilingual (EN/VI) React + TypeScript + Vite portfolio, deployed to GitHub Pages under `/Portfolio/`.
All content lives in `src/data/portfolio.ts`.

## Adding content
- **Certificates:** follow `docs/content-guide/certificates.md`. Copy the `sample: true` template in `certificates`.
- **Projects (personal or team-work):** follow `docs/content-guide/projects.md`. Copy the `sample: true` template in `projects`.
- **Course grades:** fill `code`, `score`, `grade` in `courseTracks` from the owner's transcript only.
- Never invent links, dates, credential IDs, grades or metrics. Leave optional fields out when unknown.
- Every `{ en, vi }` field needs both languages. Keep `sample: true` templates in place.

## Intro animation
- To remove or restore the cinematic intro, follow `Intro_Animation.md` (it holds the full code and both procedures).

## Checks before handing off
```
npm run typecheck
npm test
npm run build -- --base=/Portfolio/
```
In Git Bash on Windows prefix the build with `MSYS_NO_PATHCONV=1`.
Do not commit, push or deploy unless asked.
