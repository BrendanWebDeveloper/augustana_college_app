import bundledEvents from '../data/events.json';
import { useFeed, type Feed, type FeedData } from './feed';

export type EventCategory = 'sports' | 'arts' | 'student';

export type EventItem = {
  title: string;
  url: string;
  /** Exact start time (UTC), for hiding past events. Show the campus-time fields below instead. */
  start: string;
  weekday: string;
  month: string;
  day: string;
  time: string;
  summary: string;
  /** Set by scripts/fetch-events.mjs. Missing in files saved before the app had filters. */
  categories?: EventCategory[];
};

const eventsFeed: Feed<EventItem> = {
  file: 'events.json',
  cacheKey: 'events-cache-v1',
  bundled: bundledEvents as FeedData<EventItem>,
};

export const useEvents = () => useFeed(eventsFeed);
