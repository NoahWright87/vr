import { COPY } from './src/content/copy.js';

/**
 * Static HTML pages can't import src/content/copy.js, so they name the entry
 * they want instead: {{copy:games.cubePop.title}}. This fills those in when
 * Vite serves or builds a page, so the words only ever live in copy.js.
 *
 * Text is HTML-escaped. `**word**` in an entry becomes <strong>word</strong>.
 * A name that doesn't match an entry fails the build.
 */
const PLACEHOLDER = /\{\{copy:([\w.]+)\}\}/g;

function lookup(copy, path) {
  let node = copy;
  for (const key of path.split('.')) node = node?.[key];
  return node && typeof node === 'object' && 'text' in node ? node : undefined;
}

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function fillCopy(html, copy = COPY, file = 'page') {
  return html.replace(PLACEHOLDER, (_, path) => {
    const entry = lookup(copy, path);
    if (!entry) throw new Error(`${file}: {{copy:${path}}} doesn't match an entry in src/content/copy.js`);
    return escapeHtml(entry.text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  });
}

export function copyHtml() {
  return {
    name: 'copy-html',
    transformIndexHtml: {
      order: 'pre',
      handler: (html, context) => fillCopy(html, COPY, context.path),
    },
  };
}
