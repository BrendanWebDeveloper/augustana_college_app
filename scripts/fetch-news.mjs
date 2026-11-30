// Reads Augustana's news page and writes the articles to data/news.json.
// Runs once a day from .github/workflows/news.yml; run locally with `npm run news`.
// Augustana has no news RSS feed, so this reads the page's article list instead.
// If the college redesigns the page, the patterns in parseItem() are what need updating.

import { readFile, writeFile } from 'node:fs/promises';

const SITE = 'https://www.augustana.edu';
const PAGE = `${SITE}/about-us/news`;
const OUT = new URL('../data/news.json', import.meta.url);

const res = await fetch(PAGE, {
  headers: {
    'User-Agent':
      'AugieCampusApp/1.0 (student project; +https://github.com/BrendanWebDeveloper/augustana_college_app)',
  },
});
if (!res.ok) throw new Error(`News page returned HTTP ${res.status}`);
const html = await res.text();

// Each article on the page is wrapped in <div class="post-list-item">.
const items = html
  .split('<div class="post-list-item">')
  .slice(1)
  .map(parseItem)
  .filter((item) => item.title && item.url);

// Never overwrite good data with an empty list — fail loudly so the change gets noticed.
if (items.length === 0) {
  throw new Error('Found 0 articles. The news page layout may have changed; update parseItem().');
}

// Leave the file untouched when the articles haven't changed, so updatedAt means
// "when the news last changed" and the daily job has nothing to commit.
const previous = await readFile(OUT, 'utf8').then(JSON.parse, () => null);
if (previous && JSON.stringify(previous.items) === JSON.stringify(items)) {
  console.log(`No changes (${items.length} articles).`);
} else {
  const data = { source: PAGE, updatedAt: new Date().toISOString(), items };
  await writeFile(OUT, JSON.stringify(data, null, 2) + '\n');
  console.log(`Saved ${items.length} articles to data/news.json`);
}

function parseItem(chunk) {
  const href = match(chunk, /class="post__title"><a href="([^"]+)"/);
  const image = match(chunk, /class="post__image" src="([^"]+)"/);
  return {
    title: clean(match(chunk, /class="post__title">[\s\S]*?<span>([\s\S]*?)<\/span>/)),
    url: href && new URL(href, SITE).href,
    date: clean(match(chunk, /class="post__metadata">([\s\S]*?)<\/span>/)),
    summary: clean(match(chunk, /<p>([\s\S]*?)<\/p>/)),
    image: image ? new URL(image, SITE).href : null,
  };
}

function match(text, pattern) {
  return text.match(pattern)?.[1] ?? '';
}

/** Strip tags, decode HTML entities, and collapse whitespace. */
function clean(text) {
  const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', ndash: '–', mdash: '—', hellip: '…' };
  return text
    .replace(/<[^>]+>/g, '')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&([a-z]+);/gi, (entity, name) => named[name.toLowerCase()] ?? entity)
    .replace(/\s+/g, ' ')
    .trim();
}
