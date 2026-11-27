import { StyleSheet, Text, View } from 'react-native';

import { shared } from '@/components/Rows';
import { ZoomableImage } from '@/components/ZoomableImage';
import { colors } from '@/theme';

// 1082 × 1400 source image
const MAP_ASPECT = 1400 / 1082;

export default function MapScreen() {
  return (
    <View style={styles.screen}>
      <Text style={shared.lead}>Pinch, drag, or use the buttons to zoom</Text>
      <ZoomableImage
        source={require('../../assets/campus-map.jpg')}
        aspectRatio={MAP_ASPECT}
        height={420}
        accessibilityLabel="Augustana College campus map"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream, paddingHorizontal: 20, paddingTop: 16 },
});
