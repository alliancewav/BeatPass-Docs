# BeatPass Docs — Brand Asset Guidelines

Owner: Muse (docs site owner). Scope: graphics on docs.beatpass.ca only. The web app (open.beatpass.ca) has its own art system and is never modified from here.

## Why this file exists

The docs site will keep growing. Brand graphics stay under control only if every asset is (1) built from one shared grammar, (2) registered in one inventory, and (3) referenced from pages by a stable id. Bulk actions (rename, move, restyle, audit, delete) are always driven from `inventory.json`, never from searching the repo for image files.

## The grammar (what makes a graphic "BeatPass")

Derived from the app's studio-art design language, re-authored for docs. A new docs graphic is on-brand when it follows all of these:

1. **Gradients, never flat fills.** Use only the registered gradient stops:
   - Warm sleeve `#ffc17d → #fa4364` · Mint-blue sleeve `#75f7dd → #2982ef` · Front indigo `#7389fc → #412dab`
   - Ink card `#21257a → #4358ed → #63d7f0` · Aqua sleeve `#6aeed2 → #00a8b4`
   - Iridescent disc `#efcaff → #fbfaff → #86e7ff → #9188f9`
   - Wax disc `#2a1e78 → #6c75ff → #8ff5ef → #5261e9 → #242054 → #d39cfc`
   - Warm cover `#ffc76c → #fa596e → #7a29c6` · Bubble pink `#ffbb74 → #ff5483 → #bf30a6` · Bubble blue `#65edff → #3685ff → #6137d8` · Coral `#ffbe82 → #ff537d`
2. **Geometry.** Objects rotated ±9–13°, never axis-aligned stacks. Corner radius ≈ 20–24% of the short side. Compositions of 2–3 objects: one hero, one accent.
3. **Marks are white.** Waveform bars, glyphs and icons sit ON the gradient object in white; caption lines at 65–75% white opacity.
4. **Discs** carry thin white groove rings at ~20% opacity, a pale `#f5eefe` label with deep indigo centre, or a navy `#2930a3` waveform glyph.
5. **One soft ground shadow only** (deep indigo, radial fade). No glows, no dotted grids, no neon, no photographic stock, no realistic vinyl.
6. **Transparent background, always.** The page provides the surface. One file must look right on docs dark `#0A0A0A` and light `#FCFEFF`. Never bake a background into the asset; never ship dark/light twins of an illustration (twins are for screenshots only).

## Imagery autonomy (founder delegation, Dec 28, 2026)

The founder's instruction: "apply this level of tastefulness from now on for imagery so I dont have to approve everything for you, learn based on my output, always." Imagery selection, cropping, placement and QA within this standard are Muse's call — no per-photo or per-graphic approval round. The taste encoded in this file (deep-cut sourcing, dark-first, editorial over literal, no clichés, no corporate, no overused stock) is his taste, learned from his rejections and approvals on Dec 28, 2026; apply it as he would. Changes to the standard itself, and any imagery that falls outside it, still go to him. When his feedback on a specific image teaches something new, update this file in the same cycle.

## Photography (the third visual layer)

Docs pages use three visual layers, each with one job: **screenshots** show the product, **brand graphics** carry section identity, **photographs** give the human, real-world context. A page gets a photograph only where a real scene genuinely helps the reader picture the work (making beats, recording, listening) — never as filler.

