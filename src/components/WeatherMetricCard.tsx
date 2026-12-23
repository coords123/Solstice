import { StyleSheet, Text, View } from 'react-native';
import type { IconName } from '../types/weather';
import WeatherSymbol from './WeatherSymbol';

type Props = {
  label: string;
  value: string;
  icon: IconName;
};

export default function WeatherMetricCard({ label, value, icon }: Props) {
  return (
    <View style={styles.card}>
      <WeatherSymbol name={icon} size={16} color="#B7792D" />
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, minHeight: 92, justifyContent: 'center', backgroundColor: '#FFFFFF', borderRadius: 16, paddingHorizontal: 13 },
  value: { color: '#30312B', fontSize: 16, fontWeight: '700' },
  label: { color: '#898B82', fontSize: 8, letterSpacing: 1.1, marginTop: 4 },
});
