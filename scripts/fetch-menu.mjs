// Reads the Gerber dining hall menu and writes it to data/menu.json.
// Runs once a day from .github/workflows/news.yml; run locally with `npm run menu`.
// The college's menu page is a Knack app, so this reads the same public table the page shows
// (today and later) through Knack's API. If the college rebuilds the page, the IDs below change.

import { clean, fetchPage, save } from './lib.mjs';

const PAGE = 'https://augustana.net/csldining/new_app/';
const TABLE = 'https://api.knack.com/v1/pages/scene_9/views/view_11/records';
const HEADERS = {
  'X-Knack-Application-Id': '60945b268d9c04001b855719',
  'X-Knack-REST-API-KEY': 'knack', // not a secret: Knack's fixed value for public tables
};
const MEALS = ['Breakfast', 'Brunch', 'Lunch', 'Dinner'];

const records = [];
for (let page = 1, pages = 1; page <= pages; page++) {
  const json = JSON.parse(await fetchPage(`${TABLE}?rows_per_page=1000&page=${page}`, HEADERS));
  records.push(...json.records);
  pages = json.total_pages;
}

if (records.length === 0) {
  // Normal over long breaks. The app hides past days, so the old file is harmless.
  console.log('No menu posted; leaving data/menu.json as it is.');
} else {
  await save('menu', PAGE, records.map(parseItem).filter((item) => item.date && item.dishes.length > 0));
}

function parseItem(record) {
  const [month, day, year] = (record.field_3_raw?.date ?? '').split('/');
  return {
    date: year ? `${year}-${month}-${day}` : '',
    meals: [record.field_5_raw ?? []].flat().sort((a, b) => MEALS.indexOf(a) - MEALS.indexOf(b)),
    station: [record.field_4_raw ?? []].flat().join(', '),
    // One dish per line, with its dietary labels as staff typed them, e.g. "Pasta Salad (VGT)".
    dishes: (record.field_2_raw ?? '')
      .split(/\n|<br\s*\/?>/i)
      .map((line) => clean(line).replace(/(\S)\(/g, '$1 ('))
      .filter(Boolean),
    // Tags for the whole station, e.g. "Vegan (V)" or "Peanut Alert".
    tags: [record.field_6_raw ?? []].flat(),
  };
}
