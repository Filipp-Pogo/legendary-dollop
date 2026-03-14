# Tier 1 Performance Accessibility Report

Date: 2026-03-04
Standard target: WCAG 2.1 Level AA

## Executive Summary
- Initial legal/accessibility risk was medium-high due missing skip navigation, weak landmark/focus semantics, broad contrast failures, and form accessibility gaps.
- High-impact defects were fixed with targeted edits and no redesign.
- Post-fix automated results:
  - Lighthouse accessibility: 98-100 across audited routes.
  - axe (WCAG 2A/2AA tags): 0 critical and 0 serious violations across all audited routes.
- Remaining risk is primarily manual-testing-dependent (screen reader behavior in complex interactive flows and third-party platforms outside this codebase).

## Audit Methods
- Static checks:
  - `npm run -s lint:perf`
  - `npm run -s build`
- Automated accessibility checks:
  - Lighthouse accessibility category per route
  - axe-core CLI with `wcag2a,wcag2aa` tags
- Manual checks performed during implementation:
  - Keyboard-only navigation for skip link and mobile menu behavior
  - Form error state focus and announcement behavior
  - Modal keyboard close/focus return in Tennis coach biography dialog

## Project Baseline
- Framework: React SPA (Vite + React Router)
- Styling: Tailwind utility classes + CSS tokens in `src/styles/theme.css`
- Motion: `motion/react`
- Shared shell components: `Layout`, `Navigation`, `FooterSection`, `PageHero`
- Primary forms:
  - `/evaluation`
  - `/apply`
  - `/summer` class selector (interactive controls)

## Page Inventory
- `/`
- `/tennis`
- `/golf`
- `/apl`
- `/locations`
- `/recruiting`
- `/evaluation`
- `/evaluation/start`
- `/summer`
- `/academy-policy`
- `/apply`
- `/instagram-bracket`
- `/accessibility` (added)

## Before vs After
### Lighthouse accessibility score
- Baseline range: 90-96
- Final range: 98-100

By route (baseline -> final):
- `/`: 96 -> 100
- `/tennis`: 95 -> 100
- `/golf`: 94 -> 100
- `/apl`: 90 -> 98
- `/locations`: 92 -> 100
- `/recruiting`: 90 -> 98
- `/evaluation`: 92 -> 100
- `/evaluation/start`: 92 -> 100
- `/summer`: 94 -> 98
- `/academy-policy`: 93 -> 100
- `/apply`: 92 -> 100
- `/instagram-bracket`: 93 -> 100
- `/accessibility`: n/a -> 100

### axe (WCAG 2A/2AA)
- Baseline: 0 critical, 339 serious node-level violations across audited pages (dominant rule: `color-contrast`; one `scrollable-region-focusable` on `/tennis`).
- Final: 0 critical, 0 serious node-level violations across all audited pages.

## Issue Log (WCAG Mapping)

### 1) Missing skip navigation and main landmark targeting
- WCAG: 2.4.1 Bypass Blocks, 1.3.1 Info and Relationships
- Severity: High
- Affected pages: site-wide
- Fix summary:
  - Added a keyboard-accessible skip link as first focusable element.
  - Added top-level `<main id="main-content">` target and semantic `<header>` wrapper.
- Files:
  - `src/app/components/Layout.tsx`
  - `src/styles/theme.css`

### 2) Mobile menu focus/state semantics and keyboard behavior
- WCAG: 2.1.1 Keyboard, 2.1.2 No Keyboard Trap, 2.4.3 Focus Order, 4.1.2 Name/Role/Value
- Severity: High
- Affected pages: site-wide (header nav)
- Fix summary:
  - Added `aria-expanded`, `aria-controls`, controlled menu `id`.
  - Open: focus moved into menu.
  - Close: focus restored to toggle.
  - Escape closes menu.
  - Tab loop kept focus within open mobile menu dialog.
- File:
  - `src/app/components/Navigation.tsx`

### 3) Form labeling, validation association, and error summary
- WCAG: 1.3.1 Info and Relationships, 3.3.1 Error Identification, 3.3.2 Labels or Instructions, 4.1.3 Status Messages
- Severity: High
- Affected pages: `/evaluation`, `/apply`
- Fix summary:
  - Added explicit `label htmlFor` + input `id` pairs for all controls.
  - Added client-side validation map.
  - Added focused error summary with links to invalid controls.
  - Added `aria-invalid`, field-level `aria-describedby`, inline error messages.
  - Added relevant `autocomplete` attributes.
- Files:
  - `src/app/pages/EvaluationPage.tsx`
  - `src/app/pages/JoinTodayPage.tsx`

### 4) Scrollable region keyboard accessibility
- WCAG: 2.1.1 Keyboard
- Severity: Medium
- Affected pages: `/tennis`, `/academy-policy`
- Fix summary:
  - Added `tabIndex={0}`, `role="region"`, and `aria-label` to horizontal overflow table wrappers.
  - Added `scope="col"` to table header cells.
- Files:
  - `src/app/pages/TennisPage.tsx`
  - `src/app/pages/AcademyPolicyPage.tsx`

