import { StyleSheet, View } from 'react-native';
import type { Forecast } from '../types/weather';
import { formatLocalTime } from '../utils/weather';
import SectionTitle from './SectionTitle';
import WeatherMetricCard from './WeatherMetricCard';

type Props = {
  forecast: Forecast | null;
};

export default function WeatherDetails({ forecast }: Props) {
  const today = forecast?.daily;

  return (
    <View style={styles.section}>
      <SectionTitle trailing="TODAY">More details</SectionTitle>
      <View style={styles.grid}>
        <WeatherMetricCard label="UV INDEX" value={forecast ? forecast.current.uv_index.toFixed(1) : '—'} icon="sun" />
        <WeatherMetricCard label="SUNRISE" value={today ? formatLocalTime(today.sunrise[0]) : '—'} icon="sunrise" />
        <WeatherMetricCard label="SUNSET" value={today ? formatLocalTime(today.sunset[0]) : '—'} icon="sunset" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginBottom: 27 },
  grid: { flexDirection: 'row', gap: 9 },
});
