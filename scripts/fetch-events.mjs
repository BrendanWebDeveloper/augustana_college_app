// Reads Augustana's upcoming events and writes them to data/events.json.
// Runs once a day from .github/workflows/news.yml; run locally with `npm run events`.
// If the college redesigns the page, the patterns in parseItem() are what need updating.

import { clean, fetchPage, listItems, match, save, SITE } from './lib.mjs';

const PAGE = `${SITE}/about-us/events`;
const MAX_PAGES = 20; // safety stop; the site normally has about 5 pages of 10 events

// The app's filters, and the "event type" options on the college's page that belong to each.
// Types left out (Admissions, Alumni, Faculty...) only appear under All.
const CATEGORIES = {
  sports: ['Athletics'],
  arts: ['Arts (literary, music and theatre)', 'Arts (visual)', 'Dance', 'Film', 'Literary', 'Music', 'Theatre'],
  student: [
    'Academic', 'Careers', 'Culture and connection', 'Discussion', 'Environment', 'Fitness', 'Food', 'Holiday',
    'Lecture/forum', 'Political', 'Social', 'Spiritual', 'Study away', 'Volunteer', 'Workshop',
  ],
};

const parsed = (await fetchList()).map(parseItem).filter((item) => item.title && item.url && item.start && item.day);
// An event can appear on two pages if the list shifts while we're reading it.
const events = [...new Map(parsed.map((item) => [item.url, item])).values()];

const categories = await fetchCategories();
const items = events.map(({ looksLike, ...item }) => ({
  ...item,
  categories: categories.get(item.url) ?? looksLike,
}));

await save('events', PAGE, items);

/** The HTML of every event on the list, optionally only those of one event type. */
async function fetchList(type = 'All') {
  const chunks = [];
  for (let page = 0; page < MAX_PAGES; page++) {
    const html = await fetchPage(`${PAGE}?event_type=${type}&page=${page}`);
    chunks.push(...listItems(html));
    if (!html.includes('rel="next"')) break;
  }
  return chunks;
}

/** Event URL -> its categories. The list doesn't show types, so ask the page for each type in turn. */
async function fetchCategories() {
  const select = match(await fetchPage(PAGE), /<select[^>]*name="event_type"[^>]*>([\s\S]*?)<\/select>/);
  const typeIds = new Map(
    [...select.matchAll(/<option value="(\d+)"[^>]*>([^<]*)/g)].map(([, id, name]) => [clean(name), id]),
  );
  if (typeIds.size === 0) throw new Error('Found no event types. The page layout may have changed.');

  const found = new Map();
  for (const [category, types] of Object.entries(CATEGORIES)) {
    for (const type of types) {
      if (!typeIds.has(type)) {
        console.warn(`The events page no longer has the type "${type}"; update CATEGORIES.`);
        continue;
      }
      for (const { url } of (await fetchList(typeIds.get(type))).map(parseItem)) {
        found.set(url, [...new Set([...(found.get(url) ?? []), category])]);
      }
    }
  }
  return found;
}

/** Best guess for events the college didn't give a type, which includes nearly all games. */
function guessCategories(title, summary, chunk) {
  const isGame =
    / vs\.? /i.test(title) || /\bteams? (plays?|participates?|competes?|hosts?)\b/i.test(summary) || chunk.includes('//athletics.augustana.edu');
  if (isGame) return ['sports'];
  if (/commencement|baccalaureate|symposium day|homecoming/i.test(title)) return ['student'];
  return [];
}

function parseItem(chunk) {
  const href = match(chunk, /class="post__title"><a href="([^"]+)"/);
  // The page shows campus time, e.g. "Monday, January 11, 2027 • 7:00 am". Keeping that text
  // means the app shows the right time even on a phone set to another time zone.
  const when = clean(match(chunk, /<time[^>]*>([\s\S]*?)<\/time>/));
  const [, weekday = '', month = '', day = '', time = ''] =
    when.match(/^(\w+), (\w+) (\d+), \d{4}(?: • (.+))?$/) ?? [];
  const title = clean(match(chunk, /class="post__title">[\s\S]*?<span>([\s\S]*?)<\/span>/));
  const summary = clean(match(chunk, /<p>([\s\S]*?)<\/p>/));
  return {
    title,
    url: href && new URL(href, SITE).href,
    start: match(chunk, /<time datetime="([^"]+)"/),
    weekday,
    month,
    day,
    time,
    summary,
    looksLike: guessCategories(title, summary, chunk),
  };
}
