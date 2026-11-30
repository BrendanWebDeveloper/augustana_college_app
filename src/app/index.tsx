import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { sections } from '@/data';
import { colors, fonts } from '@/theme';

export default function Home() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingBottom: 32 + insets.bottom }]}
    >
      <Text style={styles.tagline}>Everything on campus, one tap away.</Text>

      {/* router.push instead of <Link asChild>: Link adds a wrapper that stops flex:1 from stretching the card. */}
      {sections.map((s) => (
        <Pressable
          key={s.route}
          onPress={() => router.push(`/${s.route}`)}
          accessibilityRole="link"
          style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
        >
          <Text style={styles.label}>{s.label}</Text>
          <Text style={styles.note}>{s.note}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  // flexGrow + flex:1 on each card splits the screen height evenly between the cards.
  // minHeight keeps them tappable on short screens, where the page scrolls instead.
  content: { flexGrow: 1, paddingHorizontal: 28, paddingTop: 24, gap: 14 },
  tagline: {
    fontFamily: fonts.serif,
    fontSize: 15,
    color: colors.muted,
    textAlign: 'center',
    marginBottom: 6,
  },
  card: {
    flex: 1,
    minHeight: 76,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
  },
  cardPressed: { backgroundColor: colors.pressed },
  label: { fontFamily: fonts.displaySemi, fontSize: 22, color: colors.ivy, textAlign: 'center' },
  note: { fontFamily: fonts.mono, fontSize: 11, color: colors.faint, marginTop: 4, textAlign: 'center' },
});
