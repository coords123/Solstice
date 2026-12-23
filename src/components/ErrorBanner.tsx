import { Pressable, StyleSheet, Text, View } from 'react-native';

type Props = {
  message: string;
  onRetry: () => void;
};

export default function ErrorBanner({ message, onRetry }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.message}>{message}</Text>
      <Pressable onPress={onRetry}><Text style={styles.retry}>RETRY</Text></Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#FCE9E6', borderColor: '#F1C9C4', borderWidth: 1, borderRadius: 14, padding: 13, marginBottom: 24, flexDirection: 'row', alignItems: 'center', gap: 10 },
  message: { color: '#833D3B', fontSize: 12, flex: 1, lineHeight: 18 },
  retry: { color: '#833D3B', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
});
