# Changelog

## 0.22.0

- Steps 1 and 2 can be hidden ("Hide steps 1–2", the ⌃ button on phones). The choice is remembered on this device, so returning learners land on the tools. While hidden, Learn and Assess stay one tap away as two small buttons beside "Show steps", and the four pillar cards grow to fill the screen with larger illustrations and type, with no scrolling.
- The author's four pillar illustrations (Question, Reflect, Connect, Teach) replace the icon tiles on Home and appear in each tool page header.

## 0.21.2

- Galaxy Z Fold inner screen: the Begin Learning and Take the Assessment buttons no longer run past the card edge. Buttons now size to the card (wide fixed width only from 1000px), and their text scales with the card. Checked with no clipped text at every width from 500 to 1000px and heights 640 to 1000px, at Normal and Large text.
- Header: the full "Equity Lens" title and version show on tablets and the Fold. Between 640 and 1023px the Learn, Assess and Apply tabs drop their icons, and the Text size button moves into the More menu below 768px.
- The avatar (About) button is now at the far right of the header.
- Fold inner and tablets: Learn and Assess cards may grow a little taller (up to 17.5rem) and the Apply section is capped, so the pillar cards no longer balloon with empty space.

## 0.21.1

- The subline "Understand AI bias and learn how to interrupt it." now always shows, including on scaled Windows displays where the browser window is under 600 CSS pixels tall. Module progress and the knowledge-check note also stay visible down to 540px tall; cards and spacing shrink instead.
- Version number is back in the header, next to "AI & Health Equity" (hidden only on screens narrower than 360px). It is still in About.

## 0.21.0

- Final visual refinement to the author's mockup: Learn and Assess cards split about 40% illustration and 60% text, with Step labels left-aligned directly above larger titles and wider, aligned buttons. New subline: "Understand AI bias and learn how to interrupt it."
- Apply heading reads Step 3, Apply, "Put learning into practice." The Done badge is gone (it showed after one tool visit), and "Continue Learning" no longer appears before any module is really started.
- Pillar cards: one icon, title, short description and arrow. The (i) is back with one short paragraph on what the pillar does; it opens on mouse hover, keyboard focus or tap, and closes with Escape or a tap elsewhere. In-tool "How to use" panels are unchanged.
- Phones: pillar icon sits beside the title so the description uses the full card width. Tall desktop windows keep the cards at their designed size, centred. Verified with no scrolling or clipped text from 320×568 to 1920×1080 and 1440×1300.

## 0.20.0

