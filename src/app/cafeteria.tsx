import { useState } from 'react';
import { Linking, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Chips } from '@/components/Chips';
import { shared } from '@/components/Rows';
import { everydayStations } from '@/data';
import { useMenu, type MenuItem } from '@/menu';
import { colors, fonts } from '@/theme';
import { useToday } from '@/today';

const MEALS = ['Breakfast', 'Brunch', 'Lunch', 'Dinner'];

function dayLabel(key: string, today: string) {
  if (key === today) return 'Today';
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
}

/** Groups a day's stations under headings like "Lunch", in the order meals are served. */
function groupByMeal(items: MenuItem[]) {
  const groups = new Map<string, MenuItem[]>();
  for (const item of items) {
    const heading = item.meals.join(', ');
    groups.set(heading, [...(groups.get(heading) ?? []), item]);
  }
  const order = (heading: string) => MEALS.indexOf(heading.split(', ')[0]);
  return [...groups].sort(([a], [b]) => order(a) - order(b));
}

export default function CafeteriaScreen() {
  const insets = useSafeAreaInsets();
  const { data, refreshing, failed, refresh } = useMenu();
  const today = useToday();
  const [picked, setPicked] = useState<string | null>(null);

  const days = [...new Set(data.items.map((i) => i.date))].filter((date) => date >= today).sort();
  const day = picked && days.includes(picked) ? picked : days[0];
  const meals = groupByMeal(data.items.filter((i) => i.date === day));

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingBottom: 30 + insets.bottom }]}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.ivy} />}
    >
      <Text style={shared.lead}>
        Gerber Center Dining Room
        {failed ? ' · offline, showing saved menu' : ''}
      </Text>

      {days.length === 0 ? <Text style={shared.lead}>No menu is posted right now.</Text> : null}

      {day ? (
        <Chips options={days.map((d) => ({ key: d, label: dayLabel(d, today) }))} selected={day} onSelect={setPicked} />
      ) : null}

      {meals.map(([heading, stations]) => (
        <View key={heading} style={styles.meal}>
          <Text style={styles.mealName} accessibilityRole="header">
            {heading.toUpperCase()}
          </Text>
          {stations.map((s, i) => {
            const warnings = s.tags.filter((t) => /alert|contain/i.test(t));
            return (
              <View key={i} style={styles.station}>
                <Text style={styles.stationName}>{s.station}</Text>
                {s.dishes.map((dish, j) => (
                  <Text key={j} style={styles.dish}>
                    {dish}
                  </Text>
                ))}
                {warnings.length > 0 ? <Text style={styles.warning}>{warnings.join(' · ')}</Text> : null}
              </View>
            );
          })}
        </View>
      ))}

      <View style={styles.meal}>
        <Text style={styles.mealName} accessibilityRole="header">
          EVERY DAY GERBER IS OPEN
        </Text>
        {everydayStations.map((s) => (
          <View key={s.station} style={styles.station}>
            <Text style={styles.stationName}>{s.station}</Text>
            <Text style={styles.dish}>{s.serves}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.note}>
        VGT vegetarian · V vegan · GF gluten free. Labels come from Dining Services. If you have an allergy, check with
        dining staff.
      </Text>
      <Pressable
        onPress={() => Linking.openURL(data.source).catch(() => {})}
        accessibilityRole="link"
        hitSlop={10}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <Text style={styles.link}>Open the full menu page ›</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { paddingHorizontal: 20, paddingTop: 18 },
  meal: { marginTop: 22 },
  mealName: { fontFamily: fonts.mono, fontSize: 12, color: colors.clay },
  station: { paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.line },
  stationName: { fontFamily: fonts.displaySemi, fontSize: 17, color: colors.ink, marginBottom: 4 },
  dish: { fontFamily: fonts.serif, fontSize: 14, color: colors.muted, lineHeight: 21 },
  warning: { fontFamily: fonts.monoMedium, fontSize: 11, color: colors.ink, marginTop: 6 },
  note: { fontFamily: fonts.mono, fontSize: 11, color: colors.faint, lineHeight: 16, marginTop: 22 },
  link: { fontFamily: fonts.mono, fontSize: 12, color: colors.ivy, marginTop: 12 },
  pressed: { opacity: 0.7 },
});
