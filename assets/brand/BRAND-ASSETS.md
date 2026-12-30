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

## The logo and the favicon (real mark only)

The BeatPass logo is a real brand asset. It is never redrawn, simplified, re-created or replaced with an invented mark, in any context, including the favicon. Only the official artwork files are ever used, resized or converted without alteration.

**Current identity (founder-directed, Dec 28, 2026):** the docs site carries the refreshed BeatPass identity — the single-colour Obsidian `#070B14` / White mark and wide lockup (emblem + BEATPASS™ wordmark) from the Dec 28, 2026 brand identity package (`~/workspace/beatpass-brand-identity/`). The package files are the source of truth; the founder's supplied masters are `logo-mark-beatpass.svg` (standalone mark) and `black-wide-logo-full-beatpass.svg` (wide lockup). Site wiring: `docs.json` logo `light` = `assets/logo/light.svg` (package `BeatPass_Wide_Lockup_Obsidian.svg`) and `dark` = `assets/logo/dark.svg` (package `BeatPass_Wide_Lockup_White.svg`); on mobile widths the header logo swaps to the standalone mark (`assets/logo/mark-light.svg` / `mark-dark.svg`, the package Mark Obsidian/White files) via the delimited logo section at the end of `style.css`, since Mintlify has no mobile logo variant. The favicon is the package's new-mark artwork: `favicon.png` is the package `favicon_512x512.png` (full-bleed Obsidian, White mark), from which Mintlify generates its served sizes, and the package `favicon.ico` (whose 16/32 frames are the small-size-optimised tight renders) is committed at the repo root. This supersedes the previous blue-gradient mark on the docs site only, by the founder's direct instruction; the blog and app logos are separate decisions. (History: earlier on Dec 28, 2026 a cleanup replaced the oversized original favicon with a hand-drawn substitute mark; the founder flagged it and the real mark was restored the same day. That no-substitute rule still stands — the change recorded here is a switch to the founder's own new official artwork, not a redraw.)

## Corner radius / concentric roundness (site-wide, Dec 28, 2026)

The docs use the web app's radius language so moving between the app and the docs feels like one ecosystem. The app's theme tokens are only the base layer (`--be-button-radius: 8px`, `--be-input-radius: 8px`, `--be-panel-radius: 12px`). Its component CSS renders a layered system: workspace groups at 20px with rows at 16px, the navigation panel at 20px with links at 8px, the toolbar frame at 24px with inner chrome at 18px, player and queue panels at 24px, the tab dock at 32px with the current tab at 28px, sheets at 36px on their top corners, menus at 12px (20px for the account menu), input fields at a 12px field curve despite the 8px base token, and media grid cards at 16px with artwork at 12px or full round. Inner radii are derived by subtracting the actual inset, not by stepping down a generic scale. Panel-scale app surfaces also use continuous corners (`corner-shape: superellipse(1.4)`) where the browser supports them; matching the radius numbers with plain circular arcs still reads sharper than the app.

Mintlify V2 derives its corner scale from one base token, `--mint-border-radius`, plus its box tokens. The docs set the base to the app's shared small-control radius, pin standalone panels to the panel radius, cards to the app's media-card container radius, and frames to the group curve, and apply the app's superellipse corner shape to panel-scale surfaces under `@supports`. Implementation: `style.css`, section "BeatPass concentric radius system" (the `--bp-radius-*` variables at the top of that section are the single source of truth). Known Mintlify limits: its single base token also drives the search trigger, so the app's separate 12px field curve and pill-shaped header actions cannot be split out without unsupported selectors; Mintlify's borderless tab and step variants stay at 0 by design (rule below).

| Docs token (style.css) | Value | App equivalent | Renders on |
| --- | --- | --- | --- |
| `--mint-border-radius` (base) | 8px | generic button radius; navigation link radius | buttons, search trigger, sidebar items, chips, small controls |
| `--corner-box-6` | 12px | panel radius | standalone panels, accordions, tables |
| `--corner-box-8` (`--card-radius`) | 16px | media grid card container | cards, step items; an element inset inside derives to 12px, the app's artwork radius inside a 16px card |
| `--corner-box-10` | 20px | group curve | frames; the framed image inside derives to 16px (20 − 4 inset) |
| `--corner-8` | 12px | panel radius | tab list container |

Rules for the docs loop:

- Never set ad-hoc radii in page MDX or per-component overrides; change the tokens in `style.css` only.
- Tabs and steps render borderless in the V2 theme (underline tab bar, numbered rows), so their radius variables compute to 0 on those instances by design; the visible boxes are the tab panel and step content, which carry the card radius. Do not force radii onto the borderless variants.
- If the app's theme tokens or component surface radii change, update this table and the `style.css` tokens in the same cycle.
- The docs home hero is the framed studio photograph (visual hierarchy rule, below); its frame carries the `--corner-box-10` group radius above and there is no page-level hero override in CSS. The former `.bp-hero` measure for the brand-hero graphic was removed from `style.css` on Dec 28, 2026, with the graphic's hero placement.

## Glass and floating surfaces (site-wide, Dec 28, 2026)

