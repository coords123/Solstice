import { StyleSheet, Text, View } from 'react-native';
import type { Forecast } from '../types/weather';
import { useWeatherTheme } from '../theme/WeatherTheme';
import { formatHour } from '../utils/weather';
import { useSettings } from '../settings/SettingsContext';
import WeatherSymbol from './WeatherSymbol';

type Props = {
  forecast: Forecast | null;
};

export default function RainOutlook({ forecast }: Props) {
  const theme = useWeatherTheme();
  const { settings } = useSettings();
  if (!forecast) return null;

  const start = Math.max(0, forecast.hourly.time.findIndex(
    (time) => new Date(time).getHours() >= new Date().getHours(),
  ));
  const nextHours = forecast.hourly.time.slice(start, start + 24);
  const chances = forecast.hourly.precipitation_probability.slice(start, start + 24);
  if (chances.length === 0) return null;

  const likelyRainIndex = chances.findIndex((chance) => chance >= 40);
  const maxChance = Math.max(...chances);
  const title = likelyRainIndex >= 0
    ? `Rain possible around ${formatHour(nextHours[likelyRainIndex], settings.timeFormat)}`
    : maxChance >= 20
      ? 'A small chance of rain today'
      : 'No significant rain expected';
  const detail = likelyRainIndex >= 0
    ? `${chances[likelyRainIndex]}% chance of precipitation`
    : `Highest chance in the next 24 hours: ${maxChance}%`;

  return (
    <View style={[styles.card, { backgroundColor: theme.accentSoft }]}>
      <View style={[styles.icon, { backgroundColor: theme.surface }]}><WeatherSymbol name="rain" size={21} color={theme.accentStrong} /></View>
      <View style={styles.copy}>
        <Text style={[styles.eyebrow, { color: theme.accentStrong }]}>RAIN OUTLOOK</Text>
        <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
        <Text style={[styles.detail, { color: theme.muted }]}>{detail}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 17, paddingHorizontal: 15, paddingVertical: 14, marginBottom: 27 },
  icon: { width: 40, height: 40, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  copy: { flex: 1 },
  eyebrow: { fontSize: 8, letterSpacing: 1.1, fontWeight: '700', marginBottom: 3 },
  title: { fontSize: 13, fontWeight: '700' },
  detail: { fontSize: 10, marginTop: 3 },
});
