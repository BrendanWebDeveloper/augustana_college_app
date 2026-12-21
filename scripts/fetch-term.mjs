// Reads Augustana's academic calendar and writes the home screen's term line to data/term.json,
// as a list of dates and the label that starts on each one, e.g. "FALL SEMESTER · WEEK 6".
// Runs once a day from .github/workflows/news.yml; run locally with `npm run term`.
// If the college rewords the calendar, the row patterns in readYear() are what need updating.

import { clean, fetchPage, save, SITE } from './lib.mjs';

const PAGE = `${SITE}/academics/calendar`;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const TERMS = [
  [/^Fall/, 'FALL SEMESTER'],
  [/^January/, 'J-TERM'],
  [/^Spring/, 'SPRING SEMESTER'],
  [/^May/, 'MAY TERM'],
  [/^Summer/, 'SUMMER SESSION'],
];

// Academic years turn over in summer, so from July on the current one starts this year.
const now = new Date();
const firstYear = now.getMonth() >= 6 ? now.getFullYear() : now.getFullYear() - 1;

const items = [{ start: `${firstYear}-07-01`, label: 'SUMMER BREAK' }, ...(await readYear(firstYear))];
try {
  // Next year's calendar carries the app through the summer. It may not be posted yet.
  items.push(...(await readYear(firstYear + 1)));
} catch (error) {
  console.warn(`Skipping next year's calendar: ${error.message}`);
}
await save('term', PAGE, items);

async function readYear(year) {
  const html = await fetchPage(`${PAGE}/${year}-${String(year + 1).slice(2)}`);
  const terms = html
    .split('<h3 class="accordion-toggle">')
    .slice(1)
    .map((section) => readTerm(section, year))
    .filter(Boolean);
  for (const needed of ['FALL SEMESTER', 'SPRING SEMESTER']) {
    if (!terms.some((t) => t.name === needed)) throw new Error(`No ${needed} dates found for ${year}`);
  }

  const labels = new Map(); // date -> label that starts that day
  terms.forEach((term, i) => {
    // After a term's last day, unless the calendar names a break that starts then.
    const next = terms[i + 1]?.name;
    labels.set(key(addDays(term.end, 1)), !next || next === 'SUMMER SESSION' ? 'SUMMER BREAK' : 'BREAK');
    for (const [date, label] of term.labels) labels.set(date, label);
  });
  return [...labels].sort(([a], [b]) => a.localeCompare(b)).map(([start, label]) => ({ start, label }));
}

function readTerm(section, year) {
  const heading = clean(section.split('</h3>')[0]);
  const name = TERMS.find(([pattern]) => pattern.test(heading))?.[1];
  // Each row is: what happens | the college's week code (missing in summer) | when.
  const rows = section
    .split(/<tr[^>]*>/)
    .slice(1)
    .map((row) => row.split('</tr>')[0].split(/<td[^>]*>/).slice(1).map(clean))
    .map((cells) => ({ what: cells[0] ?? '', code: cells.length > 2 ? cells[1] : '', when: cells.at(-1) ?? '' }));

  // The calendar leaves out years: a fall section runs from July into January.
  const yearOf = (month) => (name === 'FALL SEMESTER' && month >= 6 ? year : year + 1);
  const find = (pattern) => {
    const row = rows.find((r) => pattern.test(r.what));
    return row && dateRange(row.when, yearOf, true);
  };

  const classes = find(/^(?!.*travel).*classes begin/i);
  const lastDay = find(/^#?(last day of (14-week|summer session)|classes end)/i);
  if (!name || !classes || !lastDay) return null; // e.g. a summer that isn't planned yet
  const exams = find(/^exam week/i);
  // Code "B" marks breaks from the term itself, not days off within a week.
  const breaks = rows
    .filter((r) => /break \(/i.test(r.what) && /^B/.test(r.code))
    .map((r) => ({ label: r.what.split(' (')[0].toUpperCase(), ...dateRange(r.when, yearOf, true) }));

  const labels = new Map();
  const weekOf = new Map(); // Monday -> week number
  let week = 0;
  for (let monday = mondayOf(classes.start); monday <= lastDay.end; monday = addDays(monday, 7)) {
    // A full week off doesn't use up a week number.
    if (breaks.some((b) => b.start <= monday && b.end >= addDays(monday, 4))) continue;
    weekOf.set(key(monday), ++week);
    const start = monday < classes.start ? classes.start : monday;
    // The calendar doesn't number summer weeks.
    if (name !== 'SUMMER SESSION') labels.set(key(start), `${name} · WEEK ${week}`);
    else if (week === 1) labels.set(key(start), name);
  }
  if (exams) labels.set(key(exams.start), `${name} · EXAM WEEK`);
  for (const b of breaks) {
    const after = addDays(b.end, 1);
    const resumes = weekOf.get(key(mondayOf(after)));
    labels.delete(key(b.end)); // the week starts late when a break runs into it
    labels.set(key(b.start), b.label);
    if (resumes && after <= lastDay.end) labels.set(key(after), `${name} · WEEK ${resumes}`);
  }

  checkWeeks(name, rows, yearOf, weekOf);
  return { name, end: exams?.end ?? lastDay.end, labels };
}

/** Compare our week numbers with the ones the college prints. It has the odd typo, so allow a few. */
function checkWeeks(name, rows, yearOf, weekOf) {
  let right = 0;
  const wrong = [];
  for (const { what, code, when } of rows) {
    if (!/^\d+$/.test(code)) continue;
    const range = dateRange(when, yearOf, false);
    if (!range || key(range.start) !== key(range.end)) continue;
    const week = weekOf.get(key(mondayOf(range.start)));
    if (week === Number(code)) right++;
    else wrong.push(`${when} is week ${code}, not ${week} (${what.slice(0, 40)})`);
  }
  if (wrong.length > 0) console.warn(`${name}: ${right} week numbers match; differs: ${wrong.join('; ')}`);
  if (wrong.length > Math.max(1, right / 10)) throw new Error(`${name} week numbers don't match the college's calendar.`);
}

/** Reads "7 a.m. Monday, Aug. 31", "Monday-Friday, Dec. 7-11" or "Saturday, Dec. 12 - Sunday, Jan. 3". */
function dateRange(text, yearOf, strict) {
  const dates = [...text.matchAll(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.? *(\d+)(?:-(\d+))?/g)].flatMap(
    ([, name, first, last]) => {
      const month = MONTHS.indexOf(name);
      return [first, last].filter(Boolean).map((day) => new Date(Date.UTC(yearOf(month), month, Number(day))));
    },
  );
  if (dates.length === 0) {
    if (strict) throw new Error(`Can't read a date from "${text}"`);
    return null;
  }
  // The weekday catches a wrong year or a typo.
  const weekday = text.match(/(Sun|Mon|Tues|Wednes|Thurs|Fri|Satur)day/)?.[0];
  if (strict && weekday && WEEKDAYS[dates[0].getUTCDay()] !== weekday) {
    throw new Error(`"${text}" doesn't fall on a ${weekday} in ${dates[0].getUTCFullYear()}`);
  }
  return { start: dates[0], end: dates.at(-1) };
}

function addDays(date, days) {
  return new Date(date.getTime() + days * 24 * 60 * 60 * 1000);
}

function mondayOf(date) {
  return addDays(date, -((date.getUTCDay() + 6) % 7));
}

function key(date) {
  return date.toISOString().slice(0, 10);
}
