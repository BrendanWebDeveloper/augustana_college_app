import { Linking, Pressable, StyleSheet, Text } from 'react-native';

import { LabelRow, Section } from '@/components/Rows';
import { aces } from '@/data';
import { colors, fonts } from '@/theme';

export default function AcesScreen() {
  // "tel:" links open the phone's dialer with the number filled in.
  const call = () => Linking.openURL(`tel:${aces.phone.replace(/\D/g, '')}`).catch(() => {});

  return (
    <Section lead={aces.lead}>
      <Pressable
        onPress={call}
        accessibilityRole="button"
        accessibilityLabel={`Call Augie Aces at ${aces.phone}`}
        style={({ pressed }) => [styles.call, pressed && styles.callPressed]}
      >
        <Text style={styles.callLabel}>TAP TO CALL FOR A RIDE</Text>
        <Text style={styles.callNumber}>{aces.phone}</Text>
      </Pressable>

      {aces.details.map((d) => (
        <LabelRow key={d.label} label={d.label} title={d.text} meta={d.meta} />
      ))}
    </Section>
  );
}

const styles = StyleSheet.create({
  call: {
    backgroundColor: colors.ivy,
    borderRadius: 8,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 10,
  },
  callPressed: { opacity: 0.85 },
  callLabel: { fontFamily: fonts.mono, fontSize: 11, color: colors.brass, letterSpacing: 0.5 },
  callNumber: { fontFamily: fonts.displayBold, fontSize: 28, color: colors.cream, marginTop: 4 },
});
