import { Pressable, type StyleProp, StyleSheet, Text, type ViewStyle } from 'react-native';

import { colors, fonts } from '@/theme';

type Props = {
  /** Small gold line above the main text, e.g. "TAP TO CALL FOR A RIDE". */
  kicker: string;
  title: string;
  onPress: () => void;
  accessibilityLabel: string;
  style?: StyleProp<ViewStyle>;
};

/** Full-width navy action button — used for Augie Aces' call and the Map's interactive link. */
export function BigButton({ kicker, title, onPress, accessibilityLabel, style }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [styles.button, style, pressed && styles.pressed]}
    >
      <Text style={styles.kicker}>{kicker}</Text>
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.ivy,
    borderRadius: 8,
    paddingVertical: 18,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  pressed: { opacity: 0.85 },
  kicker: { fontFamily: fonts.mono, fontSize: 11, color: colors.brass, letterSpacing: 0.5 },
  title: { fontFamily: fonts.displayBold, fontSize: 24, color: colors.cream, marginTop: 4, textAlign: 'center' },
});
