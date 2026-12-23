import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useWeatherTheme } from '../theme/WeatherTheme';

type Props = {
  message: string;
  onRetry: () => void;
};

export default function ErrorBanner({ message, onRetry }: Props) {
  const theme = useWeatherTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.dangerBackground, borderColor: theme.dangerBorder }]}>
      <Text style={[styles.message, { color: theme.dangerText }]}>{message}</Text>
      <Pressable onPress={onRetry}><Text style={[styles.retry, { color: theme.dangerText }]}>RETRY</Text></Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { borderWidth: 1, borderRadius: 14, padding: 13, marginBottom: 24, flexDirection: 'row', alignItems: 'center', gap: 10 },
  message: { fontSize: 12, flex: 1, lineHeight: 18 },
  retry: { fontSize: 10, fontWeight: '800', letterSpacing: 1 },
});
