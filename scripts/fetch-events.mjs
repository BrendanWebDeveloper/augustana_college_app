// Reads Augustana's upcoming events and writes them to data/events.json.
// Runs once a day from .github/workflows/news.yml; run locally with `npm run events`.
// If the college redesigns the page, the patterns in parseItem() are what need updating.

import { clean, fetchPage, listItems, match, save, SITE } from './lib.mjs';

const PAGE = `${SITE}/about-us/events`;
const MAX_PAGES = 20; // safety stop; the site normally has about 5 pages of 10 events

const chunks = [];
for (let page = 0; page < MAX_PAGES; page++) {
  const html = await fetchPage(`${PAGE}?page=${page}`);
  chunks.push(...listItems(html));
  if (!html.includes('rel="next"')) break;
}

const parsed = chunks.map(parseItem).filter((item) => item.title && item.url && item.start && item.day);
// An event can appear on two pages if the list shifts while we're reading it.
const items = [...new Map(parsed.map((item) => [item.url, item])).values()];

await save('events', PAGE, items);

function parseItem(chunk) {
  const href = match(chunk, /class="post__title"><a href="([^"]+)"/);
  // The page shows campus time, e.g. "Monday, January 11, 2027 • 7:00 am". Keeping that text
  // means the app shows the right time even on a phone set to another time zone.
  const when = clean(match(chunk, /<time[^>]*>([\s\S]*?)<\/time>/));
  const [, weekday = '', month = '', day = '', time = ''] =
    when.match(/^(\w+), (\w+) (\d+), \d{4}(?: • (.+))?$/) ?? [];
  return {
    title: clean(match(chunk, /class="post__title">[\s\S]*?<span>([\s\S]*?)<\/span>/)),
    url: href && new URL(href, SITE).href,
    start: match(chunk, /<time datetime="([^"]+)"/),
    weekday,
    month,
    day,
    time,
    summary: clean(match(chunk, /<p>([\s\S]*?)<\/p>/)),
  };
}