The app's floating chrome is glass, and the docs' floating surfaces now speak the same language. The app's recipes, from its component CSS: the desktop nav and player are frosted chrome at paper 0.58 (light) / 0.66 (dark) under `blur(23px) saturate(145%)`, with an inset top highlight and a soft drop shadow; the mobile tab dock keeps a paper/95 floor under `saturate(1.7) blur(18px)`; the mobile search pill is paper 0.87 under `blur(20px)`; overlay surfaces use a paper 0.88 token. Every app glass surface carries the same fallbacks: solid paper where backdrop-filter is unsupported, and solid paper with no filter under `prefers-reduced-transparency`. The docs apply the recipes in `style.css` to the surfaces the repo owns or can reach through Mintlify V2's documented hooks. **Exact per-surface mapping (founder directive, Dec 28, 2026 — the app's own values, not adapted values; this supersedes the adapted numbers used earlier the same day):** desktop header = the app's frosted chrome recipe exactly (paper 0.58 light / 0.66 dark, `blur(23px) saturate(145%)`); mobile floating header, phone-nav card and page-bar = the mobile dock recipe exactly (paper/95, `saturate(1.7) blur(18px)`, inset highlight white/.16); search entry pill = the app's search pill recipe exactly (paper 0.87 in both themes, `blur(20px)`, no saturation step — the app's search control declares blur only); search palette = the app's overlay glass token (paper 0.88 in BOTH themes) under the frosted-chrome filter; consent notice and reopen chip = glass by design decision at the frosted chrome recipe exactly (0.58 / 0.66, `blur(23px) saturate(145%)`) over the docs' own panel tones, because the app's cookie notice itself is solid paper — if the consent ever goes solid, it matches the app outright. The docs' page tones (#FCFEFF light, #0A0A0A dark) stand in for the app's paper token. The navbar primary CTA carries the app's pill shape (9999px), matching its chrome actions.

The consent choices follow the app's own cookie notice exactly: Refuse and Accept are equal flat pills (foreground 8% fill, 14% border, 13% hover, 44px minimum height) and Cancel is a quiet borderless row. Equal prominence is the app's deliberate consent design; do not "fix" it into a primary-filled Accept. The docs have no player, so there is no docs analogue of the morphing bottom player bar; nothing player-shaped is to be invented for the docs.

**Painted-element diagnosis (Dec 28, 2026, from the rendered markup, the platform stylesheet and the search-modal bundle):** both platform surfaces paint on the hook elements themselves, not on inner wrappers. The sticky bar is the `<header data-layout-item="header">` element, painted by its `bg-surface-main-surface-0` utility (`background-color: var(--surface-main-surface-0)`, in the platform's `@layer utilities`); no child paints the bar (the navbar and tabs children carry only borders, and the other `bg-*` classes inside the header belong to small controls). The search palette is the `[data-component-item="command-popup"]` element, painted by its `bg-surface-main-surface-sunken-1` utility; the platform stylesheet carries no `command-popup` rules of its own, its parent `[data-component-item="command-viewport"]` is a fixed full-screen container with no background, and no child covers the surface (`command-content` is transparent; the search input keeps its own surface-1 field background by design). The glass rules in `style.css` are therefore anchored to those exact elements with reinforced specificity — `header[data-layout-item="header"]` for the bar, `[data-component-item="command-viewport"] [data-component-item="command-popup"]` for the palette — so the translucent tone and backdrop filter replace the opaque utility colour under any cascade-layer or order assumption. The first live check of the original plain-hook selectors ran while the Mintlify deploy was still rolling out (the custom CSS the origin served changed between two fetches minutes apart), so its "inert" reading is not conclusive for the current rules; a live-browser re-check of the reinforced rules is still owed. Fragility note: the anchors are the documented data hooks plus the semantic `header` element and the palette's viewport parent — no hashed classes are used; the utility class names above are recorded only as diagnosis, not as selectors.

Rules for the docs loop:

- Glass values live in `style.css` only (the consent section and the "App glass for the platform chrome" section). If the app's material values change, update both sections and this summary in the same cycle.
- Platform-chrome glass rules must stay anchored to the elements that actually paint (see the painted-element diagnosis above): the header element itself and the command-popup element itself. Do not move the glass to a child or a wrapper, and do not drop the reinforced selectors back to the plain hooks without a rendered-DOM reason.
- Theme version 2 renders `[data-layout-item]` / `[data-component-item]` hooks, not the V1 layout IDs (`#navbar`, `#sidebar`, `#content-area`, `#header`, `#footer`). Region rules in `style.css` carry both selector forms; new platform-chrome rules must use the V2 hooks. A V1-only selector on the V2 theme matches nothing.
- Platform surfaces the repo CSS cannot reach stay platform-styled; document the gap here rather than forcing fragile selectors.

**Addendum (Dec 28, 2026, founder directives on mobile, search and motion):**

- **Mobile consent control is an icon button.** Below 48rem the reopen control is a 44px circular glass button with a shield glyph in `currentColor` (mask technique, so it follows the theme foreground). Its text is collapsed with `font-size: 0`, never removed: the accessible name stays "Privacy preferences". Desktop keeps the text chip. Do not restore the mobile text chip.
- **Mobile chrome and search use the player material.** The app ground truth (`resources/client/app.css`): the mobile tab dock/player are pills on a paper/95 floor under `saturate(1.7) blur(18px)` with an inset top highlight (white/.16) and soft shadow; the mobile search control is a pill at paper/.87 under `blur(20px)`, shadow `0 4px 18px black/.08`. The docs header is a full-width sticky bar (navbar + tabs in one grid) and cannot float off the page edge without breaking the platform layout, so at mobile widths the bar itself takes the dock material (near-opaque floor, same filter, hairline edge at foreground .09, softened shadow) and the search entry becomes the app's pill. The search entry is translucent glass at every width, at the app's search pill recipe exactly (paper 0.87 in both themes under `blur(20px)`, no saturation): the header's top row read near-solid in live checks because the opaque search entry covered most of it, while the emptier tab row showed the header's blur. Keep the entry translucent or the top row mutes again.
- **Palette glass escalation.** The palette is not in the server HTML; the search-modal bundle creates it at runtime in a portal (viewport > popup, the popup painting itself via its sunken-1 utility). The glass rule for `[data-component-item="command-popup"]` therefore also exists in a direct, `!important` form for the background and backdrop-filter, so no layer order or runtime-injected platform style can outrank it; the reduced-transparency fallback is escalated to match. Do not remove the `!important` form without a rendered-DOM reason.
- **Motion system.** `style.css` carries the app's motion tokens (`--bp-duration-press` 65ms, `--bp-duration-quick` 150ms, `--bp-duration-standard` 200ms, `--bp-duration-morph` 320ms, `--bp-ease-morph` `cubic-bezier(.22,.8,.26,1)`, `--bp-ease-icon-spring` `cubic-bezier(.2,.9,.32,1.18)`) from the app's button and dock code: a press dips the surface to opacity .84 within 65ms while the icon springs to scale .92; the surface itself never scales. The platform-facing rules are written with `:where()` (zero specificity) so Mintlify's own component motion wins where it exists and the app's feel fills the gaps. `prefers-reduced-motion` disables them. Do not add animation that does not explain a real state change (Codex motion principles).

**Addendum 2 (Dec 28, 2026, founder mobile fixes + final palette diagnosis):**

- **The mobile header now floats.** This supersedes the "cannot float off the page edge" line in the addendum above. At ≤48rem the header element takes a 10px top offset and 10px side insets (it keeps the platform's `position: sticky`, so it pins on scroll, floating over the page), a full hairline border (foreground .09), and the 32px radius of the app's floating page navigation, over the dock glass. The navbar row's own bottom border is neutralised at mobile widths (it would draw a straight chord across the rounded bottom corners); the header's border frames the float. Anchor clearance: the platform scrolls targets to `--header-height + 1rem`; the 10px offset leaves 6px of that clearance, so anchored headings still clear the bar. The phone-nav sheet (mounted inside the header while the menu is open, absolute at `top-full`) hangs below the bar as its own floating card: 8px gap, 24px radius, dock glass and shadow, and its platform height is shortened by the float offset plus the gap (`calc(100dvh - 100% - var(--bp-float-top) - var(--bp-float-gap))`) so its footer stays on screen. Desktop is untouched. If the float offsets change, update `--bp-float-top`/`--bp-float-gap` on the header rule; the panel's height compensation reads the same variables.
- **Phone-nav menu motion: open is smoothed, close cannot be (yet).** Diagnosis from the platform bundles: below 47rem the hamburger (`phone-nav-trigger`) toggles a panel React mounts inside the header only while open (`#phone-nav`, absolute, `top-full`, full height, `bg-surface-main-surface-0`); the platform puts no transition on it. A CSS mount animation now runs on open (fade + settle from the anchor on the morph token). The close stays instant: the platform unmounts the panel the moment its state flips and exposes no closing hook or ending-style attribute. Do not claim a smooth close unless the platform adds one. The tablet-width trigger (47–63.875rem) opens a Base UI drawer (`data-layout-item="mobile-nav"`) with its own motion machinery; it is deliberately untouched.
- **Privacy icon centring.** The mobile icon button's glyph sat displaced because the button was `display: grid`: its text node became a second grid item in its own row, and the two rows (22px glyph, 0px text) do not centre as a unit, so the glyph rode ~5–11px high. The glyph is now centred absolutely (`inset: 0; margin: auto` on the `::before`, against the fixed button's padding box). The shield mask geometry itself was centred and was not the cause. Do not return the icon button to grid/flex centring while the text node is in the button.
- **Palette glass: the scroll area was the painted surface (final).** This corrects the painted-element diagnosis above, which said no child covers the palette surface. The popup's main child, the results scroll area (`[data-component-item="command-scroll-area"]`, a fixed-height scroll region), paints itself with `bg-surface-main-surface-0`, the opaque page surface, and covers nearly the whole popup interior; that is why the palette read completely solid in live checks even with the popup's escalated glass rule verified in the served CSS. (The input row keeps its own surface-1 field background, by design, and `command-content` is indeed transparent, but its scroll-area parent is not.) The scroll area's background is now removed (`transparent !important`, scoped inside `command-popup`), so the popup's glass is the palette's one surface; the scroll area keeps its rounded inset shape and `after:shadow-weak` ring. Reduced-transparency and forced-colors fallbacks restore the opaque surface-0 tones / Canvas. Do not reintroduce an opaque background on the scroll area, and do not remove the popup's `!important` glass form.

**Addendum 3 (Dec 28, 2026, founder pass: mobile stack, exact glass values, palette limit, desktop menus):**

- **The "On this page" bar is a separate element, now floated as a stack.** The second bar under the mobile top nav is `[data-layout-item="page-bar"]`, a sibling AFTER the header (not the tabs row, which is inside the header and hidden at phone widths): sticky at `top: var(--header-height)`, rendered only below 47rem, holding an empty spacer and the "On this page" trigger, painted by the platform as a full-width opaque slab. It cannot merge into the header element, so it takes the matching floating treatment: the header's 10px side insets, an 8px gap below the floated bar, a full hairline border instead of the bottom border, the phone-nav card's 24px radius, and the dock glass; its sticky top is `calc(var(--header-height) + 18px)` so it docks under the floated bar when scrolled. The pair now reads as one deliberate stack. The "On this page" function is untouched.
- **The top nav no longer shifts when the phone menu opens.** Root cause, from the platform's as-served index bundle: the panel is absolutely positioned inside the header and cannot move the bar, but the open effect locks page scroll and, on iOS/iPadOS only, rewrites the header's inline style to `position: fixed; inset-inline: 0`, dropping the float's top offset and side insets. While the panel exists in the header, a `:has()` geometry lock pins the header's border box (`top`/`left`/`right`/`margin`) to its closed-state geometry with `!important`, outranking the inline rewrite; on the sticky path the same values are constraints the floated bar already satisfies. The panel keeps its floating-card treatment, open animation and height compensation. The close remains instant (platform unmount; see Addendum 2).
- **Glass values are now the app's exact values per surface** — see the mapping in the Glass section above, which supersedes every adapted number recorded earlier (header 0.8/0.72, palette dark 0.82, search entry 0.88/0.85 with saturation, consent 0.88/0.85 at blur(20px)). Do not reintroduce adapted values; if the app's recipes change, update `style.css` and the mapping together.
- **PLATFORM LIMIT — search palette glass does not render, and repo CSS cannot fix it.** This supersedes the "final" scroll-area note above: that fix was necessary but not sufficient. Definitive as-served evidence (Dec 28, 2026, deployment `dpl_9rHtXCB9dz71KxvvN5gXAPZXB3Qx`): the live page loads the search modal from `search-modal-CH75hEss.js`; its runtime chain is Base UI Dialog Portal > Backdrop (`command-backdrop`, no class of its own) > Viewport (`command-viewport`, no background) > Popup (`command-popup`, paints itself via its sunken-1 utility; NO inline background style anywhere in the chain). Every child is accounted for: the scroll area (now transparent), the input (its surface-1 field background, by design), the footer (no background), the content wrappers (no background). The platform stylesheet contains zero `command-popup`/`command-scroll-area` rules, and there is NO separate live-custom-css chunk — the only custom CSS is this repo's `style.css`, inlined in the page after the platform stylesheet, and it verifiably contains both glass rules in `!important` form. Yet three live reads (the last after a hard refresh, both themes, palette corner over the bright hero photo) show a uniformly solid panel, while the IDENTICAL declaration technique frosts the header and consent surfaces in the same browser — the difference is that those two do not live inside the Base UI dialog portal, whose backdrop (72% black in dark theme) and portal compositing sit between the popup and the page. Conclusion: the visible panel's failure to composite is inside the platform's dialog/portal rendering, beyond any element the documented hooks can reach. The glass declarations stay in `style.css` (correct values, correct element, harmless where the platform composites them), the scroll area stays transparent, and NO further speculative palette rules are to be shipped. Revisit only if Mintlify changes the palette's implementation or exposes a documented surface hook for it.
- **Desktop menus now speak the player context menu's language.** App reference (player code): the context menu is the shared Dialog in popover form (`ContextDialogLayout`, grouped) — SOLID paper, 12px panel radius with superellipse, `shadow-2xl`, anchored 2px from its trigger; grouped rows (`ContextMenuButton`) are min-height 44px, padding 12px × 10px, gap 12px, input radius, hover `bg-hover`, pressed `bg-chip`, 100ms colour transitions; separators are hairlines inset 12px with 4px of air; sub-panels swap inside the one surface; open/close is the PopoverAnimation (opacity + 5px rise, 125ms, both directions). Docs mapping: Mintlify renders every desktop dropdown (header "More actions", language/tabs overflow, context switcher, page actions, theme menu items) through one shared popup, `[data-component-item="menu-popup"]` (layout hooks sit on the same element), already solid at the 12px box radius. `style.css` now gives that popup the app's 8px list gutter and dialog shadow, its items the app's row metrics (44px min-height, 12px gap, 12px × 10px padding, panel radius, pressed state on the platform's strong-hover token), separators the 12px inset, a −4px visual margin closing the platform's 6px anchor gap to the app's 2px (non-nested popups only; the positioning math is untouched), and the 125ms popover motion on the platform's `data-starting-style`/`data-ending-style` hooks, all scoped to ≥48rem (the platform's mobile bottom-sheet menus keep their own motion). Residues: item icons stay the platform's 16px; submenus open as a second surface where the app swaps panels in place — the platform's menu structure cannot do the in-place swap from CSS; the theme menu's content hook has no popup of its own, so only its items are styled. Where a docs component has no context-menu counterpart, it keeps the nearest app treatment already recorded (header = frosted chrome, consent = cookie notice).

