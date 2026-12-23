import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { Forecast, TemperatureUnit } from '../types/weather';
import { formatHour, formatTemperature, weatherDetails } from '../utils/weather';
import SectionTitle from './SectionTitle';
import WeatherSymbol from './WeatherSymbol';

type Props = {
  forecast: Forecast | null;
  loading: boolean;
  unit: TemperatureUnit;
};

export default function HourlyForecast({ forecast, loading, unit }: Props) {
  const hourlyStart = forecast
    ? Math.max(0, forecast.hourly.time.findIndex((time) => new Date(time).getHours() >= new Date().getHours()))
    : 0;

  return (
    <View style={styles.section}>
      <SectionTitle trailing="NEXT 24 HOURS">Hourly forecast</SectionTitle>
      {forecast ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.list}>
          {forecast.hourly.time.slice(hourlyStart, hourlyStart + 24).map((time, index) => {
            const hourIndex = hourlyStart + index;
            const details = weatherDetails(forecast.hourly.weather_code[hourIndex], forecast.hourly.is_day[hourIndex] === 1);
            const rainChance = forecast.hourly.precipitation_probability[hourIndex];
            return (
              <View key={time} style={[styles.card, index === 0 && styles.currentCard]}>
                <Text style={styles.time}>{index === 0 ? 'Now' : formatHour(time)}</Text>
                <WeatherSymbol name={details.icon} size={22} color="#6E7780" strokeWidth={1.8} />
                <Text style={styles.temperature}>{formatTemperature(forecast.hourly.temperature_2m[hourIndex], unit)}°</Text>
                <Text style={styles.rainChance}>{rainChance > 0 ? `· ${rainChance}%` : ' '}</Text>
              </View>
            );
          })}
        </ScrollView>
      ) : (
        <View style={styles.empty}>
          {loading ? <ActivityIndicator color="#B7792D" /> : <Text style={styles.emptyText}>Hourly forecast will appear here.</Text>}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginBottom: 27 },
  list: { gap: 8, paddingBottom: 2 },
  card: { minWidth: 64, height: 108, backgroundColor: '#FFFFFF', borderRadius: 16, alignItems: 'center', paddingTop: 12, paddingBottom: 8 },
  currentCard: { backgroundColor: '#F0E7D5' },
  time: { color: '#85877F', fontSize: 10, fontWeight: '600' },
  temperature: { color: '#30312B', fontSize: 14, fontWeight: '700' },
  rainChance: { color: '#6488A0', fontSize: 9, height: 12, marginTop: 2 },
  empty: { minHeight: 92, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 18 },
  emptyText: { color: '#85877F', fontSize: 12 },
});
