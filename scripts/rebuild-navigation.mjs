import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

// docs.json owns navigation. This module is the structural contract the live
// navigation must satisfy, following the founder's Dec 27, 2026
// proactive-navigation directive: task-named groups, primary pages promoted
// into the sidebar, and no fixed page cap. The one-time page-replacement
// migration that used to live here completed in Dec 2026 and was retired;
// navigation is now authored directly in docs.json and validated here.
// Never reconstruct releases or delete page files.

export const EXPECTED_TABS = ['Help Center', "What's New", 'API & Developers'];

export const EXPECTED_HELP_GROUPS = [
  'Start Here',
  'Discover & Play',
  'Library & Community',
  'Licensing & Plans',
  'Producer Setup',
  'Grow & Get Paid',
  'Account & Notifications',
  'Trust & Support',
];

// Floor, not a cap: the Dec 27, 2026 expansion brought Help Center to 212
// pages. A drop below this floor means promoted pages were lost silently
// (as happened once in commit ddc7ae3's predecessor) and must be reviewed.
export const MIN_HELP_PAGES = 200;
export const MIN_HELP_GROUP_PAGES = 10;

// Recursively collect page paths from a group's pages array. Entries are
// either page path strings or sub-group objects ({group, pages, ...}).
// Shape problems are appended to `problems` instead of thrown.
export function walkPages(pages, problems = [], where = 'pages') {
  const found = [];
  if (!Array.isArray(pages) || pages.length === 0) {
    problems.push(`${where}: expected a non-empty pages array.`);
    return found;
  }
  for (const entry of pages) {
    if (typeof entry === 'string') {
      if (!entry) problems.push(`${where}: empty page path.`);
      else found.push(entry);
    } else if (entry && typeof entry === 'object' && !Array.isArray(entry)) {
      if (typeof entry.group !== 'string' || !entry.group) {
        problems.push(`${where}: sub-group is missing its name.`);
      }
      found.push(...walkPages(entry.pages, problems, `${where} > ${entry.group ?? 'unnamed'}`));
    } else {
      problems.push(`${where}: page entries must be paths or sub-groups.`);
    }
  }
  return found;
}

export function validateNavigation(config) {
  const problems = [];
  const tabs = config?.navigation?.tabs;
  if (!Array.isArray(tabs) || tabs.length === 0) {
    problems.push('navigation.tabs: expected a non-empty tabs array.');
    return problems;
  }
  const tabNames = tabs.map((tab) => tab?.tab);
  if (JSON.stringify(tabNames) !== JSON.stringify(EXPECTED_TABS)) {
    problems.push(`navigation.tabs: expected tabs ${JSON.stringify(EXPECTED_TABS)} in order, found ${JSON.stringify(tabNames)}.`);
  }
  const seen = new Map();
  for (const tab of tabs) {
    if (!Array.isArray(tab?.groups) || tab.groups.length === 0) {
      problems.push(`tab ${tab?.tab ?? 'unnamed'}: expected a non-empty groups array.`);
      continue;
    }
    for (const group of tab.groups) {
      const where = `${tab.tab} > ${group?.group ?? 'unnamed'}`;
      if (typeof group?.group !== 'string' || !group.group) {
        problems.push(`${tab.tab}: a group is missing its name.`);
      }
      for (const page of walkPages(group?.pages, problems, where)) {
        if (seen.has(page)) {
          problems.push(`${where}: page listed twice (also in ${seen.get(page)}).`);
        } else {
          seen.set(page, where);
        }
      }
    }
  }
  const help = tabs.find((tab) => tab?.tab === 'Help Center');
  if (help?.groups) {
    const groupNames = help.groups.map((group) => group?.group);
    if (JSON.stringify(groupNames) !== JSON.stringify(EXPECTED_HELP_GROUPS)) {
      problems.push(`Help Center: expected groups ${JSON.stringify(EXPECTED_HELP_GROUPS)} in order, found ${JSON.stringify(groupNames)}.`);
    }
    let total = 0;
    for (const group of help.groups) {
      const count = walkPages(group?.pages, []).length;
      total += count;
      if (count < MIN_HELP_GROUP_PAGES) {
        problems.push(`Help Center > ${group?.group}: only ${count} pages; expected at least ${MIN_HELP_GROUP_PAGES}.`);
      }
    }
    if (total < MIN_HELP_PAGES) {
      problems.push(`Help Center: ${total} pages is below the ${MIN_HELP_PAGES}-page floor from the Dec 27, 2026 expansion; promoted pages may have been lost.`);
    }
  }
  return problems;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  if (args.some((arg) => arg !== '--check') || args.length > 1) {
    throw new Error('Usage: node scripts/rebuild-navigation.mjs [--check]. The page-replacement migration retired in Dec 2026; navigation is authored directly in docs.json and this script only validates it.');
  }
  const docsPath = path.resolve(import.meta.dirname, '../docs.json');
  const current = JSON.parse(fs.readFileSync(docsPath, 'utf8'));
  const problems = validateNavigation(current);
  if (problems.length === 0) {
    console.log('Navigation satisfies the structural contract.');
  } else {
    for (const problem of problems) console.error(`- ${problem}`);
    process.exitCode = 1;
  }
}
