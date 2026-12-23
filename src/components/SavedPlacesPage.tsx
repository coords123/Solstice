import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Place } from '../types/weather';
import { useWeatherTheme } from '../theme/WeatherTheme';
import PageHeading from './PageHeading';
import SavedCityWeather from './SavedCityWeather';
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
  const theme = useWeatherTheme();

  return (
    <>
      <PageHeading title="Saved places" place={place} subtitle="Watch current conditions in your saved cities." />
      {!currentIsFavorite ? (
        <Pressable onPress={onToggleCurrent} style={[styles.currentAction, { backgroundColor: theme.accentSoft }]}>
          <WeatherSymbol name="star" size={17} color={theme.accentStrong} />
          <Text style={[styles.currentActionText, { color: theme.text }]}>Save {place.name}</Text>
        </Pressable>
      ) : null}
      <Pressable accessibilityLabel="Add cities to saved places" onPress={onAddPlace} style={[styles.addAction, { backgroundColor: theme.accent }]}>
        <WeatherSymbol name="search" size={17} color={theme.isDark ? '#202638' : '#FFFFFF'} />
        <Text style={[styles.addActionText, { color: theme.isDark ? '#202638' : '#FFFFFF' }]}>Add cities</Text>
      </Pressable>
      {places.length > 0 ? (
        <View style={[styles.list, { backgroundColor: theme.surface }]}>
          {places.map((savedPlace, index) => {
            const active = savedPlace.latitude === place.latitude && savedPlace.longitude === place.longitude;
            return (
              <View key={`${savedPlace.latitude}-${savedPlace.longitude}`} style={[styles.row, index < places.length - 1 && { borderBottomWidth: 1, borderBottomColor: theme.divider }]}>
                <Pressable accessibilityRole="button" accessibilityLabel={`View ${savedPlace.name} weather`} onPress={() => onSelect(savedPlace)} style={styles.placeButton}>
                  <View style={[styles.pin, { backgroundColor: active ? theme.accentSoft : theme.raisedSurface }]}>
                    <WeatherSymbol name="pin" size={17} color={active ? theme.accentStrong : theme.muted} />
                  </View>
                  <View style={styles.placeCopy}>
                    <Text numberOfLines={1} style={[styles.placeName, { color: theme.text }]}>{savedPlace.name}</Text>
                    <Text numberOfLines={1} style={[styles.country, { color: theme.muted }]}>{savedPlace.country || 'Weather forecast'}</Text>
                  </View>
                </Pressable>
                <SavedCityWeather place={savedPlace} />
                <Pressable
                  accessibilityLabel={`Remove ${savedPlace.name} from saved places`}
                  hitSlop={10}
                  onPress={() => onRemove(savedPlace)}
                  style={styles.remove}
                >
                  <WeatherSymbol name="close" size={16} color={theme.muted} />
                </Pressable>
              </View>
            );
          })}
        </View>
      ) : (
        <View style={[styles.empty, { backgroundColor: theme.surface }]}>
          <View style={[styles.emptyIcon, { backgroundColor: theme.accentSoft }]}><WeatherSymbol name="star" size={22} color={theme.accentStrong} /></View>
          <Text style={[styles.emptyTitle, { color: theme.text }]}>No saved places yet</Text>
          <Text style={[styles.emptyText, { color: theme.muted }]}>Save a city to get back to its forecast quickly.</Text>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  currentAction: { minHeight: 48, borderRadius: 14, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 10 },
  currentActionText: { fontSize: 13, fontWeight: '600' },
  addAction: { minHeight: 48, borderRadius: 14, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 19 },
  addActionText: { fontSize: 13, fontWeight: '600' },
  list: { borderRadius: 19, paddingHorizontal: 15 },
  row: { minHeight: 78, flexDirection: 'row', alignItems: 'center', gap: 8 },
  placeButton: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10 },
  pin: { width: 38, height: 38, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  placeCopy: { flex: 1 },
  placeName: { fontSize: 14, fontWeight: '600' },
  country: { fontSize: 11, marginTop: 3 },
  remove: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  empty: { alignItems: 'center', paddingHorizontal: 20, paddingVertical: 45, borderRadius: 19 },
  emptyIcon: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  emptyTitle: { fontSize: 15, fontWeight: '700' },
  emptyText: { fontSize: 12, marginTop: 6, textAlign: 'center' },
});
