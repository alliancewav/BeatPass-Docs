# BeatPass Docs — Imagery Map (decisions of record)

Companion to BRAND-ASSETS.md §"The imagery system". One entry per reviewed page or class: the imagery state, the rule it rests on, and the date. The docs loop regenerates counts from the inventories + MDX scan each cycle; this file holds the *decisions* so settled pages are not re-litigated. Full audit basis: IMAGERY-AUDIT-2026-12-28 (workspace record).

## State of the site (Dec 28, 2026)

- 308 content pages; 85 carry a visual, 223 carry none (by design for most: reference, legal, listings).
- Registered imagery only: 10 brand graphics, 3 photos, 36 screenshot figures (79 pages reference figures). Zero raw/external/video imagery on any page.
- `assets/screenshots/` (33 PNGs incl. `release-review/`) is NOT page imagery: it is input to the screenshot review tooling (`audit/screenshots.json`, `scripts/review-contract.mjs`). Do not delete it as "orphaned", and never place those files on pages; page figures come only from the media catalog system.

## Founder-directed evolution (Dec 29, 2026, 10:20 EST) — achievements wiki + artwork taste ruling

The founder directed that every achievement be documented like a game wiki, and ruled that the official artwork was thrown around with no thought or taste. Applied as follows (rules written into BRAND-ASSETS.md §Achievement artwork):

