// Reads Augustana's news page and writes the articles to data/news.json.
// Runs once a day from .github/workflows/news.yml; run locally with `npm run news`.
// Augustana has no news RSS feed, so this reads the page's article list instead.
// If the college redesigns the page, the patterns in parseItem() are what need updating.

import { clean, fetchPage, listItems, match, save, SITE } from './lib.mjs';

const PAGE = `${SITE}/about-us/news`;

const items = listItems(await fetchPage(PAGE))
  .map(parseItem)
  .filter((item) => item.title && item.url);

await save('news', PAGE, items);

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
