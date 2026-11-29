# Equity Lens

**From Bias Amplifier to Equity Tool.** A free, interactive educational web app on artificial intelligence, systemic bias and health equity, adapted from the 2026 NMA presentation *AI and Systemic Bias: From Bias Amplifier to Equity Tool* (Weiping Lin, D.O.).

Learn to recognize bias. Assess your understanding. Apply strategies that promote equity.

## Principles

- No integrated AI API, backend, database or accounts in version 1.0.
- Text is processed in the browser; progress and settings stay in `localStorage`.
- Educational content (JSON/Markdown in `src/content`) is kept separate from algorithms (`src/engines`) and UI (`src/components`, `src/pages`).
- Documented findings are kept distinct from illustrative simulations. Keyword matching is never presented as validated bias detection.

## Status

Version 0.13.0: all build phases are implemented; the interface was simplified in 0.11.0 and refined in 0.12.0. The Bias Lab and Governance tools were removed at the author's request; Apply is the four pillars. Content is marked draft until faculty review; version 1.0.0 follows that review.

| Phase | Scope | Status |
| --- | --- | --- |
| 1. Foundation | Repository, navigation, design system, responsive layout, shared schemas | Done |
| 2. Learn | Five mini-lectures with interactive demonstrations | Done (draft content) |
| 3. Assess | 50-question bank, feedback, navigator, mastery by objective | Done (draft content) |
| 4. Core toolkit | Question, Reflect, Connect, Teach, PROVE prompt builder | Done |
| 5. Bias Lab and Governance | Built, then removed at the author's request (0.11.0, 0.13.0) | Removed |
| 6. Release prep | Evidence cards, code splitting, accessibility checks, end-to-end tests, docs | Done; faculty review pending |

## AI without an AI API

Wherever a task benefits from AI, the tool has a **Copy prompt** button. It builds and copies a prompt from the user's inputs (with the PROVE safeguards) that they paste into their own AI tool. The app itself never calls an AI service.

## Versions and updates

The version is shown in the header. Each build writes `/version.json` (package version plus a unique build id). The app fetches it with `cache: 'no-store'` on load, when the tab becomes visible again, and every 15 minutes; when a newer build is deployed it shows an "update available" bar with a Reload button. `netlify.toml` serves `index.html` and `version.json` uncached and the hashed `/assets/*` files as immutable, so a reload always gets the new release. To release, bump `version` in `package.json`.

## Development

```bash
npm install
npm run dev        # local dev server
npm test           # unit tests (Vitest)
npm run build      # type check and production build into dist/
npm run e2e        # Playwright smoke and axe accessibility tests against the build
```

Stack: React, TypeScript, Vite, Tailwind CSS, React Router, Lucide icons, Zod, self-hosted Fraunces and Plus Jakarta Sans fonts. Deploys to Netlify (`netlify.toml` handles single-page routing).

## Project layout

```
src/
  app/          App shell, routes, preferences and progress store
  pages/        One component per top-level page
  components/   Navigation, cards and shared UI
  content/      Lectures, questions, lexicons, prompts, cases, references (Zod-validated)
  engines/      Deterministic logic: assessment, simulations, lexicon, readability, prompts, diff
  modules/      Learn, Assess and Apply sections and their tools
  types/        Content schemas (build plan section 18)
  utils/        Local storage helpers
  styles/       Design tokens, light and dark themes, text sizes
tests/unit/     Vitest + Testing Library
e2e/            Playwright + axe-core
docs/           Privacy notes, content guidelines, changelog
```
