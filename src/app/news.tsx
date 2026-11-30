import { Image } from 'expo-image';
import { Linking, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { shared } from '@/components/Rows';
import { useNews } from '@/news';
import { colors, fonts } from '@/theme';

export default function NewsScreen() {
  const insets = useSafeAreaInsets();
  const { data, refreshing, failed, refresh } = useNews();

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
        {failed ? ' · offline, showing saved stories' : ''}
      </Text>

      {data.items.map((n) => (
        <Pressable
          key={n.url}
          onPress={() => Linking.openURL(n.url).catch(() => {})}
          accessibilityRole="link"
          accessibilityHint="Opens the full story in your browser"
          style={({ pressed }) => [styles.item, pressed && styles.pressed]}
        >
          {n.image ? (
            <Image source={n.image} style={styles.image} contentFit="cover" transition={150} />
          ) : null}
          <Text style={styles.tag}>{n.date.toUpperCase()}</Text>
          <Text style={styles.head}>{n.title}</Text>
          <Text style={styles.dek} numberOfLines={3}>
            {n.summary}
          </Text>
          <View style={styles.more}>
            <Text style={styles.moreText}>Read story ›</Text>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { paddingHorizontal: 20, paddingTop: 18 },
  item: { paddingVertical: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.line },
  pressed: { opacity: 0.7 },
  image: { width: '100%', aspectRatio: 16 / 9, borderRadius: 6, marginBottom: 10, backgroundColor: colors.mapBg },
  tag: { fontFamily: fonts.mono, fontSize: 10, color: colors.clay },
  head: { fontFamily: fonts.displaySemi, fontSize: 17, color: colors.ink, marginTop: 5, lineHeight: 21 },
  dek: { fontFamily: fonts.serif, fontSize: 13, color: colors.muted, marginTop: 6, lineHeight: 18 },
  more: { marginTop: 8 },
  moreText: { fontFamily: fonts.mono, fontSize: 11, color: colors.ivy },
});
