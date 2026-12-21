import { IBMPlexMono_400Regular, IBMPlexMono_500Medium } from '@expo-google-fonts/ibm-plex-mono';
import { Oswald_500Medium, Oswald_600SemiBold, Oswald_700Bold } from '@expo-google-fonts/oswald';
import { SourceSerif4_400Regular } from '@expo-google-fonts/source-serif-4';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { TopBar } from '@/components/TopBar';
import { useTerm } from '@/term';
import { colors } from '@/theme';

export default function RootLayout() {
  const term = useTerm();
  const [loaded, error] = useFonts({
    Oswald_500Medium,
    Oswald_600SemiBold,
    Oswald_700Bold,
    SourceSerif4_400Regular,
    IBMPlexMono_400Regular,
    IBMPlexMono_500Medium,
  });

  if (!loaded && !error) {
    return <View style={{ flex: 1, backgroundColor: colors.ivy }} />;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: colors.cream },
          header: ({ navigation, options, back }) => (
            <TopBar
              title={options.title ?? 'AUGUSTANA COLLEGE APP'}
              subtitle={(!back && term) || 'AUGUSTANA COLLEGE'}
              onBack={back ? navigation.goBack : undefined}
            />
          ),
        }}
      >
        <Stack.Screen name="index" options={{ title: 'AUGUSTANA COLLEGE APP' }} />
        <Stack.Screen name="map" options={{ title: 'MAP' }} />
        <Stack.Screen name="news" options={{ title: 'NEWS' }} />
        <Stack.Screen name="events" options={{ title: 'EVENTS' }} />
        <Stack.Screen name="aces" options={{ title: 'AUGIE ACES' }} />
        <Stack.Screen name="cafeteria" options={{ title: 'CAFETERIA MENU' }} />
      </Stack>
    </GestureHandlerRootView>
  );
}
