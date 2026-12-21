// Helpers shared by the fetch-*.mjs scripts.

import { readFile, writeFile } from 'node:fs/promises';

export const SITE = 'https://www.augustana.edu';

export async function fetchPage(url, headers = {}) {
  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'AugieCampusApp/1.0 (student project; +https://github.com/BrendanWebDeveloper/augustana_college_app)',
      ...headers,
    },
  });
  if (!res.ok) throw new Error(`${url} returned HTTP ${res.status}`);
  return res.text();
}

/** The HTML of each entry on a list page. Each is wrapped in <div class="post-list-item">. */
export function listItems(html) {
  return html.split('<div class="post-list-item">').slice(1);
}

/**
 * Writes items to data/<name>.json, but only if they changed. That way updatedAt means
 * "when the content last changed" and the daily job has nothing to commit otherwise.
 */
export async function save(name, source, items) {
  // Never overwrite good data with an empty list — fail loudly so the change gets noticed.
  if (items.length === 0) {
    throw new Error(`Found 0 ${name}. The page layout may have changed; update parseItem().`);
  }

  const out = new URL(`../data/${name}.json`, import.meta.url);
  const previous = await readFile(out, 'utf8').then(JSON.parse, () => null);
  if (previous && JSON.stringify(previous.items) === JSON.stringify(items)) {
    console.log(`No changes (${items.length} ${name}).`);
    return;
  }
  const data = { source, updatedAt: new Date().toISOString(), items };
  await writeFile(out, JSON.stringify(data, null, 2) + '\n');
  console.log(`Saved ${items.length} ${name} to data/${name}.json`);
}

export function match(text, pattern) {
  return text.match(pattern)?.[1] ?? '';
}

/** Strip tags, decode HTML entities, and collapse whitespace. */
export function clean(text) {
  const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', ndash: '–', mdash: '—', hellip: '…' };
  return text
    .replace(/<[^>]+>/g, '')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&([a-z]+);/gi, (entity, name) => named[name.toLowerCase()] ?? entity)
    .replace(/\u200b/g, '') // invisible characters pasted into some descriptions
    .replace(/\s+/g, ' ')
    .trim();
}
