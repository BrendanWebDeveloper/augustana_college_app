import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { sections } from '@/data';
import { colors, fonts } from '@/theme';

export default function Home() {
  return (
    <ScrollView style={styles.screen}>
      <View style={styles.hero}>
        <Text style={styles.wordmark}>Augustana</Text>
        <Text style={styles.tagline}>Everything on campus, one tap away.</Text>
      </View>

      <View style={styles.directory}>
        {sections.map((s, i) => (
          <Link key={s.route} href={`/${s.route}`} asChild>
            <Pressable style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
              <Text style={styles.code}>{String(i + 1).padStart(2, '0')}</Text>
              <Text style={styles.label}>{s.label}</Text>
              <Text style={styles.note}>{s.note}</Text>
              <Text style={styles.arrow}>›</Text>
            </Pressable>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  hero: { paddingHorizontal: 20, paddingTop: 26, paddingBottom: 10 },
  wordmark: { fontFamily: fonts.displayBold, fontSize: 34, color: colors.ivy, lineHeight: 40 },
  tagline: { fontFamily: fonts.serif, fontSize: 14, color: colors.muted, marginTop: 8, maxWidth: 220 },
  directory: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line, marginTop: 18 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
    backgroundColor: colors.cream,
  },
  rowPressed: { backgroundColor: colors.pressed },
  code: { fontFamily: fonts.monoMedium, fontSize: 13, color: colors.brass, width: 26 },
  label: { fontFamily: fonts.displaySemi, fontSize: 19, color: colors.ivy, flex: 1 },
  note: { fontFamily: fonts.mono, fontSize: 11, color: colors.faint, textAlign: 'right' },
  arrow: { color: colors.clay, fontSize: 22 },
});
