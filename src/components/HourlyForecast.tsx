import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { Forecast, TemperatureUnit } from '../types/weather';
import { useSettings } from '../settings/SettingsContext';
import { formatHour, formatTemperature, weatherDetails } from '../utils/weather';
import { useWeatherTheme } from '../theme/WeatherTheme';
import SectionTitle from './SectionTitle';
import WeatherSymbol from './WeatherSymbol';

type Props = {
  forecast: Forecast | null;
  loading: boolean;
  unit: TemperatureUnit;
};

export default function HourlyForecast({ forecast, loading, unit }: Props) {
  const theme = useWeatherTheme();
  const { settings } = useSettings();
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
              <View key={time} style={[styles.card, { backgroundColor: index === 0 ? theme.accentSoft : theme.surface }]}>
                <Text style={[styles.time, { color: theme.muted }]}>{index === 0 ? 'Now' : formatHour(time, settings.timeFormat)}</Text>
                <WeatherSymbol name={details.icon} size={22} color={theme.accentStrong} strokeWidth={1.8} />
                <Text style={[styles.temperature, { color: theme.text }]}>{formatTemperature(forecast.hourly.temperature_2m[hourIndex], unit)}°</Text>
                <Text style={[styles.rainChance, { color: theme.accent }]}>{rainChance > 0 ? `· ${rainChance}%` : ' '}</Text>
              </View>
            );
          })}
        </ScrollView>
      ) : (
        <View style={[styles.empty, { backgroundColor: theme.surface }]}>
          {loading ? <ActivityIndicator color={theme.accent} /> : <Text style={[styles.emptyText, { color: theme.muted }]}>Hourly forecast will appear here.</Text>}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginBottom: 27 },
  list: { gap: 8, paddingBottom: 2 },
  card: { minWidth: 64, height: 108, borderRadius: 16, alignItems: 'center', paddingTop: 12, paddingBottom: 8 },
  time: { fontSize: 10, fontWeight: '600' },
  temperature: { fontSize: 14, fontWeight: '700' },
  rainChance: { fontSize: 9, height: 12, marginTop: 2 },
  empty: { minHeight: 92, justifyContent: 'center', alignItems: 'center', borderRadius: 18 },
  emptyText: { fontSize: 12 },
});
