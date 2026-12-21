import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';

/** Shape of the data/*.json files written by scripts/fetch-*.mjs. */
export type FeedData<Item> = {
  source: string;
  updatedAt: string;
  items: Item[];
};

export type Feed<Item> = {
  /** File name in the GitHub repo's data folder, refreshed daily by .github/workflows/news.yml. */
  file: string;
  cacheKey: string;
  /** Copy included in the app, so the screen works on first launch with no internet. */
  bundled: FeedData<Item>;
};

const DATA_URL = 'https://raw.githubusercontent.com/BrendanWebDeveloper/augustana_college_app/main/data/';
// The source only changes once a day, so checking every few hours is plenty.
const MAX_AGE_MS = 6 * 60 * 60 * 1000;

type Cache<Item> = { fetchedAt: number; data: FeedData<Item> };

function isFeedData<Item>(value: unknown): value is FeedData<Item> {
  const v = value as FeedData<Item>;
  return !!v && typeof v.updatedAt === 'string' && Array.isArray(v.items);
}

/**
 * Shows the newest data available: saved copy on the phone, or the bundled copy,
 * then quietly downloads a fresh copy if the saved one is more than a few hours old.
 * Define `feed` outside the component so it stays the same object between renders.
 */
export function useFeed<Item>(feed: Feed<Item>) {
  const [data, setData] = useState(feed.bundled);
  const [refreshing, setRefreshing] = useState(false);
  const [failed, setFailed] = useState(false);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetch(DATA_URL + feed.file);
      const json: unknown = await res.json();
      if (!res.ok || !isFeedData<Item>(json)) throw new Error(`Bad ${feed.file} response (${res.status})`);
      // The bundled copy can be newer than GitHub's, e.g. while testing changes before a push.
      setData(json.updatedAt > feed.bundled.updatedAt ? json : feed.bundled);
      setFailed(false);
      const cache: Cache<Item> = { fetchedAt: Date.now(), data: json };
      await AsyncStorage.setItem(feed.cacheKey, JSON.stringify(cache));
    } catch {
      // Offline or GitHub unreachable: keep showing what we already have.
      setFailed(true);
    } finally {
      setRefreshing(false);
    }
  }, [feed]);

  useEffect(() => {
    (async () => {
      let fetchedAt = 0;
      try {
        const raw = await AsyncStorage.getItem(feed.cacheKey);
        const cache = raw ? (JSON.parse(raw) as Cache<Item>) : null;
        if (cache && isFeedData<Item>(cache.data)) {
          fetchedAt = cache.fetchedAt;
          // The bundled copy can be newer than an old saved copy after an app update.
          if (cache.data.updatedAt > feed.bundled.updatedAt) setData(cache.data);
        }
      } catch {
        // Unreadable cache: fall through and download.
      }
      if (Date.now() - fetchedAt > MAX_AGE_MS) refresh();
    })();
  }, [feed, refresh]);

  return { data, refreshing, failed, refresh };
}
