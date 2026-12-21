import bundledMenu from '../data/menu.json';
import { useFeed, type Feed } from './feed';

/** What one station serves at one meal (or several, if the menu is the same). */
export type MenuItem = {
  /** Campus date, "YYYY-MM-DD". */
  date: string;
  meals: string[];
  station: string;
  dishes: string[];
  tags: string[];
};

const menuFeed: Feed<MenuItem> = {
  file: 'menu.json',
  cacheKey: 'menu-cache-v1',
  bundled: bundledMenu,
};

export const useMenu = () => useFeed(menuFeed);
