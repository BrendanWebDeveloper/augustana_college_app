import { Linking, StyleSheet, Text } from 'react-native';
// Gesture Handler's ScrollView lets the map's pan/pinch take priority over page scrolling.
import { ScrollView } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BigButton } from '@/components/BigButton';
import { shared } from '@/components/Rows';
import { ZoomableImage } from '@/components/ZoomableImage';
import { interactiveMapUrl } from '@/data';
import { colors, fonts } from '@/theme';

// 1082 × 1400 source image
const MAP_ASPECT = 1400 / 1082;

export default function MapScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingBottom: 30 + insets.bottom }]}
    >
      <Text style={shared.lead}>Pinch, drag, or use the buttons to zoom</Text>
      <ZoomableImage
        source={require('../../assets/campus-map.jpg')}
        aspectRatio={MAP_ASPECT}
        height={420}
        accessibilityLabel="Augustana College campus map"
      />

      {/* The app version of the QR code printed on the map: tap instead of scan. */}
      <BigButton
        kicker="SEARCH BUILDINGS · DIRECTIONS · ACCESSIBILITY"
        title="Open Interactive Map"
        onPress={() => Linking.openURL(interactiveMapUrl).catch(() => {})}
        accessibilityLabel="Open the online interactive campus map"
        style={styles.button}
      />
      <Text style={styles.source}>Opens Augustana&apos;s official map in your browser</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { paddingHorizontal: 20, paddingTop: 16 },
  button: { marginTop: 22 },
  source: { fontFamily: fonts.mono, fontSize: 10, color: colors.faint, textAlign: 'center', marginTop: 8 },
});
