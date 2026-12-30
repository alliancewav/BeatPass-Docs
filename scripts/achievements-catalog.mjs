#!/usr/bin/env node
/**
 * Achievements catalog — canonical metadata renderer / drift checker.
 *
 * Single source of truth: assets/brand/achievements.json
 * (one entry per achievement: name, description, group, kind, counts,
 * rarity tier, XP, artwork, anchor, table unlock summary).
 *
 * This script owns the structured fragments of
 * help/gamification/achievements/catalog.mdx:
 *   - the "collection at a glance" summary table (artwork thumbnails with
 *     tier accents, rarity chips),
 *   - each entry's hero plate (the artwork-forward block with the tier
 *     chip and XP chip), which replaced the bare 144px <img> line in the
 *     Dec 29, 2026 visual pass — a legacy bare <img> line is treated as
 *     drift and upgraded by `render`,
 *   - each entry's details line (**Group:** · **Kind:** · **Counts:** ·
 *     **Rarity:** · **XP:**), and
 *   - the chapter band in front of every group heading (badge count, XP
 *     total, tier dots — all computed from the canonical file).
 * The page's prose (group intros, "How to unlock" paragraphs, tips) is
 * editorial, lives in the MDX, and is never regenerated — that is why this
 * is a fragment renderer plus checker, not a whole-page generator.
 * Presentation (tier colours, plate styling) lives in style.css under the
 * "Achievements wiki" section; the colour tokens are the app's own
 * owner-authorized rarity palette — see BRAND-ASSETS.md, "Rarity colour
 * system".
 *
 * Usage (from the repo root):
 *   node scripts/achievements-catalog.mjs render   # rewrite owned fragments from the canonical file
 *   node scripts/achievements-catalog.mjs check    # exit 1 and list every drift from the canonical file
 *
 * Update procedure:
 *   - Change an XP/rarity value: edit that one value in
 *     assets/brand/achievements.json, run `render`, commit both files.
 *   - Add an achievement: copy its artwork into
 *     assets/brand/achievements/, add one entry to the canonical file,
 *     add its prose entry (heading, hero plate, description,
 *     how-to-unlock) to the catalog MDX, then run `render` and commit.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const DATA_PATH = join(root, "assets/brand/achievements.json");
const PAGE_PATH = join(root, "help/gamification/achievements/catalog.mdx");

const mode = process.argv[2];
if (!["render", "check"].includes(mode)) {
  console.error("usage: node scripts/achievements-catalog.mjs render|check");
  process.exit(2);
}

const data = JSON.parse(readFileSync(DATA_PATH, "utf8"));
const tiers = data.rarityTiers;
const achievements = data.achievements;
const fmtXp = (n) => `${n.toLocaleString("en-US")} XP`;
const tierChip = (a) => `<span className="bp-tier bp-tier--${a.rarity}">${a.rarityLabel}</span>`;

function expectedTable() {
  const lines = [
    "| Artwork | Achievement | How to unlock | Group | Rarity · XP |",
    "| --- | --- | --- | --- | --- |",
  ];
  for (const a of achievements) {
    lines.push(
      `| <img className="bp-ach-thumb bp-ach-thumb--${a.rarity}" src="${a.artwork}" alt="${a.name} achievement artwork" width="56" /> | [${a.name}](#${a.anchor}) | ${a.unlockSummary} | ${a.group} | ${tierChip(a)} · ${fmtXp(a.xp)} |`
    );
  }
  return lines.join("\n");
}

function expectedHero(a) {
  return [
    `<div className="bp-ach-hero bp-ach-hero--${a.rarity}">`,
    `<img className="bp-ach-art" src="${a.artwork}" alt="${a.name} achievement artwork" width="240" />`,
    `<div className="bp-ach-badges">${tierChip(a)}<span className="bp-ach-xp">${fmtXp(a.xp)}</span></div>`,
    `</div>`,
  ].join("\n");
}

function expectedDetails(a) {
  return `**Group:** ${a.group} · **Kind:** ${a.kind} · **Counts:** ${a.counts} · **Rarity:** ${a.rarityLabel} (Tier ${a.rarity}) · **XP:** ${fmtXp(a.xp)}`;
}

function groupsInOrder() {
  const order = [];
  for (const a of achievements) if (!order.includes(a.group)) order.push(a.group);
  return order;
}

function expectedBand(group) {
  const items = achievements.filter((a) => a.group === group);
  const total = items.reduce((sum, a) => sum + a.xp, 0);
  const present = [...new Set(items.map((a) => a.rarity))].sort((x, y) => x - y);
  const dots = present.map((t) => `<span className="bp-dot bp-dot--${t}"></span>`).join("");
  const noun = items.length === 1 ? "badge" : "badges";
  return `<div className="bp-chapter"><span className="bp-chapter-meta">${items.length} ${noun} · ${total.toLocaleString("en-US")} XP</span><span className="bp-chapter-dots">${dots}</span></div>`;
}

const problems = [];
let page = readFileSync(PAGE_PATH, "utf8");

// --- validate canonical data against its own tier map -------------------
for (const a of achievements) {
  if (tiers[String(a.rarity)] !== a.rarityLabel) {
    problems.push(`canonical: ${a.id} rarityLabel "${a.rarityLabel}" does not match tier ${a.rarity} ("${tiers[String(a.rarity)]}")`);
  }
  if (a.anchor !== a.id) problems.push(`canonical: ${a.id} anchor "${a.anchor}" != id`);
  const wantArt = `/assets/brand/achievements/achievement-${a.id}.webp`;
  if (a.artwork !== wantArt) problems.push(`canonical: ${a.id} artwork "${a.artwork}" != "${wantArt}"`);
}

// --- summary table --------------------------------------------------------
const tableRe = /\| Artwork \| Achievement \| How to unlock \| Group \|[^\n]*\n\| --- \| --- \| --- \| --- \|[^\n]*\n(?:\| <img [^\n]*\n?)+/;
const tableMatch = page.match(tableRe);
if (!tableMatch) {
  problems.push("catalog: summary table not found (header or rows unparseable)");
} else {
  const want = expectedTable() + "\n";
  if (tableMatch[0] !== want) {
    if (mode === "render") {
      page = page.replace(tableRe, want);
    } else {
      // pinpoint drifting rows
      const got = tableMatch[0].trimEnd().split("\n");
      const exp = want.trimEnd().split("\n");
      for (let i = 0; i < Math.max(got.length, exp.length); i++) {
        if (got[i] !== exp[i]) problems.push(`catalog table line ${i + 1} drift:\n  page:     ${got[i] ?? "<missing>"}\n  canonical: ${exp[i] ?? "<missing>"}`);
      }
    }
  }
}

// --- chapter bands ----------------------------------------------------------
for (const group of groupsInOrder()) {
  const band = expectedBand(group);
  const esc = group.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const headingRe = new RegExp(`(?:(<div className="bp-chapter">[^\\n]*</div>)\\n\\n)?(## ${esc}\\n)`);
  const m = page.match(headingRe);
  if (!m) {
    problems.push(`catalog: group heading "## ${group}" not found`);
    continue;
  }
  if (m[1] !== band) {
    if (mode === "render") {
      page = page.replace(headingRe, `${band}\n\n$2`);
    } else if (m[1]) {
      problems.push(`catalog: chapter band for "${group}" drift:\n  page:     ${m[1]}\n  canonical: ${band}`);
    } else {
      problems.push(`catalog: chapter band for "${group}" missing (want: ${band})`);
    }
  }
}

// --- entries ---------------------------------------------------------------
const entryRe = /<a id="(\w+)"><\/a>\n### ([^\n]+)\n\n(<div className="bp-ach-hero[^"]*">\n<img[^>]*>\n<div className="bp-ach-badges">[^\n]*<\/div>\n<\/div>|<img src="[^"]+"[^>]*>)\n\n\*([^*]+)\*\n\n\*\*How to unlock:\*\* [^\n]+\n\n(\*\*Group:\*\*[^\n]*)/g;
const seen = new Set();
let m;
while ((m = entryRe.exec(page)) !== null) {
  const [whole, slug, name, artBlock, desc, details] = m;
  const a = achievements.find((x) => x.id === slug);
  if (!a) { problems.push(`catalog: entry "${slug}" has no canonical record`); continue; }
  seen.add(slug);
  if (name !== a.name) problems.push(`catalog: ${slug} heading "${name}" != canonical "${a.name}"`);
  if (desc !== a.description) problems.push(`catalog: ${slug} description drift:\n  page:     ${desc}\n  canonical: ${a.description}`);
  const wantHero = expectedHero(a);
  let next = whole;
  if (artBlock !== wantHero) {
    if (mode === "render") {
      next = next.replace(artBlock, wantHero);
    } else if (artBlock.startsWith("<img")) {
      problems.push(`catalog: ${slug} still uses the legacy bare artwork line (hero plate missing)`);
    } else {
      problems.push(`catalog: ${slug} hero plate drift:\n  page:     ${artBlock.replaceAll("\n", " ")}\n  canonical: ${wantHero.replaceAll("\n", " ")}`);
    }
  }
  const wantDetails = expectedDetails(a);
  if (details !== wantDetails) {
    if (mode === "render") {
      next = next.replace(details, wantDetails);
    } else {
      problems.push(`catalog: ${slug} details drift:\n  page:     ${details}\n  canonical: ${wantDetails}`);
    }
  }
  if (mode === "render" && next !== whole) page = page.replace(whole, next);
}
for (const a of achievements) {
  if (!seen.has(a.id)) problems.push(`catalog: canonical achievement "${a.id}" has no entry on the page`);
}

if (mode === "render") {
  if (problems.length) {
    console.error("render aborted — fix these first:");
    for (const p of problems) console.error(" - " + p);
    process.exit(1);
  }
  writeFileSync(PAGE_PATH, page);
  console.log(`rendered summary table (${achievements.length} rows), chapter bands (${groupsInOrder().length} groups), hero plates and details lines into ${PAGE_PATH}`);
} else {
  if (problems.length) {
    console.error(`DRIFT: ${problems.length} problem(s) between assets/brand/achievements.json and the catalog page:`);
    for (const p of problems) console.error(" - " + p);
    process.exit(1);
  }
  console.log(`ok: catalog page matches canonical metadata for all ${achievements.length} achievements`);
}
