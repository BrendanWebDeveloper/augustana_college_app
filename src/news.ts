import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';

// Copy of data/news.json included in the app, so News works on first launch with no internet.
import bundledNews from '../data/news.json';

export type NewsItem = {
  title: string;
  url: string;
  date: string;
  summary: string;
  image: string | null;
};

export type NewsData = {
  source: string;
  updatedAt: string;
  items: NewsItem[];
};

// data/news.json in the GitHub repo, refreshed daily by .github/workflows/news.yml.
const NEWS_URL =
  'https://raw.githubusercontent.com/BrendanWebDeveloper/augustana_college_app/main/data/news.json';
const CACHE_KEY = 'news-cache-v1';
// The source only changes once a day, so checking every few hours is plenty.
const MAX_AGE_MS = 6 * 60 * 60 * 1000;

type Cache = { fetchedAt: number; data: NewsData };

function isNewsData(value: unknown): value is NewsData {
  const v = value as NewsData;
  return !!v && typeof v.updatedAt === 'string' && Array.isArray(v.items);
}

/**
 * Shows the newest news available: saved copy on the phone, or the bundled copy,
 * then quietly downloads a fresh copy if the saved one is more than a few hours old.
 */
export function useNews() {
  const [data, setData] = useState<NewsData>(bundledNews as NewsData);
  const [refreshing, setRefreshing] = useState(false);
  const [failed, setFailed] = useState(false);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetch(NEWS_URL);
      const json: unknown = await res.json();
      if (!res.ok || !isNewsData(json)) throw new Error(`Bad news response (${res.status})`);
      setData(json);
      setFailed(false);
      const cache: Cache = { fetchedAt: Date.now(), data: json };
      await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(cache));
    } catch {
      // Offline or GitHub unreachable: keep showing what we already have.
      setFailed(true);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    (async () => {
      let fetchedAt = 0;
      try {
        const raw = await AsyncStorage.getItem(CACHE_KEY);
        const cache = raw ? (JSON.parse(raw) as Cache) : null;
        if (cache && isNewsData(cache.data)) {
          fetchedAt = cache.fetchedAt;
          // The bundled copy can be newer than an old saved copy after an app update.
          if (cache.data.updatedAt > (bundledNews as NewsData).updatedAt) setData(cache.data);
        }
      } catch {
        // Unreadable cache: fall through and download.
      }
      if (Date.now() - fetchedAt > MAX_AGE_MS) refresh();
    })();
  }, [refresh]);

  return { data, refreshing, failed, refresh };
}
