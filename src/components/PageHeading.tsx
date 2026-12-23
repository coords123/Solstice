import { StyleSheet, Text, View } from 'react-native';
import type { Place } from '../types/weather';

type Props = {
  title: string;
  place: Place;
  subtitle: string;
};

export default function PageHeading({ title, place, subtitle }: Props) {
  const location = [place.name, place.country].filter(Boolean).join(' · ').toUpperCase();

  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>{location}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 22 },
  eyebrow: { color: '#898B82', fontSize: 9, fontWeight: '700', letterSpacing: 1.15, marginBottom: 8 },
  title: { color: '#292B25', fontSize: 29, fontWeight: '700', letterSpacing: -0.8 },
  subtitle: { color: '#85877F', fontSize: 13, marginTop: 5 },
});
