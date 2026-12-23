import { StyleSheet, Text, View } from 'react-native';
import { useWeatherTheme } from '../theme/WeatherTheme';

type Props = {
  label: string;
  value: number | null | undefined;
};

export default function PollutantMetric({ label, value }: Props) {
  const theme = useWeatherTheme();

  return (
    <View style={styles.metric}>
      <Text style={[styles.value, { color: theme.text }]}>{value == null ? '—' : value.toFixed(1)}</Text>
      <Text style={[styles.label, { color: theme.muted }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  metric: { flex: 1 },
  value: { fontSize: 14, fontWeight: '600' },
  label: { fontSize: 8, letterSpacing: 1, marginTop: 3 },
});
