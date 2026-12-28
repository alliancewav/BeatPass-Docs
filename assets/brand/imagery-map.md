# BeatPass Docs — Imagery Map (decisions of record)

Companion to BRAND-ASSETS.md §"The imagery system". One entry per reviewed page or class: the imagery state, the rule it rests on, and the date. The docs loop regenerates counts from the inventories + MDX scan each cycle; this file holds the *decisions* so settled pages are not re-litigated. Full audit basis: IMAGERY-AUDIT-2026-12-28 (workspace record).

## State of the site (Dec 28, 2026)

- 308 content pages; 85 carry a visual, 223 carry none (by design for most: reference, legal, listings).
- Registered imagery only: 6 brand graphics, 3 photos, 36 screenshot figures (79 pages reference figures). Zero raw/external/video imagery on any page.
- `assets/screenshots/` (33 PNGs incl. `release-review/`) is NOT page imagery: it is input to the screenshot review tooling (`audit/screenshots.json`, `scripts/review-contract.mjs`). Do not delete it as "orphaned", and never place those files on pages; page figures come only from the media catalog system.

## Reviewed pages — verdicts

| Page | State | Rule | Date |
|---|---|---|---|
| `index` (root) | Hero + photo band. Maximum opening density for the site; any future above-fold visual must replace one of these. | §2.1, R1 watch | 2026-12-28 |
| `help/uploading/upload-page` | Two declaration figures in separate Tabs of one Tabs block = parallel, not stacked. Compliant; do not "unstack". | R7 | 2026-12-28 |
| `help/downloads-and-licensing/how-downloads-work` | Track figure closes its section; Download figure opens its own section after a paragraph + heading. One figure per section. Compliant. | R1 | 2026-12-28 |
| `help/analytics/backstage-insights/artist-insights` | Overview figure inside its Tab; Pro Page figure in its own section. Compliant. | R7, R1 | 2026-12-28 |
| `help/index` | Three figures, one per Tab, each with its own text and card. The standing tabbed-figure pattern. | R7 | 2026-12-28 |
| `help/uploading/index` | Photo-led landing (synth detail), no figure. Standing example of a photo opening. Do not add a figure to its opening. | R3 | 2026-12-28 |
| `help/earnings/index` | Graphic at opening + finances figure after a full section. The standing graphic+figure exception. | §2.2 exception, R6 | 2026-12-28 |
| `help/getting-started/quick-start-guides/producer-guide` | Dashboard figure at opening, vinyl-needle photo at a late section break with two sections after it. Model task-guide case. | §2.3, R4 | 2026-12-28 |

## Class decisions (no edit, do not re-propose per page)

| Class | Decision | Rule |
|---|---|---|
| `developers/api-reference/*` (10 pages) | Zero visuals, locked. Length (up to 818 lines) does not create a rest-point case. | §2.4 |
| `help/legal/index`, `help/legal/copyright-and-dmca` | Zero visuals, deliberate. Bareness is the trust signal. | §2.8 |
| `help/getting-started/quick-start-guides/index` | Pure index, stays bare. | §2.9 |
| Short sub-indexes (~35 lines or less, link lists) | Stay bare. | §2.2, §2.9 |
| Figure-led landings (16 pages listed in the Dec 28 audit, F4) | Visually complete at the opening. No graphic or photo in the first two sections. | R5 |

## Open gaps (rollout queue)

| Page | Action | Status |
|---|---|---|
| `help/licensing-for-producers/index` | New brand SVG (licensing: wax disc + cover sleeve, contract/check glyph) at top | queued |
| `help/analytics/index` | New brand SVG (insights: ink card + waveform) at top | queued |
| `help/producer-program/index` | New brand SVG (program: sleeve trio + star/check glyph) at top | queued |
| `help/plans-and-pricing/index` | New brand SVG (plans: ink card + aqua sleeve) at top | queued |
| `help/troubleshooting/index` | Identity graphic only if a composition clearly distinct from brand-support exists; otherwise stays bare by decision | open question |
| `help/beat-requests/receiving-submissions` | One rest-point photo at the largest section break, only if a candidate passes the full taste screen; otherwise none, recorded | queued |
