import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { COPY } from '../src/content/copy.js';

const root = resolve(import.meta.dirname, '..');

/** Every CopyEntry under a branch of the tree, with its path. */
function entries(node, path = []) {
  if (Array.isArray(node)) return node.flatMap((child, i) => entries(child, [...path, i]));
  if (node && typeof node === 'object' && 'author' in node && 'text' in node) return [{ path: path.join('.'), entry: node }];
  return Object.entries(node).flatMap(([key, child]) => entries(child, [...path, key]));
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', mdash: '—', ndash: '–', hellip: '…', times: '×', middot: '·' };

/** The words a browser shows for a page: tags dropped, entities decoded, spaces collapsed. */
function visibleText(file) {
  return readFileSync(resolve(root, file), 'utf8')
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, name) => {
      if (name[0] === '#') return String.fromCodePoint(name[1].toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : Number(name.slice(1)));
      return ENTITIES[name] ?? match;
    })
    .replace(/\s+/g, ' ');
}

const squash = (text) => text.replace(/\s+/g, ' ').trim();

// Static HTML pages can't read copy.js, so their words are mirrored there.
// This keeps the two in step: change one, change the other.
const MIRRORS = [
  ['index.html', [COPY.site.name]],
  ['about/index.html', [COPY.about.title]],
  ['games/cube-pop/index.html', COPY.games.cubePop],
  ['games/punch-pop/index.html', COPY.games.punchPop],
  ['games/boundaries/index.html', COPY.games.boundaries],
  ['games/expansive-spaces/index.html', COPY.games.expansiveSpaces],
  ['games/impossible-spaces/index.html', COPY.games.impossibleSpaces],
  ['games/impossible-spaces/playground/index.html', COPY.games.impossiblePlayground],
  ['games/magic-hands/index.html', COPY.games.magicHands],
  ['games/model-viewer/index.html', COPY.games.modelViewer],
  ['primitives/actions/index.html', COPY.primitives.actions],
  ['primitives/multiplayer/index.html', COPY.primitives.multiplayer],
];

test('every copy entry says who wrote it', () => {
  const all = entries(COPY);
  assert.ok(all.length > 0);
  for (const { path, entry } of all) {
    assert.ok(entry.author === 'ai' || entry.author === 'noah', `${path} has author ${entry.author}`);
    assert.equal(typeof entry.text, 'string', `${path} text`);
    assert.ok(entry.text.trim().length > 0, `${path} is empty`);
  }
});

for (const [file, branch] of MIRRORS) {
  test(`${file} shows its copy.js words`, () => {
    const page = visibleText(file);
    for (const { path, entry } of entries(branch)) {
      assert.ok(page.includes(squash(entry.text)), `${file} no longer contains copy entry ${path || '(root)'}: "${entry.text}"`);
    }
  });
}
