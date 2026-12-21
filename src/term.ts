import bundledTerm from '../data/term.json';
import { useFeed, type Feed } from './feed';
import { useToday } from './today';

/** A label for the home screen header, shown from `start` until the next one begins. */
type TermLabel = {
  /** Campus date, "YYYY-MM-DD". */
  start: string;
  label: string;
};

const termFeed: Feed<TermLabel> = {
  file: 'term.json',
  cacheKey: 'term-cache-v1',
  bundled: bundledTerm,
};

/** Where we are in the school year, e.g. "FALL SEMESTER · WEEK 6" or "WINTER BREAK". */
export function useTerm() {
  const { data } = useFeed(termFeed);
  const today = useToday();
  // Undefined if the saved calendar doesn't cover today.
  return data.items.findLast((item) => item.start <= today)?.label;
}
