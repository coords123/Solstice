import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import type { CurrentWeather, Place, TemperatureUnit } from '../types/weather';
import { fetchCurrentWeather } from '../services/openMeteo';
import { useSettings } from '../settings/SettingsContext';
import { useWeatherTheme } from '../theme/WeatherTheme';
import { formatCityTime, formatTemperature, weatherDetails } from '../utils/weather';
import WeatherSymbol from './WeatherSymbol';

type Props = {
  place: Place;
};

export default function SavedCityWeather({ place }: Props) {
  const theme = useWeatherTheme();
  const { settings } = useSettings();
  const [weather, setWeather] = useState<CurrentWeather | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const [now, setNow] = useState(() => Date.now());
  const unit: TemperatureUnit = settings.measurementSystem === 'metric' ? 'C' : 'F';

  useEffect(() => {
    let active = true;
    const updateWeather = async () => {
      try {
        const result = await fetchCurrentWeather(place);
        if (active) {
          setWeather(result);
          setError('');
        }
      } catch (caught) {
        if (active) {
          setWeather(null);
          setError(caught instanceof Error ? caught.message : 'Saved-city weather is unavailable.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    setLoading(true);
    void updateWeather();
    const refreshInterval = setInterval(() => void updateWeather(), 15 * 60 * 1000);
    return () => {
      active = false;
      clearInterval(refreshInterval);
    };
  }, [place, retryCount]);

  useEffect(() => {
    const clockInterval = setInterval(() => setNow(Date.now()), 15_000);
    return () => clearInterval(clockInterval);
  }, []);

  if (loading && !weather) {
    return <ActivityIndicator size="small" color={theme.accent} style={styles.loading} />;
  }

  if (error || !weather) {
    return (
      <Pressable
        accessibilityLabel={`Retry weather for ${place.name}`}
        onPress={() => setRetryCount((count) => count + 1)}
        style={styles.weather}
      >
        <Text style={[styles.error, { color: theme.muted }]}>{error ? 'Unavailable · Retry' : 'Unavailable'}</Text>
      </Pressable>
    );
  }

  const condition = weatherDetails(weather.current.weather_code, weather.current.is_day === 1);
  const localTime = formatCityTime(weather.timezone, settings.timeFormat, new Date(now));

  return (
    <View style={styles.weather}>
      <View style={styles.temperature}>
        <WeatherSymbol name={condition.icon} size={15} color={theme.accentStrong} />
        <Text style={[styles.temperatureText, { color: theme.text }]}>
          {formatTemperature(weather.current.temperature_2m, unit)}°
        </Text>
      </View>
      <Text numberOfLines={1} style={[styles.condition, { color: theme.muted }]}>{condition.label}</Text>
      <Text style={[styles.localTime, { color: theme.subtle }]}>{localTime} local</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  loading: { width: 88 },
  weather: { width: 88, alignItems: 'flex-end', justifyContent: 'center', paddingVertical: 8 },
  temperature: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  temperatureText: { fontSize: 15, fontWeight: '700' },
  condition: { maxWidth: '100%', fontSize: 9, marginTop: 2 },
  localTime: { fontSize: 8, marginTop: 2 },
  error: { fontSize: 9, textAlign: 'right' },
});
