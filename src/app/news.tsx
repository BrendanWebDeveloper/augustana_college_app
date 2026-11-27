import { StyleSheet, Text, View } from 'react-native';

import { Section } from '@/components/Rows';
import { news } from '@/data';
import { colors, fonts } from '@/theme';

export default function NewsScreen() {
  return (
    <Section>
      {news.map((n) => (
        <View key={n.head} style={styles.item}>
          <Text style={styles.tag}>{n.tag}</Text>
          <Text style={styles.head}>{n.head}</Text>
          <Text style={styles.dek}>{n.dek}</Text>
        </View>
      ))}
    </Section>
  );
}

const styles = StyleSheet.create({
  item: { paddingVertical: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.line },
  tag: { fontFamily: fonts.mono, fontSize: 10, color: colors.clay },
  head: { fontFamily: fonts.displaySemi, fontSize: 17, color: colors.ink, marginTop: 5, lineHeight: 21 },
  dek: { fontFamily: fonts.serif, fontSize: 13, color: colors.muted, marginTop: 6, lineHeight: 18 },
});
