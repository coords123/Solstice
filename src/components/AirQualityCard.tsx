import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import type { AirQuality } from '../types/weather';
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
  const aqi = airQuality?.current.us_aqi ?? null;
  const status = getAirQualityStatus(aqi);

  return (
    <View style={styles.section}>
      <SectionTitle trailing="LOCAL CONDITIONS">Current readings</SectionTitle>
      <View style={styles.card}>
        {loading && !airQuality ? (
          <View style={styles.loading}><ActivityIndicator color="#B7792D" /></View>
        ) : error && !airQuality ? (
          <View style={styles.errorRow}>
            <Text style={styles.errorText}>{error}</Text>
            <Pressable onPress={onRetry}><Text style={styles.retry}>RETRY</Text></Pressable>
          </View>
        ) : (
          <>
            <View style={styles.summary}>
              <View style={styles.aqiWrap}>
                <Text style={styles.aqi}>{aqi ?? '—'}</Text>
                <Text style={styles.aqiLabel}>US AQI</Text>
              </View>
              <View style={styles.statusWrap}>
                <View style={styles.statusLine}>
                  <View style={[styles.statusDot, { backgroundColor: status.color }]} />
                  <Text style={[styles.status, { color: status.color }]}>{status.label}</Text>
                </View>
                <Text style={styles.advice}>{status.advice}</Text>
              </View>
              <WeatherSymbol name="wind" size={22} color="#A78A5D" />
            </View>
            <View style={styles.divider} />
            <View style={styles.pollutants}>
              <Pollutant label="PM2.5" value={airQuality?.current.pm2_5} />
              <Pollutant label="PM10" value={airQuality?.current.pm10} />
              <Pollutant label="OZONE" value={airQuality?.current.ozone} />
            </View>
            {error ? <Text style={styles.staleNotice}>{error}</Text> : null}
          </>
        )}
      </View>
      <Text style={styles.unitNote}>Modeled estimates · particles and ozone in µg/m³ · US AQI scale</Text>
    </View>
  );
}

function Pollutant({ label, value }: { label: string; value: number | null | undefined }) {
  return (
    <View style={styles.pollutant}>
      <Text style={styles.pollutantValue}>{value == null ? '—' : value.toFixed(1)}</Text>
      <Text style={styles.pollutantLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginBottom: 27 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 17 },
  summary: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  aqiWrap: { minWidth: 55, alignItems: 'center' },
  aqi: { color: '#30312B', fontSize: 28, lineHeight: 32, fontWeight: '700' },
  aqiLabel: { color: '#898B82', fontSize: 8, letterSpacing: 1.1, marginTop: 2 },
  statusWrap: { flex: 1 },
  statusLine: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  statusDot: { width: 7, height: 7, borderRadius: 4 },
  status: { fontSize: 12, fontWeight: '700' },
  advice: { color: '#77786F', fontSize: 11, lineHeight: 16, marginTop: 5 },
  divider: { height: 1, backgroundColor: '#F0EFEA', marginVertical: 14 },
  pollutants: { flexDirection: 'row' },
  pollutant: { flex: 1 },
  pollutantValue: { color: '#30312B', fontSize: 14, fontWeight: '600' },
  pollutantLabel: { color: '#898B82', fontSize: 8, letterSpacing: 1, marginTop: 3 },
  loading: { minHeight: 90, alignItems: 'center', justifyContent: 'center' },
  errorRow: { minHeight: 75, flexDirection: 'row', alignItems: 'center', gap: 12 },
  errorText: { flex: 1, color: '#833D3B', fontSize: 12, lineHeight: 18 },
  retry: { color: '#833D3B', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  staleNotice: { color: '#A17A27', fontSize: 10, marginTop: 10 },
  unitNote: { color: '#A0A198', fontSize: 9, marginTop: 8, marginLeft: 2 },
});