### 5) Dialog focus handling for coach bio modal
- WCAG: 2.1.1 Keyboard, 2.1.2 No Keyboard Trap, 2.4.3 Focus Order
- Severity: Medium
- Affected pages: `/tennis`
- Fix summary:
  - Added initial focus to modal close button.
  - Added Tab loop inside modal.
  - Restored focus to prior element on close.
  - Kept Escape close behavior.
- File:
  - `src/app/pages/TennisPage.tsx`

### 6) Color contrast failures across footer, labels, and summer sections
- WCAG: 1.4.3 Contrast (Minimum), 1.4.11 Non-text Contrast
- Severity: High
- Affected pages: most routes, especially `/summer`
- Fix summary:
  - Raised muted/body accent contrast through token updates.
  - Adjusted low-contrast summer card/heading color classes where tokens alone were insufficient.
- Files:
  - `src/styles/theme.css`
  - `src/app/pages/SummerPage.tsx`

### 7) Reduced motion support
- WCAG: 2.2.2 Pause, Stop, Hide (risk reducer), 2.3.3 Animation from Interactions (best practice)
- Severity: Medium
- Affected pages: site-wide
- Fix summary:
  - Added global reduced-motion guard via `MotionConfig reducedMotion="user"`.
  - Added CSS-level `prefers-reduced-motion: reduce` transition/animation shortening and smooth-scroll disable.
- Files:
  - `src/app/App.tsx`
  - `src/styles/theme.css`

### 8) Accessibility statement and discoverability
- WCAG: 3.2.3 Consistent Navigation (supporting), legal risk reduction measure
- Severity: Medium
- Affected pages: site-wide
- Fix summary:
  - Added `/accessibility` page with commitment, reporting method, known limitations, and last-updated date.
  - Added footer link.
  - Added route metadata.
- Files:
  - `src/app/pages/AccessibilityPage.tsx`
  - `src/app/routes.ts`
  - `src/app/components/FooterSection.tsx`
  - `src/app/seo.ts`

## Contrast Changes (Token and Utility Level)
- `--t1-text-muted`:
  - Before: `#7a7f88`
  - After: `#b2b9c3`
- `--t1-green-bright`:
  - Before: `#3B82F6`
  - After: `#6eb2ff`
- Summer section targeted class adjustments:
  - `bg-sky-500` -> `bg-sky-700` for specific cards.
  - `text-sky-500` -> `text-sky-700` for headings on light backgrounds.
  - `text-zinc-100`/`text-zinc-50` -> `text-zinc-900` in the light class-finder section.

## Motion Changes
- Site-level motion preference handling enabled in React tree with `MotionConfig`.
- CSS reduced-motion fallback added globally:
  - animation duration effectively disabled
  - transition duration minimized
  - smooth scrolling disabled under reduced motion

## Legal Risk Notes
- A visible accessibility statement with a reporting path creates an explicit remediation channel and demonstrates active governance.
- Stronger keyboard navigation, form error semantics, and contrast materially reduce common demand-letter exposure areas.
- Third-party external booking flows remain outside direct code control and should be documented as limitations (done on `/accessibility`).

## Remaining Risks and Recommendations
- Third-party booking and external tools may still contain accessibility defects not fixable in this repo.
- Background/decorative videos are non-essential; if future content includes spoken instructional media, add transcripts/captions policy.
- Continue periodic manual screen-reader verification (VoiceOver + NVDA) for dynamic widgets and newly added sections.

## Artifacts
- Baseline:
  - `docs/a11y/baseline/lighthouse/*.json`
  - `docs/a11y/baseline/axe/*.json`
- Phase snapshots:
  - `docs/a11y/after-phase-1/*`
  - `docs/a11y/after-phase-2/*`
  - `docs/a11y/after-phase-3/*`

## Final Manual Sign-Off (March 4, 2026)
Scope requested:
- `/`
- `/tennis`
- `/golf`
- `/evaluation` (validated at `/evaluation/start` and `/evaluation?sport=tennis`)
- `/accessibility`

Manual keyboard and behavior verification performed:
- Skip link is present and reachable; activates jump to `#main-content`.
- Exactly one `main` landmark and one `h1` confirmed on all scoped routes.
- Mobile menu behavior verified:
  - toggle is a `button`
  - `aria-expanded` and `aria-controls` update correctly
  - focus moves into the opened menu
  - `Escape` closes menu
  - focus returns to the toggle on close
- Evaluation form validation behavior verified:
  - submit with missing required fields creates focused error summary (`role="alert"`)
  - summary links target invalid fields
  - invalid fields expose `aria-invalid="true"` and inline error text

Notes from manual run:
- The `/tennis` route showed one automation-only focus initialization inconsistency in Playwright (first synthetic `Tab` occasionally left focus on document before moving into tab order). Skip link remained reachable and functional.
- Third-party Instagram embed scripts still emit external console errors; these are outside repository control and documented as known limitations.

Sign-off status:
- Requested manual walkthrough completed.
- Core accessibility controls for the scoped routes are functioning as expected after remediation.
