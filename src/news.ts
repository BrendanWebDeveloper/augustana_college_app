import bundledNews from '../data/news.json';
import { useFeed, type Feed } from './feed';

export type NewsItem = {
  title: string;
  url: string;
  date: string;
  summary: string;
  image: string | null;
};

const newsFeed: Feed<NewsItem> = {
  file: 'news.json',
  cacheKey: 'news-cache-v1',
  bundled: bundledNews,
};

export const useNews = () => useFeed(newsFeed);
