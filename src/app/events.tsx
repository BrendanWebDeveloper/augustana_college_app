import { useState } from 'react';
import { Linking, RefreshControl, ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Chips } from '@/components/Chips';
import { BlockRow, shared } from '@/components/Rows';
import { useEvents, type EventCategory } from '@/events';
import { colors } from '@/theme';

// The site only lists start times, so keep an event on screen for a few hours after it begins.
const KEEP_AFTER_START_MS = 3 * 60 * 60 * 1000;

const FILTERS: { key: 'all' | EventCategory; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'sports', label: 'Sports' },
  { key: 'arts', label: 'Arts & Theatre' },
  { key: 'student', label: 'Student Life' },
];

export default function EventsScreen() {
  const insets = useSafeAreaInsets();
  const { data, refreshing, failed, refresh } = useEvents();
  const [openedAt] = useState(() => Date.now());
  const [filter, setFilter] = useState<'all' | EventCategory>('all');

  const upcoming = data.items.filter((e) => Date.parse(e.start) + KEEP_AFTER_START_MS > openedAt);
  const shown = filter === 'all' ? upcoming : upcoming.filter((e) => e.categories?.includes(filter));
  const updated = new Date(data.updatedAt).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
  });

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingBottom: 30 + insets.bottom }]}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.ivy} />}
    >
      <Text style={shared.lead}>
        From augustana.edu · updated {updated}
        {failed ? ' · offline, showing saved events' : ''}
      </Text>

      <Chips options={FILTERS} selected={filter} onSelect={setFilter} />

      {shown.length === 0 ? <Text style={[shared.lead, styles.empty]}>No upcoming events here right now.</Text> : null}

      {shown.map((e) => (
        <BlockRow
          key={e.url}
          big={e.day}
          small={e.month.slice(0, 3).toUpperCase()}
          title={e.title}
          meta={[e.weekday, e.time].filter(Boolean).join(' · ')}
          summary={e.summary}
          onPress={() => Linking.openURL(e.url).catch(() => {})}
          accessibilityHint="Opens the event details in your browser"
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { paddingHorizontal: 20, paddingTop: 18 },
  empty: { marginTop: 18 },
});
