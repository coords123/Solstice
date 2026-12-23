import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { SearchResult } from '../types/weather';
import { searchPlaces } from '../services/openMeteo';
import WeatherSymbol from './WeatherSymbol';

type Props = {
  visible: boolean;
  onClose: () => void;
  onSelect: (place: SearchResult) => void;
};

export default function SearchModal({ visible, onClose, onSelect }: Props) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!visible) {
      setQuery('');
      setResults([]);
      setError('');
    }
  }, [visible]);

  const runSearch = async () => {
    const trimmed = query.trim();
    if (!trimmed) return;
    setSearching(true);
    setError('');
    try {
      setResults(await searchPlaces(trimmed));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Search failed.');
    } finally {
      setSearching(false);
    }
  };

  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Find your place</Text>
              <Text style={styles.subtitle}>A little sunshine, wherever you are.</Text>
            </View>
            <Pressable onPress={onClose} style={styles.close}><WeatherSymbol name="close" size={19} color="#45463F" /></Pressable>
          </View>
          <View style={styles.inputWrap}>
            <WeatherSymbol name="search" size={18} color="#74766E" />
            <TextInput
              autoFocus
              value={query}
              onChangeText={(value) => { setQuery(value); setError(''); setResults([]); }}
              onSubmitEditing={() => void runSearch()}
              placeholder="City, town or postcode"
              placeholderTextColor="#8E8F88"
              returnKeyType="search"
              style={styles.input}
            />
            <Pressable accessibilityLabel="Search" onPress={() => void runSearch()} style={styles.submit}>
              <Text style={styles.submitText}>GO</Text>
            </Pressable>
          </View>
          <ScrollView keyboardShouldPersistTaps="handled" style={styles.results}>
            {searching ? <ActivityIndicator style={styles.spinner} color="#B7792D" /> : null}
            {error ? <Text style={styles.error}>{error}</Text> : null}
            {!searching && query.trim().length > 0 && results.length === 0 && !error ? (
              <Text style={styles.noResults}>No places found. Try a nearby city.</Text>
            ) : null}
            {results.map((result) => (
              <Pressable key={result.id} onPress={() => onSelect(result)} style={styles.resultRow}>
                <View style={styles.pin}><WeatherSymbol name="pin" size={17} color="#9B6F35" /></View>
                <View style={styles.resultText}>
                  <Text style={styles.resultName}>{result.name}</Text>
                  <Text style={styles.resultCountry}>{[result.admin1, result.country].filter(Boolean).join(', ')}</Text>
                </View>
                <WeatherSymbol name="arrowUpRight" size={16} color="#8B7657" />
              </Pressable>
            ))}
          </ScrollView>
          <Text style={styles.attribution}>Place names provided by Open-Meteo Geocoding API</Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(30,31,27,0.45)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: '#F7F6F2', borderTopLeftRadius: 26, borderTopRightRadius: 26, paddingHorizontal: 22, paddingTop: 12, paddingBottom: 30, maxHeight: '85%', minHeight: 330 },
  handle: { width: 38, height: 4, borderRadius: 2, backgroundColor: '#D8D6CE', alignSelf: 'center', marginBottom: 21 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { color: '#292B25', fontSize: 21, fontWeight: '700' },
  subtitle: { color: '#85877F', fontSize: 12, marginTop: 4 },
  close: { width: 34, height: 34, backgroundColor: '#ECEBE5', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  inputWrap: { height: 52, borderRadius: 14, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E7E5DE', flexDirection: 'row', alignItems: 'center', paddingLeft: 13, paddingRight: 6, marginBottom: 13 },
  input: { flex: 1, color: '#292B25', fontSize: 14, height: '100%' },
  submit: { backgroundColor: '#E8A951', borderRadius: 10, height: 38, minWidth: 45, alignItems: 'center', justifyContent: 'center' },
  submitText: { color: '#35291B', fontSize: 10, fontWeight: '900', letterSpacing: 1 },
  results: { flexGrow: 0 },
  spinner: { marginVertical: 14 },
  error: { color: '#833D3B', fontSize: 12, marginVertical: 8 },
  noResults: { color: '#85877F', fontSize: 12, paddingVertical: 14 },
  resultRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#EAE8E1' },
  pin: { width: 37, height: 37, borderRadius: 12, backgroundColor: '#F0E7D5', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  resultText: { flex: 1 },
  resultName: { color: '#30312B', fontSize: 14, fontWeight: '600' },
  resultCountry: { color: '#85877F', fontSize: 11, marginTop: 3 },
  attribution: { color: '#A0A198', fontSize: 9, textAlign: 'center', marginTop: 17 },
});
