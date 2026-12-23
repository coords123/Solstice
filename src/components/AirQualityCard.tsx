import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import type { AirQuality } from '../types/weather';
import { useWeatherTheme } from '../theme/WeatherTheme';
import PollutantMetric from './PollutantMetric';
import SectionTitle from './SectionTitle';
import WeatherSymbol from './WeatherSymbol';

type Props = {
  airQuality: AirQuality | null;
  loading: boolean;
  error: string;
  onRetry: () => void;
};

function getAirQualityStatus(aqi: number | null) {
  if (aqi === null) return { label: 'Unavailable', color: '#898B82', advice: 'Air-quality readings are not available right now.' };
  if (aqi <= 50) return { label: 'Good', color: '#4D8A61', advice: 'Air quality is good. Enjoy your usual outdoor activities.' };
  if (aqi <= 100) return { label: 'Moderate', color: '#A17A27', advice: 'Sensitive individuals may wish to take it easy outdoors.' };
  if (aqi <= 150) return { label: 'Sensitive groups', color: '#C27732', advice: 'Sensitive groups should consider reducing prolonged outdoor exertion.' };
  if (aqi <= 200) return { label: 'Unhealthy', color: '#B54F42', advice: 'Limit prolonged outdoor activity, especially if you are sensitive to pollution.' };
  if (aqi <= 300) return { label: 'Very unhealthy', color: '#8D4F83', advice: 'Avoid prolonged outdoor exertion and consider staying indoors.' };
  return { label: 'Hazardous', color: '#7A3F42', advice: 'Avoid outdoor activity and follow local public-health guidance.' };
}

export default function AirQualityCard({ airQuality, loading, error, onRetry }: Props) {
  const theme = useWeatherTheme();
  const aqi = airQuality?.current.us_aqi ?? null;
  const status = getAirQualityStatus(aqi);

  return (
    <View style={styles.section}>
      <SectionTitle trailing="LOCAL CONDITIONS">Current readings</SectionTitle>
      <View style={[styles.card, { backgroundColor: theme.surface }]}>
        {loading && !airQuality ? (
          <View style={styles.loading}><ActivityIndicator color={theme.accent} /></View>
        ) : error && !airQuality ? (
          <View style={styles.errorRow}>
            <Text style={[styles.errorText, { color: theme.dangerText }]}>{error}</Text>
            <Pressable onPress={onRetry}><Text style={[styles.retry, { color: theme.dangerText }]}>RETRY</Text></Pressable>
          </View>
        ) : (
          <>
            <View style={styles.summary}>
              <View style={styles.aqiWrap}>
                <Text style={[styles.aqi, { color: theme.text }]}>{aqi ?? '—'}</Text>
                <Text style={[styles.aqiLabel, { color: theme.muted }]}>US AQI</Text>
              </View>
              <View style={styles.statusWrap}>
                <View style={styles.statusLine}>
                  <View style={[styles.statusDot, { backgroundColor: status.color }]} />
                  <Text style={[styles.status, { color: status.color }]}>{status.label}</Text>
                </View>
                <Text style={[styles.advice, { color: theme.muted }]}>{status.advice}</Text>
              </View>
              <WeatherSymbol name="wind" size={22} color={theme.accent} />
            </View>
            <View style={[styles.divider, { backgroundColor: theme.divider }]} />
            <View style={styles.pollutants}>
              <PollutantMetric label="PM2.5" value={airQuality?.current.pm2_5} />
              <PollutantMetric label="PM10" value={airQuality?.current.pm10} />
              <PollutantMetric label="OZONE" value={airQuality?.current.ozone} />
            </View>
            {error ? <Text style={[styles.staleNotice, { color: theme.accentStrong }]}>{error}</Text> : null}
          </>
        )}
      </View>
      <Text style={[styles.unitNote, { color: theme.subtle }]}>Modeled estimates · particles and ozone in µg/m³ · US AQI scale</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginBottom: 27 },
  card: { borderRadius: 20, padding: 17 },
  summary: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  aqiWrap: { minWidth: 55, alignItems: 'center' },
  aqi: { fontSize: 28, lineHeight: 32, fontWeight: '700' },
  aqiLabel: { fontSize: 8, letterSpacing: 1.1, marginTop: 2 },
  statusWrap: { flex: 1 },
  statusLine: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  statusDot: { width: 7, height: 7, borderRadius: 4 },
  status: { fontSize: 12, fontWeight: '700' },
  advice: { fontSize: 11, lineHeight: 16, marginTop: 5 },
  divider: { height: 1, marginVertical: 14 },
  pollutants: { flexDirection: 'row' },
  loading: { minHeight: 90, alignItems: 'center', justifyContent: 'center' },
  errorRow: { minHeight: 75, flexDirection: 'row', alignItems: 'center', gap: 12 },
  errorText: { flex: 1, fontSize: 12, lineHeight: 18 },
  retry: { fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  staleNotice: { fontSize: 10, marginTop: 10 },
  unitNote: { fontSize: 9, marginTop: 8, marginLeft: 2 },
});
