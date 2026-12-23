import { StyleSheet, Text, View } from 'react-native';
import { useWeatherTheme } from '../theme/WeatherTheme';

type Props = {
  children: string;
  trailing?: string;
};

export default function SectionTitle({ children, trailing }: Props) {
  const theme = useWeatherTheme();

  return (
    <View style={styles.row}>
      <Text style={[styles.title, { color: theme.text }]}>{children}</Text>
      {trailing ? <Text style={[styles.trailing, { color: theme.muted }]}>{trailing}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 13 },
  title: { fontSize: 18, fontWeight: '700', letterSpacing: -0.3 },
  trailing: { fontSize: 9, letterSpacing: 1.25, fontWeight: '700' },
});
