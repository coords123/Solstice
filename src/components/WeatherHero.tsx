import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Forecast, Place, TemperatureUnit } from '../types/weather';
import { formatTemperature, formatWind, weatherDetails } from '../utils/weather';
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
  const weather = forecast
    ? weatherDetails(forecast.current.weather_code, forecast.current.is_day === 1)
    : null;

  return (
    <>
      <View style={styles.locationRow}>
        <View style={styles.liveDot} />
        <Text style={styles.liveLabel}>LIVE CONDITIONS</Text>
        {forecast ? (
          <Text style={styles.updatedLabel}>
            {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
          </Text>
        ) : null}
      </View>
      <Text style={styles.cityName}>{place.name}</Text>
      <Text style={styles.countryName}>{place.country || 'Your local forecast'}</Text>

      <View style={styles.card}>
        <View style={styles.actions}>
          <Pressable onPress={onToggleUnit} accessibilityLabel={`Switch to ${unit === 'F' ? 'Celsius' : 'Fahrenheit'}`} style={styles.unitControl}>
            <Text style={[styles.unitText, unit === 'C' && styles.unitActive]}>°C</Text>
            <Text style={styles.unitDivider}>/</Text>
            <Text style={[styles.unitText, unit === 'F' && styles.unitActive]}>°F</Text>
          </Pressable>
          <Pressable onPress={onRefresh} accessibilityLabel="Refresh weather" style={styles.actionButton}>
            {refreshing ? <ActivityIndicator size="small" color="#78633F" /> : <WeatherSymbol name="refresh" size={17} color="#78633F" />}
          </Pressable>
          <Pressable onPress={onToggleFavorite} accessibilityLabel={favorite ? 'Remove saved place' : 'Save this place'} style={styles.actionButton}>
            <WeatherSymbol name="star" size={17} color={favorite ? '#C27D2D' : '#78633F'} fill={favorite ? '#C27D2D' : 'none'} />
          </Pressable>
        </View>
        <View style={styles.heroMain}>
          <View>
            <Text style={styles.eyebrow}>RIGHT NOW</Text>
            {loading && !forecast ? (
              <View style={styles.temperatureLoading}><ActivityIndicator color="#31352F" /></View>
            ) : (
              <Text style={styles.temperature}>
                {forecast ? formatTemperature(forecast.current.temperature_2m, unit) : '—'}
                <Text style={styles.degree}>°</Text>
              </Text>
            )}
            <Text style={styles.condition}>{weather?.label ?? (loading ? 'Finding your forecast…' : 'Forecast unavailable')}</Text>
            {forecast ? (
              <Text style={styles.feelsLike}>Feels like {formatTemperature(forecast.current.apparent_temperature, unit)}°</Text>
            ) : null}
          </View>
          <View style={styles.weatherArt}>
            <WeatherSymbol name={weather?.icon ?? 'sun'} size={68} color="#C27D2D" strokeWidth={1.45} />
          </View>
        </View>
        <View style={styles.divider} />
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <WeatherSymbol name="wind" size={17} color="#B7792D" />
            <View><Text style={styles.statValue}>{forecast ? formatWind(forecast.current.wind_speed_10m, unit) : '—'}</Text><Text style={styles.statLabel}>WIND</Text></View>
          </View>
          <View style={styles.statSeparator} />
          <View style={styles.stat}>
            <WeatherSymbol name="humidity" size={17} color="#B7792D" />
            <View><Text style={styles.statValue}>{forecast ? `${forecast.current.relative_humidity_2m}%` : '—'}</Text><Text style={styles.statLabel}>HUMIDITY</Text></View>
          </View>
          <View style={styles.statSeparator} />
          <View style={styles.stat}>
            <WeatherSymbol name="thermometer" size={17} color="#B7792D" />
            <View><Text style={styles.statValue}>{forecast ? `${formatTemperature(forecast.current.apparent_temperature, unit)}°` : '—'}</Text><Text style={styles.statLabel}>FEELS LIKE</Text></View>
          </View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  locationRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  liveDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#D8973F', marginRight: 8 },
  liveLabel: { color: '#85877F', fontSize: 10, letterSpacing: 1.45, fontWeight: '700' },
  updatedLabel: { marginLeft: 'auto', color: '#898B84', fontSize: 11 },
  cityName: { fontSize: 36, color: '#272923', fontWeight: '700', letterSpacing: -1.2 },
  countryName: { color: '#85877F', fontSize: 14, marginTop: 2, marginBottom: 22 },
  card: { minHeight: 270, borderRadius: 24, padding: 22, overflow: 'hidden', backgroundColor: '#F0E7D5', marginBottom: 28 },
  actions: { position: 'absolute', right: 16, top: 16, zIndex: 1, flexDirection: 'row', alignItems: 'center', gap: 7 },
  unitControl: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, height: 32, borderRadius: 11, backgroundColor: 'rgba(255,255,255,0.64)' },
  unitText: { color: '#999184', fontSize: 11, fontWeight: '600' },
  unitActive: { color: '#34312B', fontWeight: '800' },
  unitDivider: { color: '#C4BCAe', marginHorizontal: 4, fontSize: 11 },
  actionButton: { width: 32, height: 32, borderRadius: 11, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.64)' },
  heroMain: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 165, paddingTop: 19 },
  eyebrow: { color: '#77776E', fontSize: 10, letterSpacing: 1.6, fontWeight: '700', marginBottom: 3 },
  temperature: { color: '#282923', fontSize: 76, lineHeight: 86, fontWeight: '300', letterSpacing: -4 },
  degree: { fontSize: 48, fontWeight: '300', letterSpacing: 0 },
  temperatureLoading: { height: 86, justifyContent: 'center' },
  condition: { color: '#35362F', fontSize: 16, fontWeight: '600', marginTop: 1 },
  feelsLike: { color: '#77786F', fontSize: 12, marginTop: 6 },
  weatherArt: { width: 105, height: 112, alignItems: 'center', justifyContent: 'center' },
  divider: { height: 1, backgroundColor: '#DDD4C3', marginTop: 5, marginBottom: 17 },
  statsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  stat: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  statValue: { color: '#30312B', fontSize: 12, fontWeight: '700' },
  statLabel: { color: '#85857C', fontSize: 8, letterSpacing: 1.1, marginTop: 3 },
  statSeparator: { height: 27, width: 1, backgroundColor: '#DCD4C6' },
});
