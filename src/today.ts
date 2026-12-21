import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

/** The phone's date as "YYYY-MM-DD", to compare with dates in data/*.json. */
function todayKey() {
  const d = new Date();
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
}

/** Today's date, updated when the app is reopened after being left in the background. */
export function useToday() {
  const [today, setToday] = useState(todayKey);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') setToday(todayKey());
    });
    return () => subscription.remove();
  }, []);

  return today;
}
