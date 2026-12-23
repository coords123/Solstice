import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Forecast, Place, TemperatureUnit } from '../types/weather';
import { useWeatherTheme } from '../theme/WeatherTheme';
import { formatTemperature, formatWind, weatherDetails } from '../utils/weather';
import CityLocalTime from './CityLocalTime';
import WeatherSymbol from './WeatherSymbol';

type Props = {
  place: Place;
  forecast: Forecast | null;
  loading: boolean;
  refreshing: boolean;
  favorite: boolean;
  unit: TemperatureUnit;
  onToggleFavorite: () => void;
  onToggleUnit: () => void;
  onRefresh: () => void;
};

export default function WeatherHero({
  place,
  forecast,
  loading,
  refreshing,
  favorite,
  unit,
  onToggleFavorite,
  onToggleUnit,
  onRefresh,
}: Props) {
  const theme = useWeatherTheme();
  const weather = forecast
    ? weatherDetails(forecast.current.weather_code, forecast.current.is_day === 1)
    : null;

  return (
    <>
      <View style={styles.locationRow}>
        <View style={[styles.liveDot, { backgroundColor: theme.accent }]} />
        <Text style={[styles.liveLabel, { color: theme.muted }]}>LIVE CONDITIONS</Text>
        {forecast ? (
          <CityLocalTime timezone={forecast.timezone} />
        ) : null}
      </View>
      <Text style={[styles.cityName, { color: theme.text }]}>{place.name}</Text>
      <Text style={[styles.countryName, { color: theme.muted }]}>{place.country || 'Your local forecast'}</Text>

      <View style={[styles.card, { backgroundColor: theme.hero }]}>
        <View style={styles.actions}>
          <Pressable onPress={onToggleUnit} accessibilityLabel={`Switch to ${unit === 'F' ? 'Celsius' : 'Fahrenheit'}`} style={[styles.unitControl, { backgroundColor: theme.control }]}>
            <Text style={[styles.unitText, { color: theme.muted }, unit === 'C' && { color: theme.text, fontWeight: '800' }]}>°C</Text>
            <Text style={[styles.unitDivider, { color: theme.subtle }]}>/</Text>
            <Text style={[styles.unitText, { color: theme.muted }, unit === 'F' && { color: theme.text, fontWeight: '800' }]}>°F</Text>
          </Pressable>
          <Pressable onPress={onRefresh} accessibilityLabel="Refresh weather" style={[styles.actionButton, { backgroundColor: theme.control }]}>
            {refreshing ? <ActivityIndicator size="small" color={theme.accentStrong} /> : <WeatherSymbol name="refresh" size={17} color={theme.accentStrong} />}
          </Pressable>
          <Pressable onPress={onToggleFavorite} accessibilityLabel={favorite ? 'Remove saved place' : 'Save this place'} style={[styles.actionButton, { backgroundColor: theme.control }]}>
            <WeatherSymbol name="star" size={17} color={favorite ? theme.accent : theme.accentStrong} fill={favorite ? theme.accent : 'none'} />
          </Pressable>
        </View>
        <View style={styles.heroMain}>
          <View>
            <Text style={[styles.eyebrow, { color: theme.muted }]}>RIGHT NOW</Text>
            {loading && !forecast ? (
              <View style={styles.temperatureLoading}><ActivityIndicator color={theme.text} /></View>
            ) : (
              <Text style={[styles.temperature, { color: theme.text }]}>
                {forecast ? formatTemperature(forecast.current.temperature_2m, unit) : '—'}
                <Text style={styles.degree}>°</Text>
              </Text>
            )}
            <Text style={[styles.condition, { color: theme.text }]}>{weather?.label ?? (loading ? 'Finding your forecast…' : 'Forecast unavailable')}</Text>
            {forecast ? (
              <Text style={[styles.feelsLike, { color: theme.muted }]}>Feels like {formatTemperature(forecast.current.apparent_temperature, unit)}°</Text>
            ) : null}
          </View>
          <View style={styles.weatherArt}>
            <WeatherSymbol name={weather?.icon ?? 'sun'} size={68} color={theme.accent} strokeWidth={1.45} />
          </View>
        </View>
        <View style={[styles.divider, { backgroundColor: theme.border }]} />
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <WeatherSymbol name="wind" size={17} color={theme.accent} />
            <View><Text style={[styles.statValue, { color: theme.text }]}>{forecast ? formatWind(forecast.current.wind_speed_10m, unit) : '—'}</Text><Text style={[styles.statLabel, { color: theme.muted }]}>WIND</Text></View>
          </View>
          <View style={[styles.statSeparator, { backgroundColor: theme.border }]} />
          <View style={styles.stat}>
            <WeatherSymbol name="humidity" size={17} color={theme.accent} />
            <View><Text style={[styles.statValue, { color: theme.text }]}>{forecast ? `${forecast.current.relative_humidity_2m}%` : '—'}</Text><Text style={[styles.statLabel, { color: theme.muted }]}>HUMIDITY</Text></View>
          </View>
          <View style={[styles.statSeparator, { backgroundColor: theme.border }]} />
          <View style={styles.stat}>
            <WeatherSymbol name="thermometer" size={17} color={theme.accent} />
            <View><Text style={[styles.statValue, { color: theme.text }]}>{forecast ? `${formatTemperature(forecast.current.apparent_temperature, unit)}°` : '—'}</Text><Text style={[styles.statLabel, { color: theme.muted }]}>FEELS LIKE</Text></View>
          </View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  locationRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  liveDot: { width: 7, height: 7, borderRadius: 4, marginRight: 8 },
  liveLabel: { fontSize: 10, letterSpacing: 1.45, fontWeight: '700' },
  cityName: { fontSize: 36, fontWeight: '700', letterSpacing: -1.2 },
  countryName: { fontSize: 14, marginTop: 2, marginBottom: 22 },
  card: { minHeight: 270, borderRadius: 24, padding: 22, overflow: 'hidden', marginBottom: 28 },
  actions: { position: 'absolute', right: 16, top: 16, zIndex: 1, flexDirection: 'row', alignItems: 'center', gap: 7 },
  unitControl: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, height: 32, borderRadius: 11 },
  unitText: { fontSize: 11, fontWeight: '600' },
  unitDivider: { marginHorizontal: 4, fontSize: 11 },
  actionButton: { width: 32, height: 32, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  heroMain: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 165, paddingTop: 19 },
  eyebrow: { fontSize: 10, letterSpacing: 1.6, fontWeight: '700', marginBottom: 3 },
  temperature: { fontSize: 76, lineHeight: 86, fontWeight: '300', letterSpacing: -4 },
  degree: { fontSize: 48, fontWeight: '300', letterSpacing: 0 },
  temperatureLoading: { height: 86, justifyContent: 'center' },
  condition: { fontSize: 16, fontWeight: '600', marginTop: 1 },
  feelsLike: { fontSize: 12, marginTop: 6 },
  weatherArt: { width: 105, height: 112, alignItems: 'center', justifyContent: 'center' },
  divider: { height: 1, marginTop: 5, marginBottom: 17 },
  statsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  stat: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  statValue: { fontSize: 12, fontWeight: '700' },
  statLabel: { fontSize: 8, letterSpacing: 1.1, marginTop: 3 },
  statSeparator: { height: 27, width: 1 },
});