**Addendum 4 (Dec 28, 2026, founder pass: merged mobile island, floating cluster, polish):**

- **The mobile header and the "On this page" bar are now ONE island.** This supersedes Addendum 3's two-card stack. The gap is gone: the header's bottom corners square off (`border-radius: 32px 32px 0 0`, no bottom border, no drop shadow of its own — only the inset top highlight), and the page-bar mirrors it (`border-radius: 0 0 24px 24px`, `margin: 0 10px`), its top border serving as the single hairline divider between the rows and its dock shadow becoming the unit's one drop shadow. The page-bar's sticky top is `calc(var(--header-height) + var(--bp-float-top))`, docking flush under the header's border box; with the 8px gap removed, anchored targets keep their full 1rem of platform clearance. The `:has()` geometry lock needed no value changes (the header's closed-state border box is unchanged). The phone-nav sheet keeps its anchor and 8px gap; it opens across the page-bar row, which is inert while the menu is open and scroll is locked. Residues, documented not fixed: the two elements keep separate sticky mechanics, so the join converges during scroll and is seamless at rest and docked rather than glued at every pixel; and on pages where the platform renders no page-bar, the header's squared bottom corners read slightly unfinished. Do not reintroduce a gap, a second shadow, or a header bottom border.
- **Back-to-top and privacy now live in one floating cluster.** `analytics.js` builds `.bp-floating-cluster`, a glass pill (frosted-chrome recipe, same fallbacks as the consent surfaces) anchored bottom-right — lifted to `max(76px, …)` at mobile widths to clear Mintlify's branding, exactly where the chip sat — and re-homes the existing `button.bp-consent-reopen` into it. The reopen element is never rebuilt: same element, accessible name "Privacy preferences", same click behaviour; inside the cluster it carries no surface of its own (no fixed positioning, border, shadow or background). Its position is `relative`, not static, for one reason: the mobile shield glyph centres absolutely against the button's padding box and that centring must survive the move. The one edit inside existing consent code is in `renderNotice()`: the reopen control reattaches into the cluster instead of `document.body`. Everything else about the consent flow is behaviour-identical, verified by the analytics tests (5/5, and the full suite unchanged: 110/111 with the one pre-existing `test-help-boundaries` failure that predates this pass). The new `button.bp-back-to-top` (aria-label "Back to top", chevron glyph in `currentColor` via the shield's mask technique) is a 44px circle at every width; the script shows it only past 600px of scroll (rAF-throttled passive listener, re-synced on the consent interval and navigations), fading and collapsing its width on the morph token so the pill shrinks to the privacy control alone; a 1px × 24px hairline divider (foreground 14%) sits between the controls and hides with the chevron. Click scrolls to the top smoothly, or instantly under `prefers-reduced-motion`, which also removes the show/hide transition. The cluster hides while the consent notice is open (the notice occupies the same corner; the reopen control is hidden then anyway) and whenever both controls are hidden. The notice panel itself is untouched. Do not split the cluster back into separate floating buttons, and do not give the reopen control its own surface again.
- **Polish corrections.** Desktop menu item padding is now `12px 10px` (the first context-menu pass had the app's axes swapped: 12px is the block axis). The consent choices and the reopen control gained the pressed states they were missing — the choices take their 13% fill on the 65ms press duration while pressed; the reopen takes its 28% border step the same way — mirroring the platform-button press treatment in the motion system.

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

- **Photography leads, graphics support (founder ruling, Dec 28, 2026).** On the home page, the hero image is the actual imagery — the studio-corner stock photograph, framed at the opening — not a graphics asset. Brand graphics must remain secondary to stock imagery: they are supporting, section-scale visuals, and they never take the hero position from a photograph, on the home page or anywhere else. The `brand-hero` graphic is therefore not placed on the home page at all (a page never carries a graphic and a photo; see imagery system R8). No page gets a graphic hero treatment.
- **Section graphics belong on section landing pages that have no screenshot figures of their own** (Getting Started, Earnings, Contact Support, Developer overview, Release Notes). If a page already shows the product through figures or screenshots, a brand graphic there is noise — do not add one.
- **Never inside cards, columns, tabs or callouts.** A graphic squeezed into a layout cell always looks wrong. Graphics sit in the page flow, full content width or centred at their natural size.
- **Centring is enforced in `style.css`, not left to the platform.** Mintlify's image figure is a flex column whose w-fit media box sits at the cross-start, so a bare `<img>` graphic renders left-aligned in its full-width slot unless CSS centres it. The rule `figure[data-component-item="image"]:has(img[data-path^="assets/brand/"])` centres the media box for every bare brand graphic (Dec 29, 2026; measured before the fix: the Progress & Achievements section graphic sat 185px left of its column centre, the 200px spot graphics 260px left). If a platform change renames the figure hooks, re-measure before assuming centring still holds.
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
- **Rendered-capture gate (standing, founder directive Dec 29, 2026 — "stop overlooking these details").** No graphic, and no CSS component that carries geometry (alignment, rails, markers, plates, bands), ships on code inspection alone. Before the work is called done: capture the LIVE rendered page at desktop width, in BOTH themes, at full size, and inspect the captures for completeness (nothing clipped or cut off), alignment (centred where the design says centred; markers on their rails; a graphic's group balanced inside its own canvas, its shadow centred under the objects it grounds) and dead space. Where a defect is geometric, verify the fix by measurement (rendered box vs container centre; pseudo-element geometry vs the elements it must align with), not by eyeball alone. Fix each defect at the layer that is actually wrong — an unbalanced composition is rebalanced in the asset, a placement defect is fixed in CSS — never ship one layer's fix for the other layer's fault. The docs loop inherits this gate: every cycle that adds or changes a graphic or a geometric component runs the capture check and records the result in the cycle report (page, component, both themes, measurement where taken).

## Review checklist (before committing a new or changed asset)

- [ ] Follows every grammar rule above; gradient stops copied from this file, not eyeballed
- [ ] Checked on `#0A0A0A` and `#FCFEFF` backgrounds at full and phone width
- [ ] Transparent background; file < 8 KB; no embedded raster, fonts, or scripts
- [ ] Inventory entry added/updated; placements accurate
- [ ] Alt text written at each placement
## Decoration (founder direction, Dec 28, 2026, 17:32 EST)

The founder's goal: "make the documentation site feel less technical and more vibrant by adding branding visual elements to it." Decoration is now a first-class layer with its own job — **Warm**: make a page feel like BeatPass before a word is read. This section supersedes the leaf-page graphic ban (former failure mode A12) and the "no visual" default for guide pages in the imagery system below, wherever a kit element honestly fits the page's subject. Everything else in the imagery system still binds: one job per visual, no two visuals doing the same job, no decoration in a page's final section, no graphics inside Frames, the QA gate, and the legal/reference zero-decoration rules (legal pages and API reference stay plain — precision is their warmth).

### The decoration kit (the only decoration sources)

Decoration comes only from this registered kit, so the site stays coherent and maintainable as it grows. Do not mint one-off decorations per page; if a subject is not covered, use the closest kit element or none.

| Element | Subject family | Use on |
|---|---|---|
| `brand-spot-wave` | Music in general, getting started | General guides, Help home-adjacent pages |
| `brand-spot-upload` | Uploading, publishing | Uploading guides |
| `brand-spot-money` | Earnings, payouts, money | Earnings and money guides |
| `brand-spot-license` | Licensing, certificates | Licensing and downloads guides |
| `brand-spot-chart` | Analytics, insights | Analytics guides |
| `brand-spot-social` | Community, messaging | Social features and messaging guides |
| `brand-spot-settings` | Account, preferences | Account settings guides |
| `brand-spot-card` | Plans, billing, payments | Plans & pricing and billing guides |
| `brand-spot-target` | Beat requests, goals | Beat requests guides |
| `brand-spot-star` | Progress, achievements, levels | Gamification guides |
| `brand-spot-shield` | Trust, safety, verification | Trust, verification and safety guides |
| `brand-band` | Site-wide rhythm | Index/listing openings and genuine section breaks on long guides; at most one per page |

Section identity graphics (the `brand-<section>` set) still own section landings. Spots are the leaf-level companions in the same grammar — smaller (200×160), same gradients, same white marks, one soft shadow.

### Placement rules for decoration

- **Opening spot:** on a guide page with no opening screenshot figure, the fitting spot sits after the intro paragraph and before the first `##`, at `width="200"`, in the page flow (never in a Frame, card, column, tab or callout). One spot per page, maximum.
- **Figure-led pages:** if the page opens with a screenshot figure, the spot moves to the first genuine section break after the second section, or is omitted. Decoration never competes with the opening screen.
- **Band:** full content width, at an opening (index/listing pages) or a genuine section break. Never two bands on one page, never adjacent to a spot.
- **Alt text is mandatory** and describes the decoration's subject (e.g. "Two fanned sleeves in BeatPass colours with an upload arrow").
- Removing a spot must not remove information — decoration carries warmth, not instructions. Steps, warnings and screenshots still do their own jobs.

### Colour coding (site-wide conventions)

Colour is a wayfinding tool; keep it consistent so readers learn it once.

- **Section accents** follow the kit: money = warm gold family, licensing = wax violet, analytics = ink blue, social = bubble pink/blue, settings = indigo/aqua, plans & billing = ink/aqua, requests = indigo/warm, progress = iridescent. A page's spot and its section graphic share the family.
- **Callouts keep their semantic colours and never swap:** `Note` = neutral information, `Tip` = a good move or a saving (green), `Check` = done / success, `Warning` = amber, something is at risk (money, rights, access), `Caution` = red, irreversible or account-ending. One callout per idea; never stack two different-coloured callouts back to back.
- **Cards and tabs** stay neutral; colour enters through their icons and the page's spot, not through tinted panels.

### Achievement artwork (founder exception, Dec 28, 2026)

For the achievements guides only, the founder authorised copying the **real achievement images from the web app** so readers meet the same artwork they see in the product. The 42 glass achievement images (256px WebP exports) live in `assets/brand/achievements/achievement-<slug>.webp`, registered in the inventory with kind `achievement` and provenance "real app asset, copied under founder exception Dec 28, 2026". Placement (founder taste ruling, Dec 29, 2026): the artwork has exactly two homes, both inside the Achievement Catalog wiki — **240px on the entry's hero plate** and **56px in the catalog's summary table**, each set off with a tier-accent silhouette shadow (see the rarity colour system below). It appears nowhere else: no decorative strips, rows, or "favourites" selections on any page (the Dec 28 strips on the Achievements index and the Progress Page were removed on Dec 29, 2026 as confetti). Guides that feed an achievement link its wiki entry with text or a card, never with the artwork. Wiki entries are verified against the app's achievement definitions (`config/achievements.php`) and the UI copy (`achievement-copy.ts`), which the docs loop now diffs every cycle alongside en.json. **Per-achievement metadata (founder decision, Dec 29, 2026):** every entry publishes its rarity tier and XP, superseding the earlier no-per-achievement-values rule. All structured wiki metadata lives in ONE canonical file, `assets/brand/achievements.json` (registered in the inventory), and the catalog's summary table, entry hero plates, chapter bands and entry details lines are generated from it by `scripts/achievements-catalog.mjs` — never hand-edit those fragments in the MDX. **Update procedure:** to change an XP or rarity value, edit that one value in `assets/brand/achievements.json`, run `node scripts/achievements-catalog.mjs render`, and commit both files; to add a new achievement, copy its artwork into `assets/brand/achievements/`, add one entry to the canonical file plus its prose entry (heading, artwork, description, how-to-unlock) in the catalog, run `render`, and commit. The docs loop follows the same flow when its per-cycle diff of `config/achievements.php` detects a change: update the canonical file, `render`, verify with `node scripts/achievements-catalog.mjs check`, commit — same cycle. Never edit, recolour or composite the images; if the app artwork changes, re-copy the export — do not redraw. This exception does not extend to any other app artwork: everything else on the docs site is still Muse-authored under the grammar, and the logo rule above is untouched.

### Rarity colour system (Dec 29, 2026)

The four rarity tiers have one colour system, shared by the app and the docs. The chip colours are the **web app's own owner-authorized rarity palette** (`progress-achievements-section.tsx`, `rarityPalette`) — the docs adopt the app's exact values so a badge reads identically in the product and in the wiki; do not invent docs-side tier colours. Chips render the way the app renders them: background at `f0` alpha in light / `e6` in dark, border at `b3`, a small diamond mark, and the text label always present as the non-colour cue (the app's stated rationale — colour is never the only signal).

| Tier | Light bg / ink / border | Dark bg / ink / border | Accent (decoration only) |
| --- | --- | --- | --- |
| 1 Common | `#f1f5f9` / `#334155` / `#cbd5e1` | `#1e293b` / `#cbd5e1` / `#475569` | light `#64748b` · dark `#94a3b8` |
| 2 Rare | `#dbeafe` / `#1e40af` / `#93c5fd` | `#172554` / `#93c5fd` / `#1d4ed8` | light `#2563eb` · dark `#60a5fa` |
| 3 Epic | `#f3e8ff` / `#6b21a8` / `#d8b4fe` | `#3b0764` / `#d8b4fe` / `#7e22ce` | light `#9333ea` · dark `#c084fc` |
| 4 Legendary | `#ffedd5` / `#9a3412` / `#fdba74` | `#431407` / `#fdba74` / `#c2410c` | light `#ea580c` · dark `#fb923c` |

- **Contrast (measured Dec 29, 2026):** chip text on chip background, composited over the docs page tones (`#FCFEFF` / `#0A0A0A`) — Common 9.53 / 10.25, Rare 7.22 / 8.50, Epic 7.45 / 8.88, Legendary 6.42 / 9.62 (light / dark). Every pairing clears 4.5:1. If a token ever changes, re-measure before committing.
- **Accents are decoration only** — plate tints, artwork silhouette shadows, chapter dots — mid-tones derived from the same four families (slate / blue / purple / orange) so they read on each theme's surface. Accents never carry text and never recolour the artwork itself.
- **Where the system appears:** the catalog summary table (tier chip + 56px thumbnail), every catalog entry (hero plate at 240px with tier chip and neutral XP chip), the Achievements guide's rarity legend panel, the Rarity Tiers page's pill table and tier scale, and the Progress & Achievements landing's legend panel. The neutral XP chip also presents the XP source awards on Earning XP. The tokens live in `style.css` ("Achievements wiki" section, `--bp-tier-N-*`); the catalog markup is generated by `scripts/achievements-catalog.mjs` from `assets/brand/achievements.json`. The Achievements/Rarity Tiers chips are hand-authored presentations of the same tokens — if the app ever renames a tier, the canonical-file check catches the catalog, and those two pages are updated in the same pass.
- **Entry plates and chapter bands:** each entry's artwork leads on a plate in the group radius (20px, superellipse) with a tier-tinted wash and one soft tier-accent shadow; the artwork lifts on hover under the motion tokens (disabled with reduced motion). Each family opens with a chapter band — a gradient rule in the registered indigo → mint-blue stops, the family's badge/XP count, and a dot per rarity tier the family spans — generated by the same script, so counts can never drift from the canonical file.

### Progress & Achievements page components (Dec 29, 2026)

The catalog redesign's design language extends to the rest of the Progress & Achievements tab through five shared components, all in `style.css` ("Progress & Achievements: shared page components", `--bp-game-*` neutral tokens). They exist so the sibling pages carry colour and structure **without** borrowing achievement artwork, which keeps its two homes (catalog table + entries) — colour on these pages comes from systems, not from scattering the badges.

- **`.bp-data-table`** — designed data tables: a panel in the panel radius (12px, superellipse) with a tinted small-cap header, zebra rows, hairline rules and hover tint on the motion tokens. Used on Earning XP, where the award column wears the neutral XP chip (`.bp-ach-xp`). Raw HTML tables inside the wrapper; cell text is the page's verified facts, unchanged.
- **`.bp-ladder`** — the Producer Levels ladder: the ten producer titles as one climb beside a single vertical rail that runs through the registered gradient families in sequence (indigo `#7389fc` → blue `#2982ef` → mint `#75f7dd` → gold `#ffc17d` → coral `#fa4364`). Levels have **no** app colour palette, so the rail is the brand gradient grammar used as a journey marker, never a colour code: each row's level range and title are plain text and carry the facts (ranges derive from the app's starting levels; the last runs to the documented maximum, 100). Do not assign per-level or per-title colours. Rail geometry is measured, not eyeballed: the rail's centreline sits on the rung markers' centreline (12px from the ladder's left edge) and the rail spans exactly first-rung centre to last-rung centre (`top: 25px; bottom: 24px` at the current row metrics; measured Dec 29, 2026 — the original `left: 8px; top/bottom: 12px` left the rail 2px off every rung and overshooting both ends by ~13px). If row padding or font metrics change, re-measure and re-set the rail in the same pass.
- **`.bp-legend`** — the rarity legend panel: a surface panel in the group radius (20px, superellipse) with the chapter gradient rule on top, a small-cap label and the four tier chips. Used on the Achievements guide ("Rarity and status") and the Progress & Achievements landing (with the collection's badge count and links into the catalog). This is the standing way to present the four rarities outside the catalog — never a bare row of pills inside a paragraph.
- **`.bp-tier-scale`** — the Rarity Tiers scale: the four tiers as ascending steps, each step tinted with its own tier accent (decoration only) and topped with the accent rule, the tier chip, and the collection's real per-tier achievement count from the canonical file (Common 15 · Rare 11 · Epic 10 · Legendary 6 at Dec 29, 2026). If the collection changes size, update the counts from `assets/brand/achievements.json` in the same pass as the catalog.
- **`.bp-measures`** — ranking measure rows (Producer Leaderboards): hairline rows with a bold measure name, a muted description, and one marker dot in a registered gradient stop (indigo, blue, coral, deep indigo, rotating). Dots are decoration; name and description carry the meaning.

Hover/press life on the interactive rows uses the site's motion tokens (`--bp-duration-quick`), and every component is theme-paired through the `--bp-game-*` tokens. New pages under this tab use these components rather than minting page-local styles.

### Site-wide designed components (Dec 29, 2026)

The gamification design language is now the whole site's component language, extended through the platform's own CSS variables in `style.css` ("Site-wide designed components") — no per-page markup, no new imagery, no copy changes:

- **Designed prose tables.** Every markdown table renders as the `.bp-data-table` design — panel frame in the panel radius (12px), surface body, tinted small-cap header, zebra rows, hover tint on the motion tokens — driven by the platform's `--docs-table-*` variables on `[data-component-item="docs-table"]`. The outer cells are inset 16px (`--docs-table-edge: 1rem`): the unframed platform default is 0, which left the first column's text sitting on the panel border in the first live captures. Exclusions: the achievements catalog table (generated and owned by the achievements system; verified by measurement to keep frame 0 / no zebra), tables inside callouts and inside Frames (already framed or line-adapted by the platform). The API reference contains no prose tables (its own field components) and is untouched. `.bp-data-table` remains the form for hand-built raw-HTML tables; the two are visually identical by shared tokens (`--bp-game-*`, `--bp-ach-surface`). Legal pages receive the same treatment: a designed table is typography and structure, not decoration, so §2.8's plain register is intact.
- **Step markers.** The numbered symbol is a filled indigo disc (registered stops `#7389fc` / `#412dab`): light tint 16% with `#412dab` ink (≈ 7.4:1), dark tint 25% with `#c3cdfc` ink (≈ 8.9:1), set through `--steps-symbol-*` on the steps component.
- **Linked cards lift on hover** (−2px on `--bp-duration-quick`), gated to hover-capable devices with no reduced-motion preference — the same gate the platform puts on its own card hover tint. Headless capture browsers report `hover: none`, so the lift is verified by selector match plus an ungated-twin measurement (transform `matrix(1, 0, 0, 1, 0, -2)`, box delta exactly −2px), recorded in the sitewide pass QA note (`hidden_files/sitewide-visual-pass/`).
- Audited and deliberately left in the same pass: accordions, callouts, tabs and code blocks already carry the design language; section landings are figure- or graphic-led and complete at the opening (imagery audit F4), so no imagery was added anywhere in this pass.

### Finishing layer: print + selection (Dec 30, 2026, opportunity pass)

Two small standing rules from the Dec 30, 2026 opportunity pass, both in `style.css`:

- **Print.** The repo-owned floating UI (`.bp-floating-cluster`, `.bp-consent-notice`, the reopen chip) is `display: none` under `@media print`: fixed elements repeat on every printed page, and a rendered print check showed the cluster's glass pill stamped blank on each page. The platform's own print remnants are platform-rendered and out of scope.
- **Selection.** `::selection` wears the docs primaries as readable tints (`#187AB4` at 22% on light, `#1F8AC8` at 38% on dark) instead of the platform's generic teal-grey, so selected text keeps its own colour and stays above 8:1 against the tint in both themes.

Open improvement opportunities that the loop has not yet applied live in `~/workspace/path4-stage1/OPPORTUNITY-BACKLOG.md` (outside the repo; the loop works it down between cycles and strikes items as they land).

## The imagery system (binding, Dec 28, 2026)

How imagery is chosen, placed and audited across the whole site. This section is the standing ruleset the docs loop applies every cycle. It extends the grammar, photography and placement rules above; where it tightens them, this section governs.

## 1. The three layers, their jobs, and the fourth answer: no visual

Every visual on a docs page must hold exactly one job. If it holds none, it does not ship.

| Layer | Job (one verb) | What it is | Form on the page | Source of truth |
|---|---|---|---|---|
| Screenshot figure | **Instruct** | The real product screen the reader must recognise or act on, demo data only, captioned | `<Frame>` with a caption, via `snippets/media/<id>.mdx`, 4 variants (desktop/mobile × light/dark) | `audit/media-catalog.json` (36 figures) |
| Brand graphic | **Orient** | Section identity: tells the reader which part of BeatPass they are in before they read a word | Borderless `<img>`, transparent SVG, never framed, never inside a layout cell | `assets/brand/inventory.json` |
| Photograph | **Humanise** | Atmosphere and real-world context: the studio, the instrument, the craft behind the screen | `<Frame>` with a credit caption, full content width | `assets/photos/inventory.json` |
| **No visual** | **Respect** | The page is a lookup, a legal text, a dense reference, or already visually complete | Text, tables, code, callouts only | Default state of most pages |

Rules that follow from the jobs:

- **L1. One job per visual, one visual per job per page.** A page never carries two visuals doing the same job (two identity graphics, two atmosphere photos). Two screenshot figures are allowed only when they instruct two different screens in two different steps (see rhythm rules).
- **L2. A screenshot is never decoration.** If the reader does not need to recognise the screen to complete the task, there is no figure. Conversely, a step that names a screen the reader must find gets a figure if one exists in the catalog; if none exists, that is a capture-queue item, not a reason to substitute a photo or graphic.
- **L3. A brand graphic never instructs.** It carries no information the reader needs. Removing it must not make the page harder to follow, only less recognisable.
- **L4. A photo never instructs and never identifies a section.** It sets a scene at a structural moment. A photo that could be swapped for any other moody studio shot without changing the page is filler and fails (see failure mode A1).
- **L6. Hierarchy: photography outranks graphics (founder ruling, Dec 28, 2026).** Real stock imagery is the primary visual layer; brand graphics are secondary and supporting. On the home page the hero is the photograph, full stop. A brand graphic never occupies a hero position, never sits above a photo, and never shares a page with one (R8). Graphics lead only on pages that carry no photography (section landings, support, developer overview).
- **L5. No visual is the correct answer when:** the page is reference/API (lookup density wins), policy/legal (tone and precision win), a short page (< ~40 lines) that already ends in a clear action, a page whose opening is a screenshot figure and whose length is under ~120 lines, or any page where the only candidate visual would repeat a job already done on that page.

## 2. Page archetypes: allowed layers, counts, placement, bans

Archetype is decided by path first, then by page shape. A page has exactly one archetype.

### 2.1 Root landing (`index.mdx`) — the only hero page, and the hero is the photograph
- Allowed: 1 photo (the hero). Max visuals: **1**.
- Placement: the photo, framed with its credit caption, at the opening after the intro paragraph, at full content width — the primary visual weight of the first screen. The destination cards follow it; the quick-start Steps, audience Tabs and support card keep their order after that.
- Banned: brand graphics anywhere on this page (hierarchy rule L6: graphics stay secondary to stock imagery, and R8 bars a graphic and a photo on one page), screenshot figures (the home orients, it does not instruct), a second photo, any visual inside the cards/tabs.
- Current state: compliant. The studio-corner photo became the hero on Dec 28, 2026, under the founder's hierarchy ruling; the brand-hero graphic's hero placement (earlier the same day: centred 30rem measure, photo demoted to a mid-page band) was removed entirely, because any on-page placement for the graphic either competed with the photo or broke R8.

### 2.2 Section landing (any `*/index.mdx` that heads a nav group: Help home, Getting Started, Earnings, Uploading, Analytics, Legal, Troubleshooting, Producer Program, etc.)
- Allowed: **either** 1 brand graphic (opening identity) **or** the section's screenshot figures, and in one defined exception both (below). Max visuals: **1 non-screenshot visual**; screenshot figures per §2.4 rhythm rules.
- Placement: brand graphic at the top, after the intro line, before the first `##`. Screenshot figures only beside the steps they instruct.
- The exception (graphic + figure on one landing): allowed only when (a) the graphic is at the opening, (b) the first figure appears after at least one full `##` section of prose/steps, and (c) the figure instructs a screen central to the section. `help/earnings/index` is the standing example (graphic line 13, finances figure line 46, after the How It Works steps) and is compliant under this exception. This tightens BRAND-ASSETS.md's earlier blanket "no graphic on a page with figures" into a distance-and-job test.
- Banned: photos on section landings (identity + atmosphere + instruction is three jobs competing at the door), graphics on landings whose first screen is a figure in the opening section, any graphic on a sub-index that is a pure link list under ~35 lines.

### 2.3 Task guide (help leaf pages: how-tos, explainers, quick-starts)
- Allowed: screenshot figures as needed by the steps; **optionally** 1 photo as a rest point on long guides only. Max: figures per rhythm rules; photo max **1**, and only when the page is > ~120 lines or has ≥ 4 `##` sections.
- Placement: figures immediately after the step or paragraph that names their screen. Photo only at a genuine section break (before a `##`), never at the opening if the opening carries a figure, never inside Steps/Tabs/Cards.
- Banned: brand graphics (a leaf page has no section-identity job; its parent landing carries it), opening photos on figure-led pages, photos on pages < 120 lines.
- Model case: `help/getting-started/quick-start-guides/producer-guide` — dashboard figure at the opening (line 20), vinyl-needle photo at a late section break (line 55, before "Make the profile yours"). Two visuals, two jobs, two sections apart.

### 2.4 Reference / API pages (`developers/api-reference/*`, `developers/error-catalog`, `developers/rate-limits`)
- Allowed: **no visuals.** Max: **0**.
- The reference's visual language is code blocks, tables and the API playground. A graphic or photo here reads as marketing inside a lookup tool and breaks scan rhythm.
- Exception: none for graphics/photos. A screenshot figure is allowed only if a page documents a visual console state the reader must recognise (none currently does).

### 2.5 Developer overview / guides (`developers/overview`, `quickstart`, `auth`, `webhooks`)
- Allowed: overview may carry the developers brand graphic (it is a section landing in effect; §2.2 rules apply). Guide leaves: **0** non-screenshot visuals; diagrams only if hand-authored in the brand grammar and registered (none exist yet; see §6).
- Banned: photos anywhere under `developers/` (wrong register for the audience), graphics on guide leaves.

### 2.6 Support / contact page (`help/contact-support/index`)
- Allowed: 1 brand graphic (support), opening. Max: **1**. No figures, no photo: the page's job is to route the reader to a channel fast; atmosphere slows it down.
- Current state: compliant.

### 2.7 Release notes (`release-notes/index` + version pages)
- Index: 1 brand banner (changelog), opening, wide and thin. Max: **1**. Current state: compliant.
- Version/entry pages: **0** visuals by default. A screenshot figure is allowed only when the entry announces a screen that changed and the catalog holds that exact figure (standing example: `release-notes/v4.0/4.2.1` carrying the finances figure). Photos and graphics are banned on entry pages; the changelog's rhythm is text and dates.
- Sensitive-wording rule still applies: a figure never reveals what the redacted note does not say.

### 2.8 Policy / legal pages (`help/legal/*`, license terms, privacy, guidelines)
- Allowed: **0** graphics, **0** photos. Screenshot figures only where the page instructs a rights/privacy action in the product (standing examples: privacy figure on `help/legal/privacy-policy` and `privacy-governance`, rights-declarations figure on `help/legal/ai-audio-human-made-content`) and only beside that instruction.
- Banned: any atmosphere or identity visual. Legal pages earn trust by precision; imagery reads as softening.

### 2.9 Index / listing pages (pure link indexes, glossaries, catalogs of links, quick-start index)
- Allowed: **0** visuals, unless the page is also a section landing (§2.2), in which case §2.2 governs.
- Banned: rest-point photos (a listing is scanned, not read), graphics on sub-indexes under ~35 lines.

## 3. Rhythm and spacing rules (the anti-awkwardness core)

Measured in rendered reading order, not source imports.

- **R1. Minimum text between visuals:** at least one full prose paragraph **and** one structural element (a `##` section, a Steps block, or ~25 source lines) between any two visuals. Two visuals separated only by a heading, a card grid, or a caption fail.
- **R2. No adjacent figures:** two screenshot figures may never render within the same step sequence without the step text that each one instructs between them. Reviewed Dec 28, 2026: no live violation exists. The closest case, `help/uploading/upload-page`, places its two declaration figures in separate Tabs of one Tabs block, which is the R7 parallel pattern, not stacking; `help/downloads-and-licensing/how-downloads-work` separates its two figures by a paragraph and a section heading, one per section. The rule stands as the test for future edits.
- **R3. Opening rule:** a page gets **one** opening visual at most — the first visual element in the first screen. It is, by archetype: photo hero (root landing), brand graphic (landing/support/developer overview), screenshot figure (figure-led task guide), or nothing (reference, legal, listing, release entries). A photo is an opening visual only on a page with no figure and no graphic (standing examples: the root landing's hero photo; `help/uploading/index`).
- **R4. Closing rule:** no visual in the final section of a page unless it instructs the final step. Pages end on text, a next-step card, or the NeedHelp section — never on decoration. (Photos at a *late* section break are allowed under §2.3 only when at least one full section follows them; producer-guide complies, its photo is followed by two sections.)
- **R5. Figure-led pages:** if a page's opening is a screenshot figure, no graphic or photo may appear in the first two sections. A photo may join later only under §2.3's length test and only at a section break.
- **R6. Graphic-led pages:** if a page opens with a brand graphic, the first screenshot figure must wait until after the first full section (the §2.2 exception test).
- **R7. Tabbed figures are parallel, not stacked:** figures inside different Tabs on one page (standing example: Help home's three figures, one per tab) count as one visual per rendered view and pass R1/R2, provided each tab holds at most one figure and the tab also carries its own text and action card.
- **R8. One photo per page, one graphic per page** — restated from BRAND-ASSETS.md; the system adds: **one non-screenshot visual per page, total.** A page never carries a graphic *and* a photo.
- **R9. Density ceiling:** no page, however long, carries more than 4 visuals total, and long pages (> 250 lines) should use the budget on figures for unnamed screens before any photo is considered.

## 4. Decision procedures

### 4.1 "This page needs a visual — which layer, which asset, where?"
Ask in order; stop at the first yes.

1. **Is a screen named that the reader must recognise or act on?** → Screenshot figure. Find it in `audit/media-catalog.json`. Exists → place beside the naming step. Missing → file a capture-queue item (workshop pipeline); place nothing meanwhile.
2. **Is this page the opening door of a section** (landing, support, developer overview — the root landing is excluded; its opening visual is the hero photo, per L6) **and does it carry no opening figure?** → Brand graphic for that section. Exists in inventory → place at top per §2. Only if the section has no asset → §6 production rules.
3. **Is the page a long task guide (> 120 lines or ≥ 4 sections) with a genuine section break where the reader's attention needs a rest, and no visual in the surrounding two sections?** → Photo, sourced per §6 taste rules, placed at that break in a Frame with credit.
4. **None of the above?** → No visual. Record "reviewed, no visual warranted" in the cycle's imagery map so the page is not re-litigated next cycle.

### 4.2 "This visual feels awkward — diagnose why"
Named failure modes. Each maps to a fix; if none applies, the visual is probably fine.

- **A1 Decoration without a job.** The visual orients nothing, instructs nothing, and its removal changes nothing. *Fix: remove.*
- **A2 Job collision.** Two visuals on one page do the same job (two identity graphics; a photo beside a figure both "showing the studio/product"). *Fix: keep the one whose job the page needs more; remove or relocate the other.*
- **A3 Stacked visuals.** Two visuals with less than R1's minimum text between them (any two figures in one step sequence; a hero-then-photo with only cards between is the borderline form). *Fix: separate by a full section, move one to its step, or cut one.*
- **A4 Opening competition.** A graphic or photo shares the first screen with a screenshot figure, so the reader cannot tell whether the page is about identity, atmosphere, or a task. *Fix: the figure wins on task pages, the graphic wins on landings; the loser moves past the second section or leaves.*
- **A5 Two heroes.** Hero treatment (large, opening) given to a brand graphic anywhere — the only hero on the site is the root landing's photograph — or two large visuals on one page. *Fix: demote to section size or remove.*
- **A6 Framed graphic / borderless screenshot.** A brand graphic inside a `<Frame>`, card, column, tab or callout (boxed identity art always looks like a screenshot that failed to load); or a screenshot/photo without its Frame and caption. *Fix: re-embed in the layer's correct form.*
- **A7 Tone clash.** The visual's register fights the page: bright daylight photo on a dark product page, playful graphic on a legal page, marketing photo inside API reference. *Fix: replace per §6 taste rules or remove; on legal/reference the answer is removal.*
- **A8 Stock recognisability.** A photo a reader has seen as another site's hero, or a top-of-search Pexels result. *Fix: replace with a deep cut or remove; log the rejected id in the photo inventory as rejected so it is never re-picked.*
- **A9 Caption debt.** A figure or photo whose caption is missing, generic ("Screenshot"), or does not say what the reader is looking at / credit the photographer. *Fix: rewrite the caption before any other change is considered.*
- **A10 Orphan visual.** The visual's subject no longer matches the page (page rewritten, feature renamed, figure recaptured for a different screen). *Fix: re-audit against the current page text; replace or remove.*
- **A11 Rest point in a corridor.** A photo placed mid-steps, mid-table, or inside a procedure where the reader is carrying instructions in working memory. *Fix: move to a section break or remove.*
- **A12 Identity on a leaf.** A brand graphic on a task-guide leaf, duplicating the identity its landing already carries. *Fix: remove; identity lives on landings only.*

## 5. Coverage method: how the docs loop audits imagery every cycle

The loop already runs every 4 hours. Imagery becomes one standing check inside it, driven from the two inventories plus an MDX scan — never from memory.

**Per cycle (cheap, every run):**
1. Scan all content MDX (exclude `snippets/`) for: `/assets/brand/*.svg`, `/assets/photos/*.jpg`, `snippets/media/*` imports **and** their rendered usage positions (line numbers of `<XFigure />`), `<Frame`, raw `![...](...)`, `<img`, video/embed tags.
2. Reconcile three ways: (a) every file in `assets/brand/` and `assets/photos/` has an inventory entry and every entry's `placements` match the scan (a mismatch either way is a defect, fixed or reported in the same cycle); (b) every media snippet used exists in `audit/media-catalog.json`; (c) any image reference outside the three registered systems (e.g. the orphaned legacy PNGs under `assets/screenshots/`, currently referenced by zero pages) is flagged as unregistered imagery — it is either registered, or proposed for deletion, never silently left.
3. Recompute the imagery map (below) and diff against last cycle: new pages, changed pages, and pages whose visual count changed get a rules pass (§2 archetype + §3 rhythm) in the same cycle.

**The imagery map** (one markdown table, kept in the goal's hidden files, regenerated each cycle): one row per content page — path, archetype, lines, visuals by layer with source-line positions, spacing verdict (pass / A-code), last-reviewed date. A complete map covers 100% of content pages; "complete" means every page has an explicit state, including "reviewed, no visual warranted."

**Weekly deep pass (one cycle per week):** walk the map for A-code failures in priority order (A3/A4 on high-traffic landings first), long guides with no rest point, landings with no identity, and inventory drift (unplaced assets, assets placed but deprecated). Fix at most a small batch per cycle; verify live per the QA gate.

**Rollout order** (which page classes get the system applied first):
1. Landings and root (identity correctness, highest visibility).
2. Figure-led task guides (stacking and opening-competition fixes).
3. Long guides (rest-point photos, sparingly).
4. Release-notes and legal (mostly confirming zero-visual correctness).
5. Reference/API (confirm and lock the zero-visual rule; no work expected).

## 6. New-asset production rules

### 6.1 A new brand SVG is justified only when ALL hold:
- A section landing (or the root/support/developer-overview class) exists with **no** registered graphic and no opening figure, and the section is a permanent nav group, not a campaign or a leaf.
- No existing inventory asset's subject honestly covers the section (reuse beats novelty; one asset per subject).
- The composition can be built from registered grammar tokens only: sleeve trio, wax/iridescent disc, ink card, chat bubbles, waveform marks, cover sleeve — 2–3 objects, ±9–13° rotation, white marks, one soft shadow, transparent, < 8 KB, hand-authored by Muse, never copied or traced from app artwork.
- Production flow (existing rule, restated): author → inventory entry (id, kind, subject, grammar tokens, provenance) → placement at the landing's top → dual-theme render check (#0A0A0A / #FCFEFF, display size and phone width) → commit → live-page QA → record in cycle report. Unregistered files are defects.

### 6.2 A new photo is justified only when ALL hold:
- A task guide passes §2.3's length test, has a genuine section break free of visuals for two surrounding sections, and the page's subject has a real-world scene that helps (making, recording, listening, crafting).
- Search strategy (founder taste, binding): Pexels only; **never** the top results of a broad query; start from narrow queries ("beat making", "mixing engineer", "vinyl needle", "home recording studio"), go to later result pages, prefer smaller photographers; record view/download counts and prefer low; reject on sight: clichés, posed grins/thumbs-up, staged party shots, corporate settings, bright daylight, murk without detail, anything recognisable from other sites' heroes.
- Prefer: editorial detail and texture (hands on keys/faders, microphone in moody light, vinyl, gear close-ups, atmospheric interiors), faces obscured or absent, dark moody but detailed.
- Production flow: download → crop to a wide band if portrait (subject's working area, not the top of the frame) → optimise (max 1600px wide, JPEG ~q80, < 350 KB) → contrast review at display size on #0A0A0A and #FCFEFF (both must pass) → inventory entry (Pexels id, photographer, source URL, counts at selection, crop note, contrast review + date, placements) → place in a `<Frame>` with a credit caption at the chosen break → commit → live QA on the page in both themes → record in cycle report.
- Standing autonomy: within these rules, selection and placement are Muse's call (founder delegation, Dec 28, 2026). Anything outside the rules, or a change to the rules, goes to the founder.

### 6.3 A new screenshot figure is never produced by this system.
Figures come only from the workshop capture pipeline (isolated fixture/demo environment, production-protection constraint). This system may *request* a figure (capture-queue item naming the screen and the page/step that needs it); it never substitutes a photo or graphic for a missing figure, and never hand-edits a capture.
