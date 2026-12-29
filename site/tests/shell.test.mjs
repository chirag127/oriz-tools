// Build-output check for the tools hub: kit header, sidebar, link cards and footer (run after `pnpm build`).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const html = readFileSync(new URL('../out/index.html', import.meta.url), 'utf8');
const GROUPS = ['ai', 'audio', 'calc', 'convert', 'design', 'dev', 'files', 'images', 'security', 'text', 'video', 'web'];

const block = (re) => {
  const m = html.match(re);
  assert.ok(m, `missing ${re}`);
  return m[0];
};

test('header is the kit header with no pills and nothing sticky', () => {
  const header = block(/<header data-oriz-header[\s\S]*?<\/header>/);
  assert.doesNotMatch(header, /rounded-full/);
  assert.doesNotMatch(html, /\bsticky\b/);
});

test('kit sidebar lists the 12 tool groups', () => {
  const nav = block(/<nav aria-label="Tool groups" class="[^"]*border-r[\s\S]*?<\/nav>/);
  for (const g of GROUPS) assert.match(nav, new RegExp(`href="/tools/${g}/"`), `sidebar link /tools/${g}/`);
  assert.match(nav, /data-oriz-sidebar-heading/);
});

test('hub cards are kit link cards with a description each', () => {
  for (const g of GROUPS) {
    assert.match(html, new RegExp(`<a href="/tools/${g}/" class="[^"]*rounded-xl border`), `card for /tools/${g}/`);
  }
  assert.equal((html.match(/data-oriz-card-description/g) ?? []).length, GROUPS.length);
  assert.doesNotMatch(html, /rounded-full/);
});

test('one search only: no page search box', () => {
  assert.doesNotMatch(html, /id="tool-search"/);
  assert.doesNotMatch(html, /type="search"/);
});

test('kit footer says MIT, links Cookies, and no AGPL', () => {
  const footer = block(/<footer[\s\S]*?<\/footer>/);
  assert.match(footer, /href="\/"[^>]*>Oriz home<\/a>/);
  assert.match(footer, /© \d{4} Oriz by Chirag Singhal\. Open source under/);
  assert.match(footer, /href="https:\/\/github\.com\/chirag127\/oriz-tools"[^>]*>MIT<\/a>/);
  assert.match(footer, /href="\/legal\/cookies\/"[^>]*>Cookies</);
  assert.doesNotMatch(html, /\bAGPL\b/);
  assert.doesNotMatch(html, /Cookie policy/);
});