- **The catalog is now a wiki:** a summary table (40px thumbnails) plus one full entry per achievement (144px artwork in its own entry only, the app's own description, a verified how-to-unlock, and group/kind/counts details). Entries are verified against the app's `config/achievements.php` definitions and `achievement-copy.ts` UI copy (42/42 identical); the verified data sheet lives in the goal workspace (`achievements-wiki/DATA-SHEET.md`).
- **Artwork has two homes only:** its wiki entry and the summary table. The decorative strips on `help/gamification/achievements/index` (6 images, "A few favourites") and `help/gamification/progress-page` (4 images) were removed the same day; inventory placements for all 42 images now list the catalog only.
- **Cross-links are text/cards, never artwork:** six feeder guides (beat requests for producers, collaborations, complete-metadata-xp, genres-and-tags, pro-page, profile-elements) gained Related cards or links into the wiki anchors.
- **Loop integration:** achievement definitions (`config/achievements.php`, `achievement-copy.ts`) joined the docs loop's per-cycle diff alongside en.json, so a changed achievement updates its wiki entry in the same cycle.

## Founder-directed evolution (Dec 28, 2026, 17:32 EST) — decoration pass

The founder directed the site to feel "less technical and more vibrant" through branding visual elements, with decoration done "properly" — high quality, scalable, maintained. Applied as follows (rules written into BRAND-ASSETS.md §Decoration):

- **Decoration is now a layer with a job (Warm)**, delivered by a fixed kit: 11 spot graphics + 1 waveform band, hand-authored in the grammar, registered in the inventory. Guide (leaf) pages may now carry the fitting kit spot — the former A12 leaf ban and the L5 "no visual" default are superseded for pages where a kit element honestly matches the subject.
- **Still binding:** one job per visual; no two visuals doing the same job; figure-led openings still win (spot moves to a later break or is omitted); no decoration in a final section; nothing inside Frames/cards/columns/tabs/callouts; legal pages and API reference stay plain; QA gate and registration discipline unchanged.
- **Colour coding** is now a written convention: section accent families via the kit, callout colours keep fixed semantics site-wide.
- **Achievements exception (founder, same message):** the achievements guides may use the REAL app achievement artwork. 42 glass achievement WebPs (256px) copied from the app repo's `achievements-glass-v2` set into `assets/brand/achievements/`, registered with kind `achievement`. This exception covers achievement artwork only.
- **Screenshots are out of scope** for this pass: the blocked captures wait for another time; nothing here attempts recapture.

## Founder-directed evolution (Dec 28, 2026, 16:00 EST)

The founder directed a richer visual presence: "every page and guide must feel alive and delightful, no walls of text and dead UI. Focus the use of imagery in the index pages and use graphics assets globally to complement the mintlify components beautifully." Applied as follows:

- **Index/landing pages:** the §2.2 either/or ceiling is relaxed — a section landing may open with its brand graphic even when a screenshot figure appears later on the page, provided the figure is not in the opening screen and R1 spacing (a full section of text/structure between them) holds. Tabbed figures (R7) count as later-page visuals for this test, not as opening competition.
- **Leaf task pages:** restraint unchanged — screenshots lead, graphics stay on landings (A12 stands), photos only under the §2.3 length/break test.
- **Unchanged:** no graphics inside Frames/cards/columns/tabs/callouts (A6), no two visuals doing the same job (A2), no graphic plus photo on one page (R8), no decorative visual in a final section (R4), brand grammar and photo taste standard.
- New section-identity graphics are authorised for permanent nav sections that lack one, where a composition clearly distinct from every existing asset exists (§6.1 otherwise unchanged).

## Reviewed pages — verdicts

| Page | State | Rule | Date |
|---|---|---|---|
| `help/gamification/achievements/catalog` | The achievement wiki: summary table (40px thumbnails) + 42 full entries (144px artwork, one per achievement, inside its own entry only). Replaced the 42-card "Meet the artwork" gallery on Dec 29, 2026. | Founder ruling 2026-12-29 | 2026-12-29 |
| `help/gamification/achievements/index` | No achievement artwork: the 6-image "A few favourites" strip was removed Dec 29, 2026. The gallery and goal screenshots stay — they depict the reader's own collection UI, one home each. The rarity legend is now a designed panel (`.bp-legend`) in "Rarity and status" instead of a bare row of pills. | Founder ruling 2026-12-29 | 2026-12-29 |
| `help/gamification/progress-page` | No achievement artwork: the 4-image strip was removed Dec 29, 2026; the page links the wiki in words. Progress figure unchanged. Dec 29, 2026 (sibling visual pass): a brand-spot-target spot (goals family — the page is about choosing your next goal) now sits at the section break before "New producer accounts", per the figure-led decoration rule; colour comes from the kit, never from achievement artwork. | Founder ruling 2026-12-29; Evolution 2026-12-29 | 2026-12-29 |
| `index` (root) | Photo hero — the page's only visual, and its primary one. The studio-corner photo, framed with its credit caption, sits at the opening after the intro paragraph at full content width; destination cards, quick-start Steps, audience Tabs and the support card follow in that order. The brand-hero graphic was removed from the page Dec 28, 2026 under the founder's hierarchy ruling ("the hero image should be the actual imagery and not the graphics asset; graphics must remain secondary to the stock imagery"): any on-page placement for the graphic either competed with the photo or broke R8 (no graphic + photo on one page), so it now sits unplaced in the brand inventory. This supersedes the earlier same-day layout (graphic hero at a centred 30rem measure, photo as a mid-page band after the Steps). | §2.1, L6, R8 | 2026-12-28 |
| `release-notes/index` | Brand banner at the opening: brand-changelog, three stacked release cards in indigo fading downward with one warm accent dot. Founder rejected the original waveform banner Dec 28, 2026 and chose this Release cards design from three prepared options; the waveform concept is retired for this page, do not re-propose it. | Founder ruling 2026-12-28 | 2026-12-28 |
| `help/uploading/upload-page` | Two declaration figures in separate Tabs of one Tabs block = parallel, not stacked. Compliant; do not "unstack". | R7 | 2026-12-28 |
| `help/downloads-and-licensing/how-downloads-work` | Track figure closes its section; Download figure opens its own section after a paragraph + heading. One figure per section. Compliant. | R1 | 2026-12-28 |
| `help/analytics/backstage-insights/artist-insights` | Overview figure inside its Tab; Pro Page figure in its own section. Compliant. | R7, R1 | 2026-12-28 |
| `help/index` | Three figures, one per Tab, each with its own text and card. The standing tabbed-figure pattern. | R7 | 2026-12-28 |
| `help/uploading/index` | Photo-led landing (synth detail), no figure. Standing example of a photo opening. Do not add a figure to its opening. | R3 | 2026-12-28 |
| `help/earnings/index` | Graphic at opening + finances figure after a full section. The standing graphic+figure exception. | §2.2 exception, R6 | 2026-12-28 |
| `help/beat-requests/index` | New brand-requests graphic at the opening; the requests figure sits inside the second Tab, a full Tabs block and two sections later. Best Practices prose pair converted to two side-by-side cards. | Evolution 2026-12-28, R1, R7 | 2026-12-28 |
| `help/billing/index` | New brand-billing graphic at the opening; the billing figure sits inside the "Active paid plan" Tab, two sections later. Rest of the page already card/tab structured. | Evolution 2026-12-28, R1, R7 | 2026-12-28 |
| `help/gamification/index` | New brand-progress graphic (achievement medal) at the opening; the progress figure sits mid-page under its own heading, a full card section later. Dec 29, 2026 (sibling visual pass): a rarity legend panel (`.bp-legend`, four tier chips + collection count + catalog links) sits after the Main Areas cards. Dec 29, 2026 (detail sweep): the graphic itself was rebalanced (brand-progress v2 — group centred, shadow aligned, disc–sleeve overlap increased) and bare brand graphics are now centred by a `style.css` figure rule (the platform figure left-aligned it 185px off centre); verified by measurement + captures in both themes. | Evolution 2026-12-28, R1; Evolution 2026-12-29 | 2026-12-29 |
| `help/gamification/xp-system/index` | Progress figure leads (the real level card). Dec 29, 2026 (sibling visual pass): the brand-spot-star spot sits at the first genuine section break after the second section, before "Where XP appears", per the figure-led decoration rule. | Evolution 2026-12-29 | 2026-12-29 |
| `help/troubleshooting/index` | Was the site's one bare landing (cards + accordions, no visual). New brand-troubleshooting graphic at the opening; no figure on the page to compete with it. | Evolution 2026-12-28, §6.1 | 2026-12-28 |
| `help/getting-started/quick-start-guides/producer-guide` | Dashboard figure at opening, vinyl-needle photo at a late section break with two sections after it. Model task-guide case. | §2.3, R4 | 2026-12-28 |

## Class decisions (no edit, do not re-propose per page)

| Class | Decision | Rule |
|---|---|---|
| `developers/api-reference/*` (10 pages) | Zero visuals, locked. Length (up to 818 lines) does not create a rest-point case. | §2.4 |
| All prose tables, site-wide | Designed panel treatment via the platform's `--docs-table-*` variables (frame, tinted small-cap header, zebra, hover, 16px edge inset). Structure/typography, not imagery; the achievements catalog table is excluded by its generated markup and verified unchanged by measurement. | BRAND-ASSETS §Site-wide designed components, 2026-12-29 |
| Section landings, all tabs | No imagery added in the sitewide visual pass: graphic-led landings keep their section graphic, figure-led landings (F4 list) are complete at the opening. The pass's life came from components (tables, step markers, card hover), not visuals. | F4, R5/R6, 2026-12-29 |
| `help/legal/index`, `help/legal/copyright-and-dmca` | Zero visuals, deliberate. Bareness is the trust signal. | §2.8 |
| `help/getting-started/quick-start-guides/index` | Pure index, stays bare. | §2.9 |
| Short sub-indexes (~35 lines or less, link lists) | Stay bare. | §2.2, §2.9 |
| Figure-led landings (16 pages listed in the Dec 28 audit, F4) | Visually complete at the opening. No graphic or photo in the first two sections. | R5 |

## Open gaps (rollout queue)

| Page | Action | Status |
|---|---|---|
| `help/licensing-for-producers/index` | brand-licensing placed at top | done 2026-12-28 |
| `help/analytics/index` | brand-analytics placed at top | done 2026-12-28 |
| `help/producer-program/index` | brand-program placed at top | done 2026-12-28 |
| `help/plans-and-pricing/index` | brand-plans placed at top | done 2026-12-28 |
| `help/troubleshooting/index` | brand-troubleshooting placed at top (circular recovery arrows on an ink card — a reload/recover subject, clearly distinct from brand-support's chat bubbles; a wrench composition was attempted first and rejected at QA as illegible) | done 2026-12-28 |
| `help/beat-requests/receiving-submissions` | Rest-point photo attempted Dec 28, 2026 (imagery-polish pass): two search rounds, three candidates inspected in full. None passed the taste screen — 5872834 (blown-out ring lamp, murky subject) and 17263154 (bright daylight product flat-lay) logged as rejected in the photo inventory; the third family (literal listening portraits) is off-brief by rule. Page ships no photo; its Steps/callout/accordion structure carries it. Do not re-attempt without a materially new candidate pool. | closed — no photo |
