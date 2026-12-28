import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {test} from 'node:test';
import {
  EXPECTED_HELP_GROUPS,
  EXPECTED_TABS,
  MIN_HELP_PAGES,
  validateNavigation,
  walkPages,
} from './rebuild-navigation.mjs';

const config = JSON.parse(readFileSync(new URL('../docs.json', import.meta.url), 'utf8'));
const repoRoot = new URL('../', import.meta.url);

function allNavPages(cfg) {
  const pages = [];
  for (const tab of cfg.navigation.tabs) {
    for (const group of tab.groups) pages.push(...walkPages(group.pages, []));
  }
  return pages;
}

test('navigation keeps the three product tabs in order', () => {
  assert.deepEqual(config.navigation.tabs.map((tab) => tab.tab), EXPECTED_TABS);
});

test('the live navigation satisfies the structural contract', () => {
  assert.deepEqual(validateNavigation(config), []);
});

test('Help Center keeps its eight task-named groups', () => {
  const help = config.navigation.tabs.find((tab) => tab.tab === 'Help Center');
  assert.deepEqual(help.groups.map((group) => group.group), EXPECTED_HELP_GROUPS);
});

test('Help Center carries the expanded catalogue (floor, not a cap)', () => {
  const help = config.navigation.tabs.find((tab) => tab.tab === 'Help Center');
  const total = help.groups.reduce((sum, group) => sum + walkPages(group.pages, []).length, 0);
  assert(total >= MIN_HELP_PAGES, `Help Center has ${total} pages, below the ${MIN_HELP_PAGES}-page floor`);
});

test('no page is listed twice anywhere in navigation', () => {
  const pages = allNavPages(config);
  assert.equal(new Set(pages).size, pages.length);
});

test('every navigation page exists as a document file', () => {
  for (const page of allNavPages(config)) {
    assert(existsSync(new URL(`${page}.mdx`, repoRoot)), `missing file for navigation page ${page}`);
  }
});

test('validator rejects broken navigation shapes', () => {
  assert(validateNavigation({}).length > 0);
  assert(validateNavigation({navigation: {tabs: []}}).length > 0);
  const duplicated = structuredClone(config);
  duplicated.navigation.tabs[0].groups[0].pages.push(duplicated.navigation.tabs[0].groups[0].pages[0]);
  assert(validateNavigation(duplicated).some((problem) => problem.includes('listed twice')));
  const unnamed = structuredClone(config);
  delete unnamed.navigation.tabs[0].groups[0].group;
  assert(validateNavigation(unnamed).length > 0);
  const shrunk = structuredClone(config);
  shrunk.navigation.tabs[0].groups = shrunk.navigation.tabs[0].groups.slice(0, 2);
  assert(validateNavigation(shrunk).length > 0);
});
