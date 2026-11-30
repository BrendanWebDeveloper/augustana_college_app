import { Linking } from 'react-native';

import { BigButton } from '@/components/BigButton';
import { LabelRow, Section } from '@/components/Rows';
import { aces } from '@/data';

export default function AcesScreen() {
  // "tel:" links open the phone's dialer with the number filled in.
  const call = () => Linking.openURL(`tel:${aces.phone.replace(/\D/g, '')}`).catch(() => {});

  return (
    <Section lead={aces.lead}>
      <BigButton
        kicker="TAP TO CALL FOR A RIDE"
        title={aces.phone}
        onPress={call}
        accessibilityLabel={`Call Augie Aces at ${aces.phone}`}
        style={{ marginBottom: 10 }}
      />

      {aces.details.map((d) => (
        <LabelRow key={d.label} label={d.label} title={d.text} meta={d.meta} />
      ))}
    </Section>
  );
}
