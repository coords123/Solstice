import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSettings } from '../settings/SettingsContext';
import { useWeatherTheme } from '../theme/WeatherTheme';
import { formatCityTime } from '../utils/weather';

type Props = {
  timezone: string;
};

export default function CityLocalTime({ timezone }: Props) {
  const theme = useWeatherTheme();
  const { settings } = useSettings();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 15_000);
    return () => clearInterval(interval);
  }, []);

  const time = formatCityTime(timezone, settings.timeFormat, new Date(now));

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: theme.muted }]}>LOCAL TIME</Text>
      <Text style={[styles.value, { color: theme.text }]}>{time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginLeft: 'auto', alignItems: 'flex-end' },
  label: { fontSize: 8, letterSpacing: 0.9, fontWeight: '700' },
  value: { fontSize: 11, fontWeight: '600', marginTop: 2 },
});
