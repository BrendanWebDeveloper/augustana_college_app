import { useState } from 'react';
import { Linking, RefreshControl, ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BlockRow, shared } from '@/components/Rows';
import { useEvents } from '@/events';
import { colors } from '@/theme';

// The site only lists start times, so keep an event on screen for a few hours after it begins.
const KEEP_AFTER_START_MS = 3 * 60 * 60 * 1000;

export default function EventsScreen() {
  const insets = useSafeAreaInsets();
  const { data, refreshing, failed, refresh } = useEvents();
  const [openedAt] = useState(() => Date.now());

  const upcoming = data.items.filter((e) => Date.parse(e.start) + KEEP_AFTER_START_MS > openedAt);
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

      {upcoming.length === 0 ? <Text style={shared.lead}>No upcoming events right now.</Text> : null}

      {upcoming.map((e) => (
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
});
