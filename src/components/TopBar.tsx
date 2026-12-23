import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import WeatherSymbol from './WeatherSymbol';

type Props = {
  locating: boolean;
  onLocate: () => void;
  onSearch: () => void;
};

export default function TopBar({ locating, onLocate, onSearch }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.brand}>
        <View style={styles.mark}><WeatherSymbol name="sun" size={18} color="#FFFAF1" strokeWidth={2} /></View>
        <Text style={styles.brandName}>SOLSTICE</Text>
      </View>
      <View style={styles.actions}>
        <Pressable accessibilityLabel="Use my current location" onPress={onLocate} style={styles.button}>
          {locating ? <ActivityIndicator size="small" color="#31352F" /> : <WeatherSymbol name="navigation" size={19} color="#343630" />}
        </Pressable>
        <Pressable accessibilityLabel="Search for a city" onPress={onSearch} style={styles.button}>
          <WeatherSymbol name="search" size={19} color="#343630" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  mark: { width: 28, height: 28, borderRadius: 9, backgroundColor: '#E8A951', alignItems: 'center', justifyContent: 'center' },
  brandName: { color: '#292B26', fontSize: 12, fontWeight: '800', letterSpacing: 2.5 },
  actions: { flexDirection: 'row', gap: 9 },
  button: { width: 42, height: 42, borderRadius: 14, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#ECEAE4', alignItems: 'center', justifyContent: 'center' },
});
