import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, fonts } from '@/theme';

/** Scrollable page body with the prototype's `.sect` padding and optional lead line. */
export function Section({ lead, children }: { lead?: string; children: ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.sect, { paddingBottom: 30 + insets.bottom }]}
    >
      {lead ? <Text style={styles.lead}>{lead}</Text> : null}
      {children}
    </ScrollView>
  );
}

/** Tappable row with a big number/date block on the left — used by Events. */
export function BlockRow({
  big,
  small,
  title,
  meta,
  summary,
  onPress,
  accessibilityHint,
}: {
  big: string;
  small: string;
  title: string;
  meta: string;
  summary?: string;
  onPress: () => void;
  accessibilityHint?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="link"
      accessibilityHint={accessibilityHint}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={styles.block}>
        <Text style={styles.blockBig}>{big}</Text>
        <Text style={styles.blockSmall}>{small}</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.meta}>{meta}</Text>
        {summary ? (
          <Text style={styles.summary} numberOfLines={2}>
            {summary}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

/** Short mono label on the left — used by the Cafeteria menu. */
export function LabelRow({ label, title, meta }: { label: string; title: string; meta: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.body}>
        <Text style={[styles.title, { fontSize: 16 }]}>{title}</Text>
        <Text style={styles.meta}>{meta}</Text>
      </View>
    </View>
  );
}

export const shared = StyleSheet.create({
  lead: { fontFamily: fonts.serif, fontSize: 13, color: colors.muted, marginBottom: 16 },
});

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  sect: { paddingHorizontal: 20, paddingTop: 18 },
  lead: shared.lead,
  row: {
    flexDirection: 'row',
    gap: 14,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
  },
  pressed: { opacity: 0.7 },
  block: { width: 52, alignItems: 'center' },
  blockBig: { fontFamily: fonts.displayBold, fontSize: 22, color: colors.ivy, lineHeight: 26 },
  blockSmall: { fontFamily: fonts.mono, fontSize: 10, color: colors.brass },
  label: { fontFamily: fonts.mono, fontSize: 12, color: colors.brass, width: 64, paddingTop: 2 },
  body: { flex: 1 },
  title: { fontFamily: fonts.display, fontSize: 15, color: colors.ink },
  meta: { fontFamily: fonts.mono, fontSize: 11, color: colors.faint, marginTop: 3 },
  summary: { fontFamily: fonts.serif, fontSize: 13, color: colors.muted, marginTop: 5, lineHeight: 18 },
});
