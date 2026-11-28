# Equity Lens

**From Bias Amplifier to Equity Tool.** A free, interactive educational web app on artificial intelligence, systemic bias and health equity, adapted from the 2026 NMA presentation *AI and Systemic Bias: From Bias Amplifier to Equity Tool* (Weiping Lin, D.O.).

Learn to recognize bias. Assess your understanding. Apply strategies that promote equity.

## Principles

- No integrated AI API, backend, database or accounts in version 1.0.
- Text is processed in the browser; progress and settings stay in `localStorage`.
- Educational content (JSON/Markdown in `src/content`) is kept separate from algorithms (`src/engines`) and UI (`src/components`, `src/pages`).
- Documented findings are kept distinct from illustrative simulations. Keyword matching is never presented as validated bias detection.

## Status

| Phase | Scope | Status |
| --- | --- | --- |
| 1. Foundation | Repository, navigation, design system, responsive layout, shared schemas | Done |
| 2. Learn | Five mini-lectures | Not started |
| 3. Assess | 50-question bank, feedback, progress | Not started |
| 4. Core toolkit | Question, Reflect, Connect, Teach, PROVE prompt builder | Not started |
| 5. Bias Lab and Governance | Five experiments, governance checklist | Not started |
| 6. Publication release | Faculty review, testing, accessibility, docs | Not started |

## Development

```bash
npm install
npm run dev        # local dev server
npm test           # unit tests (Vitest)
npm run build      # type check and production build into dist/
```

Stack: React, TypeScript, Vite, Tailwind CSS, React Router, Lucide icons, Zod. Deploys to Netlify (`netlify.toml` handles single-page routing).

## Project layout

```
src/
  app/          App shell, routes, preferences and progress store
  pages/        One component per top-level page
  components/   Navigation, cards and shared UI
  content/      Curriculum outline, references (validated with Zod at load)
  types/        Content schemas (build plan section 18)
  utils/        Local storage helpers
  styles/       Design tokens, light and dark themes, text sizes
tests/unit/     Vitest + Testing Library
docs/           Privacy notes, content guidelines, changelog
```