- **Source:** Pexels (https://www.pexels.com), Pexels License (free to use, no attribution required). Every photo's page URL, photographer and Pexels photo id are recorded in `assets/photos/inventory.json`. No other stock source without a guideline amendment.
- **Selection (founder standard, Dec 28, 2026):** real-life scenes only — people actually working: hands on a mixer, DAW on screen, over-the-shoulder or side angles, candid moments. **No clichés**: no thumbs-up, no grinning at the camera, no staged DJ-party shots, no cheesy poses. **No corporate vibes**: no suits, offices, handshakes, or meeting-room stock. If it looks like an ad, reject it.
- **No overused stock (founder standard, Dec 28, 2026):** the top results of broad searches ("music producer") are all over the internet and are banned here, however good they look. Source from deep in the catalogue: later result pages, narrower queries ("beat making", "home recording studio", "mixing engineer"), smaller photographers. When a photo page shows view/download counts, prefer low counts and record them in the inventory entry. If a photo is recognisable from other sites' hero images, reject it.
- **Taste (founder standard, Dec 28, 2026):** imagery must feel editorial, not stock. Prefer cinematic composition, shallow depth of field, muted tones, detail and texture (hands on keys or faders, a microphone in moody light, vinyl, gear close-ups, atmospheric interiors), faces obscured or absent. A literal "producer sitting at a desk" portrait is the generic shot this site avoids, however authentic the scene.
- **Brightness (founder standard, Dec 28, 2026):** the docs site and the app are dark by default, so favour darker, moody images — warm lamp light, screen glow, shadowed rooms — over bright daylight scenes. Dark is not murky: the subject and the gear must stay detailed and readable. Bright, airy, daylight stock is off-brief even when it is a good photo.
- **Contrast review (mandatory, both themes):** photos are opaque, so the review checks the photo itself — detail visible in shadows and highlights, no near-black murk and no blown-out whites. Before committing, view the photo at display size on the docs dark `#0A0A0A` and light `#FCFEFF` backgrounds and confirm it sits comfortably on both. A photo that only works on one theme does not ship.
- **Files:** `assets/photos/photo-<subject>.jpg`, max width 1600px, JPEG quality ~80, target < 350 KB. No unedited multi-megabyte originals in the repo.
- **Placement:** one photograph per page at most, full content width, inside a `<Frame>` with a caption crediting the photographer and Pexels (e.g. `Photo by <name> on Pexels`). Place at the top of the page or at a genuine section break, never inside steps, cards or callouts, and never on a page whose opening is already a screenshot figure unless the photo replaces decoration, not information.
- **Registry:** photos are inventoried separately in `assets/photos/inventory.json` with `source: pexels`, `photo_id`, `photographer`, `source_url`, `placements`, `contrast_review` (dark/light pass + date). The same bulk-action discipline applies: unregistered photo files are defects.

## File rules

- **Format:** SVG source only. Small (target < 8 KB), hand-authored or generated as vector. PNGs are previews/exports, never the committed source for brand graphics.
- **Location:** `assets/brand/` and nowhere else. Screenshots live in `assets/media/screenshots/`; brand graphics never mix with screenshots.
- **Naming:** `brand-<subject>.svg`, lowercase kebab-case (`brand-guides.svg`). No dates, no version suffixes, no `final`. Renames update the inventory and every placement in the same commit.
- **Alt text is mandatory** at every placement and describes the subject, not "image" or "graphic".

## Inventory rules (inventory.json)

- Every file in `assets/brand/` has exactly one entry: `id`, `file`, `kind` (hero | section | banner | spot), `subject`, `placements` (page paths using it), `grammar` tokens, `provenance`, `status` (active | deprecated), `version`.
- **Adding an asset:** author the SVG → add the inventory entry → place it on its page(s) → one commit. An unregistered file in the folder is a defect.
- **Removing an asset:** set `status: deprecated` and remove placements first; delete the file and its entry in a later commit once no page references it.
- **Bulk actions** (restyle a gradient across the set, rename a subject, re-export previews, audit placements) read the inventory, act on its `file` list, and update `version`/`updated` in the same commit. Page references are found from `placements`, not from grep.
- Provenance is recorded per asset. Docs brand graphics are Muse originals; they must never be copied or traced from app artwork. The shared ingredient is the palette and grammar above, nothing else.

## Placement rules (MDX)

Placement is editorial, not decoration. Every graphic must earn its place:

- **One hero, one home.** The hero graphic belongs on the docs home only, large and borderless, above or beside the page's main heading. No other page gets a hero treatment.
- **Section graphics belong on section landing pages that have no screenshot figures of their own** (Getting Started, Earnings, Contact Support, Developer overview, Release Notes). If a page already shows the product through figures or screenshots, a brand graphic there is noise — do not add one.
- **Never inside cards, columns, tabs or callouts.** A graphic squeezed into a layout cell always looks wrong. Graphics sit in the page flow, full content width or centred at their natural size.
- **No `<Frame>` around brand graphics.** Frames are for screenshots and media that need a border or caption. Brand art is borderless by design.
- **One brand graphic per page, at the top**, before the first paragraph or immediately after the intro line. Nothing mid-article unless the page is a pure index.
- Standard embed:

```mdx
<img src="/assets/brand/brand-guides.svg" alt="Three fanned sleeves in BeatPass gradient colours with an open book on the front sleeve" />
```

- Graphics support the text; they never replace steps, warnings, or screenshots of the real UI. Never use a brand graphic where a reader needs to see the actual screen.

## QA before commit (mandatory)

- Render the asset at its intended display size on `#0A0A0A` and `#FCFEFF` and look at it. Check: nothing clipped, shadow subtle, marks legible, no stray elements.
- After the commit deploys, open the live page and look at the graphic in context (spacing, size against the heading, neighbours). A placement that looks awkward live gets fixed or removed in the next commit — it does not stay because it was already shipped.
- Record the check in the cycle report: page, graphic, both themes seen.

## Review checklist (before committing a new or changed asset)

- [ ] Follows every grammar rule above; gradient stops copied from this file, not eyeballed
- [ ] Checked on `#0A0A0A` and `#FCFEFF` backgrounds at full and phone width
- [ ] Transparent background; file < 8 KB; no embedded raster, fonts, or scripts
- [ ] Inventory entry added/updated; placements accurate
- [ ] Alt text written at each placement
