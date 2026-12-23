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
import type { Place, SearchResult } from '../types/weather';
import { searchPlaces } from '../services/openMeteo';
import { useWeatherTheme } from '../theme/WeatherTheme';
import { samePlace } from '../utils/weather';
import WeatherSymbol from './WeatherSymbol';

type Props = {
  visible: boolean;
  onClose: () => void;
  mode: 'current' | 'save';
  savedPlaces: Place[];
  onSelect: (place: SearchResult) => void;
  onSave: (place: SearchResult) => void;
};

export default function SearchModal({ visible, onClose, mode, savedPlaces, onSelect, onSave }: Props) {
  const theme = useWeatherTheme();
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
        <View style={[styles.sheet, { backgroundColor: theme.background }]}>
          <View style={[styles.handle, { backgroundColor: theme.border }]} />
          <View style={styles.header}>
            <View>
              <Text style={[styles.title, { color: theme.text }]}>Find your place</Text>
              <Text style={[styles.subtitle, { color: theme.muted }]}>
                {mode === 'save' ? 'Add several cities to your saved places.' : 'A little sunshine, wherever you are.'}
              </Text>
            </View>
            <Pressable accessibilityLabel="Close city search" onPress={onClose} style={[styles.close, { backgroundColor: theme.control }]}><WeatherSymbol name="close" size={19} color={theme.text} /></Pressable>
          </View>
          <View style={[styles.inputWrap, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <WeatherSymbol name="search" size={18} color={theme.muted} />
            <TextInput
              autoFocus
              value={query}
              onChangeText={(value) => { setQuery(value); setError(''); setResults([]); }}
              onSubmitEditing={() => void runSearch()}
              placeholder="City, town or postcode"
              placeholderTextColor={theme.subtle}
              returnKeyType="search"
              style={[styles.input, { color: theme.text }]}
            />
            <Pressable accessibilityLabel="Search" onPress={() => void runSearch()} style={[styles.submit, { backgroundColor: theme.accent }]}>
              <Text style={[styles.submitText, { color: theme.isDark ? '#202638' : '#35291B' }]}>GO</Text>
            </Pressable>
          </View>
          <ScrollView keyboardShouldPersistTaps="handled" style={styles.results}>
            {searching ? <ActivityIndicator style={styles.spinner} color={theme.accent} /> : null}
            {error ? <Text style={[styles.error, { color: theme.dangerText }]}>{error}</Text> : null}
            {!searching && query.trim().length > 0 && results.length === 0 && !error ? (
              <Text style={[styles.noResults, { color: theme.muted }]}>No places found. Try a nearby city.</Text>
            ) : null}
            {results.map((result) => {
              const alreadySaved = savedPlaces.some((place) => samePlace(place, result));
              const placeLabel = [result.name, result.admin1, result.country].filter(Boolean).join(', ');
              return (
                <Pressable
                  key={result.id}
                  accessibilityRole="button"
                  accessibilityLabel={mode === 'save' ? `${alreadySaved ? 'Already saved' : 'Add'} ${placeLabel}` : `View ${placeLabel} forecast`}
                  disabled={mode === 'save' && alreadySaved}
                  onPress={() => mode === 'save' ? onSave(result) : onSelect(result)}
                  style={[styles.resultRow, { borderBottomColor: theme.divider }, alreadySaved && mode === 'save' && styles.savedRow]}
                >
                  <View style={[styles.pin, { backgroundColor: theme.accentSoft }]}><WeatherSymbol name="pin" size={17} color={theme.accentStrong} /></View>
                  <View style={styles.resultText}>
                    <Text style={[styles.resultName, { color: theme.text }]}>{result.name}</Text>
                    <Text style={[styles.resultCountry, { color: theme.muted }]}>{[result.admin1, result.country].filter(Boolean).join(', ')}</Text>
                  </View>
                  {mode === 'save' ? (
                    <Text style={[styles.addLabel, { color: theme.accentStrong }]}>{alreadySaved ? 'SAVED' : 'ADD'}</Text>
                  ) : <WeatherSymbol name="arrowUpRight" size={16} color={theme.accentStrong} />}
                </Pressable>
              );
            })}
          </ScrollView>
          <Text style={[styles.attribution, { color: theme.subtle }]}>
            {mode === 'save' ? 'Tap different cities to add them to your list.' : 'Place names provided by Open-Meteo Geocoding API'}
          </Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(30,31,27,0.45)', justifyContent: 'flex-end' },
  sheet: { borderTopLeftRadius: 26, borderTopRightRadius: 26, paddingHorizontal: 22, paddingTop: 12, paddingBottom: 30, maxHeight: '85%', minHeight: 330 },
  handle: { width: 38, height: 4, borderRadius: 2, alignSelf: 'center', marginBottom: 21 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 21, fontWeight: '700' },
  subtitle: { fontSize: 12, marginTop: 4 },
  close: { width: 34, height: 34, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  inputWrap: { height: 52, borderRadius: 14, borderWidth: 1, flexDirection: 'row', alignItems: 'center', paddingLeft: 13, paddingRight: 6, marginBottom: 13 },
  input: { flex: 1, fontSize: 14, height: '100%' },
  submit: { borderRadius: 10, height: 38, minWidth: 45, alignItems: 'center', justifyContent: 'center' },
  submitText: { fontSize: 10, fontWeight: '900', letterSpacing: 1 },
  results: { flexGrow: 0 },
  spinner: { marginVertical: 14 },
  error: { color: '#833D3B', fontSize: 12, marginVertical: 8 },
  noResults: { fontSize: 12, paddingVertical: 14 },
  resultRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1 },
  pin: { width: 37, height: 37, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  resultText: { flex: 1 },
  resultName: { fontSize: 14, fontWeight: '600' },
  resultCountry: { fontSize: 11, marginTop: 3 },
  addLabel: { fontSize: 9, fontWeight: '800', letterSpacing: 0.8, paddingVertical: 8, paddingHorizontal: 10 },
  savedRow: { opacity: 0.65 },
  attribution: { fontSize: 9, textAlign: 'center', marginTop: 17 },
});