- Consolidated Home (author's mockup): Learn and Assess as two large illustrated cards with their own buttons (Begin / Continue Learning with module progress; Take the Assessment), and Apply as the Step 3 section holding the four pillars, each opening its tool in one tap. The separate next-step banner, the Apply card and the "Looking for a practical tool?" heading are gone.
- The Apply page is retired: /apply redirects to the pillars on Home, and the header Apply button scrolls there.
- One-screen landing on real devices: Home is sized to the visible viewport (100dvh, so browser bars are accounted for) and rows share the height, with illustrations and type scaling to fill it. Verified with no page or inner scrolling and no clipped text from 320×568 to 1920×1080, including Galaxy Z Fold outer and inner screens with browser bars, and with Large text.
- Download dialog has tabs for iPhone & iPad, Android and Computer, opening on this device; covers Safari, Chrome/Edge/Firefox on iOS, Chrome, Samsung Internet and Firefox on Android, and desktop browsers.

## 0.19.0

- Landing page fits without scrolling at every tested size (320×568 to 1920×1080, including both Galaxy Z Fold screens): Learn, Assess and Apply sit three across on phones, compact pillar cards, smaller tagline, and the phone tab row is hidden on Home (the step cards replace it). On very short screens the secondary lines (subline, CTA detail, footer links) give way first; References, Article and About stay in the More menu.

## 0.18.0

- First-visit experience: tagline "See beyond the assumption." with one line on why, and one dominant gold primary action that follows saved progress (Begin Learning, Continue Learning, Test Your Knowledge, Explore Practical Tools, Review & Explore).
- Learn, Assess and Apply shown as Step 1 to 3 of "Your learning journey", with done checks and the current step highlighted; short action descriptions on every card. Practical tools stay one tap away under "Looking for a practical tool?".
- Clear next step after every module (knowledge check, or continue to the next module), every quiz (next module, full Knowledge Check, or practical tools) and every tool (next tool or pillar).
- Opening a tool is recorded locally (tool name only, never text) so the home action can move on.

## 0.17.0

- Every pillar tool has a short, collapsible "How to use" panel (three steps), open by default; the choice is remembered on this device.
- A "Go further with AI" note explains that the built-in checks follow fixed rules and that Copy prompt with your own AI (such as ChatGPT or Claude) can weigh context and suggest rewrites.
- An (i) button on each pillar card (home and toolkit) opens that pillar's instructions for all its tools in a popup.

## 0.16.0

- Native-app density pass: Learn, Assess and Apply cards show the illustrations large and borderless (beside the text on phones, centered on wider screens), sized by viewport height as well as width; compact pillar cards (2 by 2 on phones, 4 across when wide); visible tagline removed; tighter header (56/60/64 px), page padding, gaps and card padding.
- About page restructured after the author's Fetal Monitoring Simulator: version line, author card with avatar and email, install-as-an-app steps, please know, privacy, rights and use, credits (Claude and ChatGPT).

## 0.15.0

- New app icon from the author's artwork: favicon (ICO and 32 px PNG), PWA icons 192 and 512, a maskable 512 with the art inside the safe zone, the apple-touch-icon and the header logo.
- The header About button shows the author's avatar.
- About page restructured to match the author's other MedEdLab apps (CARE-AI): who made it (with avatar and contact), source presentation, how it was built, please know, your privacy, rights and use, version.

## 0.14.0

- Home Learn, Assess and Apply cards use the author's illustrations (video over open book, clipboard checklist, browser with wrench), with transparent backgrounds, optimized as 320 px WebP (12 to 17 KB each).

## 0.13.0

- Governance removed at the author's request; Apply is the four pillars (Question, Reflect, Connect, Teach). Module 5 still teaches institutional governance; its link to the action planner was removed.
- Info (i) button in the header opens About.
- Larger header title.

## 0.12.0

- Visual refinement: full-color Learn (jade), Assess (blue #355B85) and Apply (terracotta #A34F35) cards with larger icons; learning progress inside the Learn card.
- Four Pillars section (Question, Reflect, Connect, Teach) in distinct pastel cards; Governance listed separately under Additional tools. Same pillar colors in the toolkit.
- Teach violet (#73578D), gold accent (#DCC48B), ivory background (#F7F5EF).
- Larger header title, gold active tab; version moved to About and the More menu.
- Content centered at 1200px; press and hover states.

## 0.11.0

- Simplified, MedEdLab-style shell: one universal header (Equity Lens, AI & Health Equity, version; Learn, Assess, Apply; Download, Share, Text size, More). Sidebar and bottom bar removed. References, Article, About, Privacy and Settings live under More.
- Home shows only the three sections, a compact progress bar and quick tools. Fewer words throughout; tool descriptions moved behind "About this tool".
- Colors by role: forest header, jade actions and Learn, muted blue Assess, terracotta Apply. Sans-serif interface, serif kept for lecture headings and takeaways.
- Split layouts by available width (container queries): lecture text beside key points, quiz question beside explanation (distractor rationales in "Why not the others"), language auditor input beside findings, prompt settings beside the prompt, references list beside details. State is kept when folding, rotating or resizing.
- Bias Lab removed at the author's request. Apply has five tools: Question, Reflect, Connect, Teach, Governance.
- "Copy prompt" builds, copies and shows the prompt in one step.
- Article page placeholder for the companion editorial.
- Tested at 320, 360, 390, 412, 600, 720, 768, 900, 1024, 1280 and 1920 px for horizontal overflow.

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
