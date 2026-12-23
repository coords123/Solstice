import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import type { Forecast, TemperatureUnit } from '../types/weather';
import { formatDay, formatTemperature, weatherDetails } from '../utils/weather';
import SectionTitle from './SectionTitle';
import WeatherSymbol from './WeatherSymbol';

type Props = {
  forecast: Forecast | null;
  loading: boolean;
  unit: TemperatureUnit;
};

export default function WeeklyForecast({ forecast, loading, unit }: Props) {
  const lowest = forecast ? Math.min(...forecast.daily.temperature_2m_min) : 0;
  const highest = forecast ? Math.max(...forecast.daily.temperature_2m_max) : 1;
  const spread = Math.max(highest - lowest, 1);

  return (
    <View style={styles.section}>
      <SectionTitle trailing="7 DAY OUTLOOK">This week</SectionTitle>
      <View style={styles.card}>
        {forecast ? forecast.daily.time.map((day, index) => {
          const details = weatherDetails(forecast.daily.weather_code[index], true);
          const rangeLeft = ((forecast.daily.temperature_2m_min[index] - lowest) / spread) * 100;
          const rangeWidth = ((forecast.daily.temperature_2m_max[index] - forecast.daily.temperature_2m_min[index]) / spread) * 100;
          return (
            <View key={day} style={[styles.dayRow, index < forecast.daily.time.length - 1 && styles.dayBorder]}>
              <Text style={[styles.dayName, index === 0 && styles.today]}>{index === 0 ? 'Today' : formatDay(day)}</Text>
              <WeatherSymbol name={details.icon} size={18} color="#6E7780" strokeWidth={1.8} />
              <Text style={styles.condition}>{details.label}</Text>
              <View style={styles.rangeTrack}>
                <View style={styles.rangeBase} />
                <View style={[styles.rangeFill, { left: `${rangeLeft}%`, width: `${rangeWidth}%` }]} />
              </View>
              <Text style={styles.high}>{formatTemperature(forecast.daily.temperature_2m_max[index], unit)}°</Text>
              <Text style={styles.low}>{formatTemperature(forecast.daily.temperature_2m_min[index], unit)}°</Text>
            </View>
          );
        }) : (
          <View style={styles.empty}>
            {loading ? <ActivityIndicator color="#B7792D" /> : <Text style={styles.emptyText}>Your weekly forecast will appear here.</Text>}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginBottom: 27 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 20, paddingHorizontal: 15, paddingVertical: 5 },
  dayRow: { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: 6 },
  dayBorder: { borderBottomWidth: 1, borderBottomColor: '#F0EFEA' },
  dayName: { color: '#74766E', width: 42, fontSize: 12, fontWeight: '600' },
  today: { color: '#30312B' },
  condition: { color: '#898B82', fontSize: 9, width: 63 },
  rangeTrack: { flex: 1, height: 5, justifyContent: 'center', marginHorizontal: 4 },
  rangeBase: { position: 'absolute', width: '100%', height: 3, borderRadius: 3, backgroundColor: '#ECEBE6' },
  rangeFill: { position: 'absolute', height: 3, borderRadius: 3, backgroundColor: '#D99A42' },
  high: { color: '#30312B', fontSize: 12, fontWeight: '700', width: 25, textAlign: 'right' },
  low: { color: '#96988F', fontSize: 12, width: 25, textAlign: 'right' },
  empty: { minHeight: 92, justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: '#85877F', fontSize: 12 },
});
