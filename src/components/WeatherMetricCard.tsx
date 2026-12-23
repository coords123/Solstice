import { StyleSheet, Text, View } from 'react-native';
import type { IconName } from '../types/weather';
import { useWeatherTheme } from '../theme/WeatherTheme';
import WeatherSymbol from './WeatherSymbol';

type Props = {
  label: string;
  value: string;
  icon: IconName;
};

export default function WeatherMetricCard({ label, value, icon }: Props) {
  const theme = useWeatherTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.surface }]}>
      <WeatherSymbol name={icon} size={16} color={theme.accent} />
      <Text style={[styles.value, { color: theme.text }]}>{value}</Text>
      <Text style={[styles.label, { color: theme.muted }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: '48%', flexGrow: 1, minHeight: 84, justifyContent: 'center', borderRadius: 16, paddingHorizontal: 13 },
  value: { fontSize: 16, fontWeight: '700' },
  label: { fontSize: 8, letterSpacing: 1.1, marginTop: 4 },
});
