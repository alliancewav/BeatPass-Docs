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
