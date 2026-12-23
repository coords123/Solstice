import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Place } from '../types/weather';
import PageHeading from './PageHeading';
import WeatherSymbol from './WeatherSymbol';

type Props = {
  place: Place;
  places: Place[];
  currentIsFavorite: boolean;
  onSelect: (place: Place) => void;
  onRemove: (place: Place) => void;
  onToggleCurrent: () => void;
  onAddPlace: () => void;
};

export default function SavedPlacesPage({
  place,
  places,
  currentIsFavorite,
  onSelect,
  onRemove,
  onToggleCurrent,
  onAddPlace,
}: Props) {
  return (
    <>
      <PageHeading title="Saved places" place={place} subtitle="Your favorite forecasts, all in one place." />
      {!currentIsFavorite ? (
        <Pressable onPress={onToggleCurrent} style={styles.currentAction}>
          <WeatherSymbol name="star" size={17} color="#A66D25" />
          <Text style={styles.currentActionText}>Save {place.name}</Text>
        </Pressable>
      ) : null}
      <Pressable onPress={onAddPlace} style={styles.addAction}>
        <WeatherSymbol name="search" size={17} color="#FFFFFF" />
        <Text style={styles.addActionText}>Find a city</Text>
      </Pressable>
      {places.length > 0 ? (
        <View style={styles.list}>
          {places.map((savedPlace, index) => {
            const active = savedPlace.latitude === place.latitude && savedPlace.longitude === place.longitude;
            return (
              <View key={`${savedPlace.latitude}-${savedPlace.longitude}`} style={[styles.row, index < places.length - 1 && styles.divider]}>
                <Pressable onPress={() => onSelect(savedPlace)} style={styles.placeButton}>
                  <View style={[styles.pin, active && styles.activePin]}>
                    <WeatherSymbol name="pin" size={17} color={active ? '#966324' : '#85877F'} />
                  </View>
                  <View style={styles.placeCopy}>
                    <Text style={styles.placeName}>{savedPlace.name}</Text>
                    <Text style={styles.country}>{savedPlace.country || 'Weather forecast'}</Text>
                  </View>
                </Pressable>
                <Pressable
                  accessibilityLabel={`Remove ${savedPlace.name} from saved places`}
                  hitSlop={10}
                  onPress={() => onRemove(savedPlace)}
                  style={styles.remove}
                >
                  <WeatherSymbol name="close" size={16} color="#898B82" />
                </Pressable>
              </View>
            );
          })}
        </View>
      ) : (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}><WeatherSymbol name="star" size={22} color="#A66D25" /></View>
          <Text style={styles.emptyTitle}>No saved places yet</Text>
          <Text style={styles.emptyText}>Save a city to get back to its forecast quickly.</Text>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  currentAction: { minHeight: 48, borderRadius: 14, paddingHorizontal: 15, backgroundColor: '#F0E7D5', flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 10 },
  currentActionText: { color: '#4C402E', fontSize: 13, fontWeight: '600' },
  addAction: { minHeight: 48, borderRadius: 14, paddingHorizontal: 15, backgroundColor: '#30312B', flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 19 },
  addActionText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
  list: { backgroundColor: '#FFFFFF', borderRadius: 19, paddingHorizontal: 15 },
  row: { minHeight: 72, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  divider: { borderBottomWidth: 1, borderBottomColor: '#F0EFEA' },
  placeButton: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 },
  pin: { width: 38, height: 38, borderRadius: 13, backgroundColor: '#F4F3EF', alignItems: 'center', justifyContent: 'center' },
  activePin: { backgroundColor: '#F0E7D5' },
  placeCopy: { flex: 1 },
  placeName: { color: '#30312B', fontSize: 14, fontWeight: '600' },
  country: { color: '#898B82', fontSize: 11, marginTop: 3 },
  remove: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  empty: { alignItems: 'center', paddingHorizontal: 20, paddingVertical: 45, backgroundColor: '#FFFFFF', borderRadius: 19 },
  emptyIcon: { width: 48, height: 48, borderRadius: 16, backgroundColor: '#F0E7D5', alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  emptyTitle: { color: '#30312B', fontSize: 15, fontWeight: '700' },
  emptyText: { color: '#898B82', fontSize: 12, marginTop: 6, textAlign: 'center' },
});
