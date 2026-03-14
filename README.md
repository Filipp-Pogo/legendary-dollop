# High Performance Academy Website

This is a code bundle for High Performance Academy Website. The original project is available at https://www.figma.com/design/jHvJuRtl5mxvfQMmWU4wkW/High-Performance-Academy-Website.

## Running the code

Run `npm i` to install the dependencies.

Run `npm run dev` to start the development server.

## Performance Tooling

- `npm run perf`: build + Lighthouse run for `/`, `/tennis`, `/golf`, `/evaluation`, `/apply`.
- `npm run perf:summary`: compare baseline vs latest Lighthouse summaries.
- `npm run perf:budget`: evaluate build output against performance budgets.
- `npm run analyze`: generate a bundle treemap at `perf/reports/bundle-analyzer.html`.
- `npm run lint:perf`: run performance-oriented lint rules.

Reports live in:
- `perf/reports/baseline`
- `perf/reports/latest`
- `perf/reports/comparison.json`
- `perf/reports/budget-latest.json`

## Performance Checklist (Required Before Merge)

1. Is this feature route-lazy or leaf-interactive only?
2. Does this increase JS shipped on critical routes (`/`, `/tennis`, `/golf`)?
3. Can heavy UI be dynamically imported?
4. Are all images using `ImageWithFallback` with explicit loading/fetch priority?
5. Are above-the-fold visuals reserving space and avoiding CLS?
6. Is the feature hydration-heavy or causing excess rerenders?
7. Has `npm run perf` been executed after changes?
8. Did performance budgets stay within limits?

## Performance Policy

Performance regressions are treated as bugs. New features must:
- Minimize client JavaScript.
- Prefer lazy loading for heavy/interactive sections.
- Keep hero/LCP assets fast and stable.
- Preserve accessibility and SEO.
- Be measured before merge.
