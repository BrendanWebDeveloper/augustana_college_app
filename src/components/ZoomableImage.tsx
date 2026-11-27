import { Image, type ImageSource } from 'expo-image';
import { useState } from 'react';
import { type LayoutChangeEvent, Pressable, StyleSheet, Text, View } from 'react-native';
import {
  GestureDetector,
  usePanGesture,
  usePinchGesture,
  useSimultaneousGestures,
  useTapGesture,
} from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { colors, fonts } from '@/theme';

const MIN_SCALE = 1;
const MAX_SCALE = 5;

type Props = {
  source: ImageSource;
  /** Image height / width, so the image can fill the container's width. */
  aspectRatio: number;
  height: number;
  accessibilityLabel: string;
};

// Port of the prototype's pointer-event zoom: the image is anchored top-left and
// moved with translate(pan) scale(scale), with pan clamped so no empty space shows.
export function ZoomableImage({ source, aspectRatio, height, accessibilityLabel }: Props) {
  const [width, setWidth] = useState(0);
  const boxW = useSharedValue(0);
  const boxH = useSharedValue(height);

  const scale = useSharedValue(1);
  const panX = useSharedValue(0);
  const panY = useSharedValue(0);
  const start = useSharedValue({ scale: 1, x: 0, y: 0, fx: 0, fy: 0 });

  const clampX = (x: number, s: number) => {
    'worklet';
    return Math.min(0, Math.max(Math.min(0, boxW.get() - boxW.get() * s), x));
  };
  const clampY = (y: number, s: number) => {
    'worklet';
    const imgH = boxW.get() * aspectRatio * s;
    return Math.min(0, Math.max(Math.min(0, boxH.get() - imgH), y));
  };

  /** Zoom to an absolute scale, keeping the point (fx, fy) in the box fixed. */
  const zoomTo = (target: number, fx: number, fy: number) => {
    'worklet';
    const s = Math.min(MAX_SCALE, Math.max(MIN_SCALE, target));
    const ratio = s / scale.get();
    const x = clampX(fx - (fx - panX.get()) * ratio, s);
    const y = clampY(fy - (fy - panY.get()) * ratio, s);
    scale.set(withTiming(s, { duration: 180 }));
    panX.set(withTiming(x, { duration: 180 }));
    panY.set(withTiming(y, { duration: 180 }));
  };

  const pinch = usePinchGesture({
    onActivate: (e) => {
      'worklet';
      start.set({ scale: scale.get(), x: panX.get(), y: panY.get(), fx: e.focalX, fy: e.focalY });
    },
    onUpdate: (e) => {
      'worklet';
      const st = start.get();
      const s = Math.min(MAX_SCALE, Math.max(MIN_SCALE, st.scale * e.scale));
      const ratio = s / st.scale;
      scale.set(s);
      panX.set(clampX(st.fx - (st.fx - st.x) * ratio, s));
      panY.set(clampY(st.fy - (st.fy - st.y) * ratio, s));
    },
  });

  const pan = usePanGesture({
    maxPointers: 1,
    onActivate: () => {
      'worklet';
      start.set({ ...start.get(), x: panX.get(), y: panY.get() });
    },
    onUpdate: (e) => {
      'worklet';
      const st = start.get();
      panX.set(clampX(st.x + e.translationX, scale.get()));
      panY.set(clampY(st.y + e.translationY, scale.get()));
    },
  });

  const doubleTap = useTapGesture({
    numberOfTaps: 2,
    onActivate: (e) => {
      'worklet';
      zoomTo(scale.get() > 1.5 ? 1 : scale.get() * 2, e.x, e.y);
    },
  });

  const gesture = useSimultaneousGestures(pinch, pan, doubleTap);

  const imageStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: panX.get() }, { translateY: panY.get() }, { scale: scale.get() }],
  }));

  const onLayout = (e: LayoutChangeEvent) => {
    const { width: w, height: h } = e.nativeEvent.layout;
    boxW.set(w);
    boxH.set(h);
    setWidth(w);
  };

  const zoomBy = (factor: number) => zoomTo(scale.get() * factor, boxW.get() / 2, boxH.get() / 2);
  const reset = () => {
    scale.set(withTiming(1));
    panX.set(withTiming(0));
    panY.set(withTiming(0));
  };

  return (
    <View>
      <GestureDetector gesture={gesture}>
        <View style={[styles.box, { height }]} onLayout={onLayout}>
          <Animated.View style={[styles.origin, { width, height: width * aspectRatio }, imageStyle]}>
            <Image
              source={source}
              style={StyleSheet.absoluteFill}
              contentFit="contain"
              accessibilityLabel={accessibilityLabel}
            />
          </Animated.View>
        </View>
      </GestureDetector>

      <View style={styles.controls}>
        <ZoomButton label="+" a11y="Zoom in" onPress={() => zoomBy(1.4)} />
        <ZoomButton label="−" a11y="Zoom out" onPress={() => zoomBy(1 / 1.4)} />
        <ZoomButton label="↺" a11y="Reset zoom" onPress={reset} />
      </View>
      <Text style={styles.hint}>Pinch to zoom · drag to pan · double-tap</Text>
    </View>
  );
}

function ZoomButton({ label, a11y, onPress }: { label: string; a11y: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={a11y}
      style={({ pressed }) => [styles.button, pressed && { backgroundColor: colors.pressed }]}
    >
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: {
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 6,
    backgroundColor: colors.mapBg,
  },
  origin: { position: 'absolute', top: 0, left: 0, transformOrigin: 'left top' },
  controls: { flexDirection: 'row', gap: 10, justifyContent: 'center', marginTop: 12 },
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { fontFamily: fonts.mono, fontSize: 17, color: colors.ivy },
  hint: { fontFamily: fonts.mono, fontSize: 10, color: colors.faint, textAlign: 'center', marginTop: 8 },
});
