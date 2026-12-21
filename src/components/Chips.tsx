import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { colors, fonts } from '@/theme';

type Props<Key extends string> = {
  options: { key: Key; label: string }[];
  selected: Key;
  onSelect: (key: Key) => void;
};

/** A sideways-scrolling row of buttons where one is selected. For pages with 20px side padding. */
export function Chips<Key extends string>({ options, selected, onSelect }: Props<Key>) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll} contentContainerStyle={styles.row}>
      {options.map(({ key, label }) => (
        <Pressable
          key={key}
          onPress={() => onSelect(key)}
          accessibilityRole="button"
          aria-selected={key === selected}
          style={[styles.chip, key === selected && styles.chipOn]}
        >
          <Text style={[styles.text, key === selected && styles.textOn]}>{label}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // Lets the buttons scroll to the screen edges, past the page padding.
  scroll: { flexGrow: 0, marginHorizontal: -20 },
  row: { paddingHorizontal: 20, gap: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
  },
  chipOn: { backgroundColor: colors.ivy, borderColor: colors.ivy },
  text: { fontFamily: fonts.mono, fontSize: 12, color: colors.ivy },
  textOn: { color: colors.white },
});
