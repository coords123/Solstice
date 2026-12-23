import { StyleSheet, Text, View } from 'react-native';
import type { Place } from '../types/weather';
import { useWeatherTheme } from '../theme/WeatherTheme';

type Props = {
  title: string;
  place: Place;
  subtitle: string;
};

export default function PageHeading({ title, place, subtitle }: Props) {
  const theme = useWeatherTheme();
  const location = [place.name, place.country].filter(Boolean).join(' · ').toUpperCase();

  return (
    <View style={styles.container}>
      <Text style={[styles.eyebrow, { color: theme.muted }]}>{location}</Text>
      <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
      <Text style={[styles.subtitle, { color: theme.muted }]}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 22 },
  eyebrow: { fontSize: 9, fontWeight: '700', letterSpacing: 1.15, marginBottom: 8 },
  title: { fontSize: 29, fontWeight: '700', letterSpacing: -0.8 },
  subtitle: { fontSize: 13, marginTop: 5 },
});
