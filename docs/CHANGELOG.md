# Changelog

## 0.10.0

- Share button in the header: a QR code generated on the device (no external service), copy link, download the QR as a PNG, and the phone's share sheet where available. Option to link to the current page.
- Download button: installs Equity Lens as an app (browser install prompt on Chrome, Edge and Android; step-by-step instructions for iPhone, iPad and Mac Safari). Manifest now has PNG and maskable icons plus an Apple touch icon.

## 0.9.0 (release candidate, awaiting faculty review)

- Phase 2, Learn: five mini-lectures (35 screens) with interactive demonstrations and Pause and reflect callouts.
- Phase 3, Assess: 50-question bank (10 per module, 20/30/50 recall/understand/apply), feedback for every option, teaching pearls, remediation links, review and bookmarks, question navigator, mastery by learning objective.
- Phase 4, Core toolkit: language auditor, narrative evaluation reviewer, reflection tool, fact versus assumption, readability and jargon checker, multilingual library (no unreviewed translations released), teach-back builder, case builder, narrative auditor, MCQ checklist, PROVE prompt builder.
- Phase 5, Bias Lab and Governance: Same Patient Different Story (documented lecture demonstration), representation, hidden proxy and measurement simulators, Bring Your Own AI side-by-side comparison, adoption and monitoring checklists, vendor questions, subgroup performance guide, personal action planner.
- Copy-ready "Create prompt" buttons wherever AI would help; the app calls no AI service.
- Design: Contemporary Humanism palette (forest, jade, terracotta, gold, cream) with dark theme, editorial serif headings, original illustrations, bento home page, Bias Lab centerpiece.
- Version shown in the header; built-in update check via `/version.json` with a reload prompt.
- Phase 6: evidence cards linked to modules and tools, route-level code splitting, axe accessibility checks and Playwright smoke tests.

## 0.1.0 (unreleased)

- Phase 1 foundation: Vite + React + TypeScript + Tailwind project, design tokens with light and dark themes and three text sizes, responsive shell (sidebar on tablet and desktop, bottom navigation on mobile), Home, Learn, Assess, Apply, Evidence, About and Settings pages, Zod content schemas, local progress store, lecture bibliography, unit tests.
