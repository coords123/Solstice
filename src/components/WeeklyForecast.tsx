import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import type { Forecast, TemperatureUnit } from '../types/weather';
import { formatDay, formatTemperature, weatherDetails } from '../utils/weather';
import { useWeatherTheme } from '../theme/WeatherTheme';
import SectionTitle from './SectionTitle';
import WeatherSymbol from './WeatherSymbol';

type Props = {
  forecast: Forecast | null;
  loading: boolean;
  unit: TemperatureUnit;
};

export default function WeeklyForecast({ forecast, loading, unit }: Props) {
  const theme = useWeatherTheme();
  const lowest = forecast ? Math.min(...forecast.daily.temperature_2m_min) : 0;
  const highest = forecast ? Math.max(...forecast.daily.temperature_2m_max) : 1;
  const spread = Math.max(highest - lowest, 1);

  return (
    <View style={styles.section}>
      <SectionTitle trailing="7 DAY OUTLOOK">This week</SectionTitle>
      <View style={[styles.card, { backgroundColor: theme.surface }]}>
        {forecast ? forecast.daily.time.map((day, index) => {
          const details = weatherDetails(forecast.daily.weather_code[index], true);
          const rainChance = forecast.daily.precipitation_probability_max[index];
          const rangeLeft = ((forecast.daily.temperature_2m_min[index] - lowest) / spread) * 100;
          const rangeWidth = ((forecast.daily.temperature_2m_max[index] - forecast.daily.temperature_2m_min[index]) / spread) * 100;
          return (
            <View key={day} style={[styles.dayRow, index < forecast.daily.time.length - 1 && { borderBottomWidth: 1, borderBottomColor: theme.divider }]}>
              <Text style={[styles.dayName, { color: theme.muted }, index === 0 && { color: theme.text }]}>{index === 0 ? 'Today' : formatDay(day)}</Text>
              <WeatherSymbol name={details.icon} size={18} color={theme.accentStrong} strokeWidth={1.8} />
              <View style={styles.dayDescription}>
                <Text style={[styles.condition, { color: theme.muted }]}>{details.label}</Text>
                <Text style={[styles.rainChance, { color: theme.accentStrong }]}>{`Rain ${rainChance ?? '—'}${rainChance === null ? '' : '%'}`}</Text>
              </View>
              <View style={styles.rangeTrack}>
                <View style={[styles.rangeBase, { backgroundColor: theme.divider }]} />
                <View style={[styles.rangeFill, { left: `${rangeLeft}%`, width: `${rangeWidth}%`, backgroundColor: theme.accent }]} />
              </View>
              <Text style={[styles.high, { color: theme.text }]}>{formatTemperature(forecast.daily.temperature_2m_max[index], unit)}°</Text>
              <Text style={[styles.low, { color: theme.subtle }]}>{formatTemperature(forecast.daily.temperature_2m_min[index], unit)}°</Text>
            </View>
          );
        }) : (
          <View style={styles.empty}>
            {loading ? <ActivityIndicator color={theme.accent} /> : <Text style={[styles.emptyText, { color: theme.muted }]}>Your weekly forecast will appear here.</Text>}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginBottom: 27 },
  card: { borderRadius: 20, paddingHorizontal: 15, paddingVertical: 5 },
  dayRow: { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: 6 },
  dayName: { width: 42, fontSize: 12, fontWeight: '600' },
  dayDescription: { width: 63 },
  condition: { fontSize: 9 },
  rainChance: { fontSize: 7, marginTop: 3 },
  rangeTrack: { flex: 1, height: 5, justifyContent: 'center', marginHorizontal: 4 },
  rangeBase: { position: 'absolute', width: '100%', height: 3, borderRadius: 3 },
  rangeFill: { position: 'absolute', height: 3, borderRadius: 3 },
  high: { fontSize: 12, fontWeight: '700', width: 25, textAlign: 'right' },
  low: { fontSize: 12, width: 25, textAlign: 'right' },
  empty: { minHeight: 92, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 12 },
});
