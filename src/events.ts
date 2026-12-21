import bundledEvents from '../data/events.json';
import { useFeed, type Feed } from './feed';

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
};

const eventsFeed: Feed<EventItem> = {
  file: 'events.json',
  cacheKey: 'events-cache-v1',
  bundled: bundledEvents,
};

export const useEvents = () => useFeed(eventsFeed);
