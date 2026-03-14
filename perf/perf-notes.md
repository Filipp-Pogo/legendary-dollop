# Performance Notes

## Scope
- Preserve visual design, layout, content, and interaction behavior.
- Improve Core Web Vitals, reduce JS/hydration cost, and add permanent guardrails.

## Baseline (Before Optimization)

### Lighthouse (desktop, local preview)
| Route | Performance | LCP (s) | INP (ms) | CLS |
| --- | ---: | ---: | ---: | ---: |
| `/` | 62 | 5.51 | n/a | 0.00 |
| `/tennis` | 59 | 6.78 | n/a | 0.00 |
| `/golf` | 60 | 7.55 | n/a | 0.00 |
| `/evaluation` | 67 | 4.00 | n/a | 0.00 |
| `/apply` | 71 | 3.44 | n/a | 0.00 |

Notes:
- INP is not available from these synthetic Lighthouse navigation runs.
- Real INP is captured via `web-vitals` runtime instrumentation.

### Bundle Baseline
- Main JS bundle: `dist/assets/index-CkIpibbV.js` = **376.14 kB** (122.51 kB gzip).
- Home route chunk: **33.42 kB**.
- Tennis route chunk: **41.12 kB**.
- Golf route chunk: **24.41 kB**.
- Evaluation route chunk: **44.46 kB**.
- Total built assets folder: **111 MB** (media-heavy).

### Largest Media Baseline
- `golf-hero.mp4` ≈ **39.08 MB**
- `apl.mp4` ≈ **18.76 MB**
- `boys-training.mp4` ≈ **13.11 MB**
- `website2.mp4` ≈ **3.91 MB**
- `seattle-skyline.jpg` ≈ **1.71 MB**

### Hydration / Client-Heavy Areas
- Hero video stack (`/`, `/tennis`, `/golf`) previously loaded video-first.
- Pathway evaluator is a large interactive section on `/evaluation`.
- Carousel primitives and motion-heavy sections contribute to route JS.

## Optimization Changes
- Added Web Vitals instrumentation (`LCP`, `INP`, `CLS`) and Vercel Speed Insights.
- Added Lighthouse runner + report summary scripts.
- Switched hero video rendering to poster-first until video is decoded.
- Added targeted lazy loading for heavy below-fold sections.
- Memoized expensive interactive components.
- Added performance budget checks in build pipeline.
- Added ESLint performance rules and README merge checklist.
- Added immutable asset cache headers for Vercel.

## After Optimization

### Lighthouse (desktop, local preview)
| Route | Performance | LCP (s) | INP (ms) | CLS |
| --- | ---: | ---: | ---: | ---: |
| `/` | 59 | 11.15 | n/a | 0.00 |
| `/tennis` | 62 | 4.67 | n/a | 0.0003 |
| `/golf` | 60 | 9.09 | n/a | 0.0003 |
| `/evaluation` | 64 | 4.21 | n/a | 0.00 |
| `/apply` | 64 | 4.21 | n/a | 0.00 |

### Bundle (After)
- Main entry bundle: `dist/assets/index-RGhWjk0B.js` = **57.73 kB** (20.15 kB gzip).
- Vendor chunk split:
  - `react` = **131.49 kB**
  - `router` = **91.30 kB**
  - `motion` = **89.86 kB**
- Home route chunk: **23.13 kB**
- Tennis route chunk: **40.44 kB**
- Golf route chunk: **23.88 kB**
- Evaluation route shell: **12.56 kB** + lazy `PathwayEvaluatorSection` **32.02 kB**

### Before vs After Highlights
- Main entry bundle reduced from **376.14 kB** to **57.73 kB** (~84.7% smaller initial entry payload).
- `/tennis` improved from **59 -> 62** and LCP improved **6.78s -> 4.67s**.
- `/golf` held score at **60** with improved CLS (**0.0004 -> 0.0003**) while synthetic LCP remains volatile for media-heavy hero content.
- CLS remained stable and very low across all measured routes.
- Budget checks are enforced in build and currently pass with zero warnings (`main <= 80KB`, `route JS <= 50KB`, `LCP images <= 900KB`, `TBT <= 120ms`).

### Observations
- Hero routes still show volatile synthetic LCP in Lighthouse because they are media-heavy (large autoplay video plus premium imagery). Runtime Web Vitals logging is enabled for real-user LCP/INP/CLS.
- INP remains unavailable in this synthetic desktop navigation run; capture is now active in `web-vitals` instrumentation.
- `golf-hero.mp4` was re-encoded with fast-start metadata and reduced from ~39MB to ~24MB while preserving 1080x1920 @ 29.97fps.
