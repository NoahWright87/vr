import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve, relative } from 'node:path';
import { COPY } from '../src/content/copy.js';
import { fillCopy } from '../copy-html.js';

const root = resolve(import.meta.dirname, '..');

/** Every CopyEntry in the tree, with its path. */
function entries(node, path = []) {
  if (Array.isArray(node)) return node.flatMap((child, i) => entries(child, [...path, i]));
  if (node && typeof node === 'object' && 'author' in node && 'text' in node) return [{ path: path.join('.'), entry: node }];
  return Object.entries(node).flatMap(([key, child]) => entries(child, [...path, key]));
}

/** Every .html page in the repo, skipping dependencies, builds and vendored code. */
function htmlPages(dir = root) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((item) => {
    if (item.name.startsWith('.') || ['node_modules', 'dist', 'vendor'].includes(item.name)) return [];
    const path = resolve(dir, item.name);
    if (item.isDirectory()) return htmlPages(path);
    return item.name.endsWith('.html') ? [path] : [];
  });
}

test('every copy entry says who wrote it', () => {
  const all = entries(COPY);
  assert.ok(all.length > 0);
  for (const { path, entry } of all) {
    assert.ok(entry.author === 'ai' || entry.author === 'noah', `${path} has author ${entry.author}`);
    assert.equal(typeof entry.text, 'string', `${path} text`);
    assert.ok(entry.text.trim().length > 0, `${path} is empty`);
  }
});

test('every {{copy:...}} placeholder in an HTML page names a real entry', () => {
  const pages = htmlPages();
  let placeholders = 0;
  for (const page of pages) {
    const html = readFileSync(page, 'utf8');
    placeholders += (html.match(/\{\{copy:/g) ?? []).length;
    assert.doesNotThrow(() => fillCopy(html, COPY, relative(root, page)));
  }
  assert.ok(placeholders > 0, 'no placeholders found; did the pages stop using copy.js?');
});

test('fillCopy escapes HTML and turns **word** into bold', () => {
  const copy = { page: { line: { author: 'ai', text: 'Press **RIDE** & go <now>' } } };
  assert.equal(fillCopy('<p>{{copy:page.line}}</p>', copy), '<p>Press <strong>RIDE</strong> &amp; go &lt;now&gt;</p>');
});

test('fillCopy leaves pages without placeholders alone', () => {
  assert.equal(fillCopy('<p>{{ not a placeholder }}</p>', {}), '<p>{{ not a placeholder }}</p>');
});

test('fillCopy fails on a name that matches no entry', () => {
  assert.throws(() => fillCopy('{{copy:page.missing}}', { page: {} }, 'demo.html'), /demo\.html: \{\{copy:page\.missing\}\}/);
  assert.throws(() => fillCopy('{{copy:page}}', { page: {} }), /page/);
});
