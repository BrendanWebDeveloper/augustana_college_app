import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, fonts } from '@/theme';

type Props = {
  title: string;
  subtitle: string;
  onBack?: () => void;
};

export function TopBar({ title, subtitle, onBack }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingTop: insets.top + 12 }, !onBack && styles.centered]}>
      {onBack ? (
        <Pressable
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel="Back"
          hitSlop={10}
          style={styles.back}
        >
          <Text style={styles.backText}>←</Text>
        </Pressable>
      ) : null}
      {/* With no back button (home screen), the title is centered. */}
      <View style={!onBack && styles.centeredText}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: colors.ivy,
    paddingHorizontal: 20,
    paddingBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  back: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(243,238,225,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centered: { justifyContent: 'center' },
  centeredText: { alignItems: 'center' },
  backText: { fontFamily: fonts.mono, fontSize: 14, color: colors.cream },
  title: { fontFamily: fonts.displaySemi, fontSize: 19, color: colors.cream, letterSpacing: 0.2 },
  subtitle: { fontFamily: fonts.mono, fontSize: 10, color: colors.brass, marginTop: 2 },
});
