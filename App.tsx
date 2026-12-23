import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import * as Location from 'expo-location';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AirQualityPage from './src/components/AirQualityPage';
import ErrorBanner from './src/components/ErrorBanner';
import ForecastPage from './src/components/ForecastPage';
import PageTabBar, { type PageName } from './src/components/PageTabBar';
import SearchModal from './src/components/SearchModal';
import SettingsModal from './src/components/SettingsModal';
import SavedPlacesPage from './src/components/SavedPlacesPage';
import TopBar from './src/components/TopBar';
import TodayPage from './src/components/TodayPage';
import { SettingsProvider, useSettings } from './src/settings/SettingsContext';
import { fetchAirQuality, fetchForecast } from './src/services/openMeteo';
import { getWeatherTheme, WeatherThemeProvider } from './src/theme/WeatherTheme';
import type { AirQuality, Forecast, Place, SearchResult, TemperatureUnit } from './src/types/weather';
import { samePlace } from './src/utils/weather';

const FAVORITES_KEY = 'solstice.saved-places.v1';
const CURRENT_LOCATION_KEY = 'solstice.current-location.v1';
type SearchMode = 'current' | 'save';

const INITIAL_PLACE: Place = {
  name: 'San Francisco',
  country: 'United States',
  latitude: 37.7749,
  longitude: -122.4194,
};

function isPlace(value: unknown): value is Place {
  if (typeof value !== 'object' || value === null) return false;
  const place = value as Record<string, unknown>;
  return typeof place.name === 'string'
    && typeof place.country === 'string'
    && typeof place.latitude === 'number'
    && Number.isFinite(place.latitude)
    && typeof place.longitude === 'number'
    && Number.isFinite(place.longitude);
}

export default function App() {
  return (
    <SettingsProvider>
      <AppContent />
    </SettingsProvider>
  );
}

function AppContent() {
  const { settings, updateSettings } = useSettings();
  const [place, setPlace] = useState<Place>(INITIAL_PLACE);
  const [forecast, setForecast] = useState<Forecast | null>(null);
  const [airQuality, setAirQuality] = useState<AirQuality | null>(null);
  const [airQualityLoading, setAirQualityLoading] = useState(true);
  const [favorites, setFavorites] = useState<Place[]>([]);
  const [favoritesLoaded, setFavoritesLoaded] = useState(false);
  const [activePage, setActivePage] = useState<PageName>('today');
  const [loading, setLoading] = useState(true);
  const [locating, setLocating] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchMode, setSearchMode] = useState<SearchMode>('current');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [error, setError] = useState('');
  const [airQualityError, setAirQualityError] = useState('');
  const forecastRequest = useRef(0);
  const airQualityRequest = useRef(0);
  const unit: TemperatureUnit = settings.measurementSystem === 'metric' ? 'C' : 'F';

  const loadForecast = useCallback(async (nextPlace: Place) => {
    const requestId = ++forecastRequest.current;
    const airRequestId = ++airQualityRequest.current;
    setLoading(true);
    setError('');
    setAirQuality(null);
    setAirQualityLoading(true);
    setAirQualityError('');
    try {
      const [forecastResult, airQualityResult] = await Promise.allSettled([
        fetchForecast(nextPlace),
        fetchAirQuality(nextPlace),
      ]);
      if (requestId !== forecastRequest.current) return;
      if (forecastResult.status === 'fulfilled') {
        setForecast(forecastResult.value);
        setPlace(nextPlace);
      } else {
        const message = forecastResult.reason instanceof Error
          ? forecastResult.reason.message
          : 'Unable to load weather data.';
        setError(message);
        setAirQualityError(message);
      }
      if (airRequestId === airQualityRequest.current) {
        if (forecastResult.status === 'fulfilled' && airQualityResult.status === 'fulfilled') {
          setAirQuality(airQualityResult.value);
        } else if (forecastResult.status === 'fulfilled' && airQualityResult.status === 'rejected') {
          setAirQualityError(airQualityResult.reason instanceof Error
            ? airQualityResult.reason.message
            : 'Unable to load air-quality data.');
        }
      }
    } finally {
      if (requestId === forecastRequest.current) setLoading(false);
      if (airRequestId === airQualityRequest.current) setAirQualityLoading(false);
    }
  }, []);

  const refreshAirQuality = useCallback(async (target: Place) => {
    const requestId = ++airQualityRequest.current;
    setAirQualityLoading(true);
    setAirQualityError('');
    try {
      const nextAirQuality = await fetchAirQuality(target);
      if (requestId === airQualityRequest.current) setAirQuality(nextAirQuality);
    } catch (caught) {
      if (requestId === airQualityRequest.current) {
        setAirQualityError(caught instanceof Error ? caught.message : 'Unable to load air-quality data.');
      }
    } finally {
      if (requestId === airQualityRequest.current) setAirQualityLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const restoreCurrentPlace = async () => {
      let restoredPlace = INITIAL_PLACE;
      let cacheError = '';
      try {
        const stored = await AsyncStorage.getItem(CURRENT_LOCATION_KEY);
        if (stored) {
          try {
            const parsed: unknown = JSON.parse(stored);
            if (!isPlace(parsed)) throw new Error('Invalid saved city');
            restoredPlace = parsed;
          } catch {
            cacheError = 'The saved location could not be read. Using the default city.';
          }
        }
      } catch {
        cacheError = 'The saved location could not be loaded. Using the default city.';
      }

      if (!active || forecastRequest.current !== 0) return;
      setPlace(restoredPlace);
      void loadForecast(restoredPlace);
      if (cacheError) setError(cacheError);
    };

    void restoreCurrentPlace();
    return () => { active = false; };
  }, [loadForecast]);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(FAVORITES_KEY)
      .then((stored) => {
        if (!active) return;
        if (stored) {
          try {
            const parsed: unknown = JSON.parse(stored);
            if (!Array.isArray(parsed)) throw new Error('Invalid saved places');
            setFavorites(parsed.filter(isPlace));
          } catch {
            setError('Saved places could not be read. You can add them again.');
            return;
          }
        }
        setFavoritesLoaded(true);
      })
      .catch(() => {
        if (!active) return;
        setError('Saved places could not be loaded.');
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!favoritesLoaded) return;
    AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites)).catch(() => {
      setError('Saved places could not be stored on this device.');
    });
  }, [favorites, favoritesLoaded]);

  const currentIsFavorite = useMemo(
    () => favorites.some((favorite) => samePlace(favorite, place)),
    [favorites, place],
  );
  const theme = useMemo(
    () => getWeatherTheme(forecast?.current.weather_code, forecast?.current.is_day === 1, settings.weatherColors),
    [forecast, settings.weatherColors],
  );

  const toggleFavorite = () => {
    setFavorites((current) => currentIsFavorite
      ? current.filter((favorite) => !samePlace(favorite, place))
      : [...current, place]);
  };

  const removeFavorite = (favorite: Place) => {
    setFavorites((current) => current.filter((item) => !samePlace(item, favorite)));
  };

  const choosePlace = (nextPlace: SearchResult | Place) => {
    setSearchOpen(false);
    void loadForecast(nextPlace);
  };

  const addSavedPlace = (nextPlace: SearchResult) => {
    setFavorites((current) => current.some((saved) => samePlace(saved, nextPlace))
      ? current
      : [...current, {
        name: nextPlace.name,
        country: nextPlace.country,
        latitude: nextPlace.latitude,
        longitude: nextPlace.longitude,
      }]);
  };

  const handleSearchSelect = (nextPlace: SearchResult) => {
    if (searchMode === 'save') {
      addSavedPlace(nextPlace);
      return;
    }
    choosePlace(nextPlace);
  };

  const openSearch = (mode: SearchMode) => {
    setSearchMode(mode);
    setSearchOpen(true);
  };

  const useMyLocation = async () => {
    setLocating(true);
    setError('');
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (permission.status !== 'granted') {
        throw new Error('Location permission was not granted. You can still search for a city.');
      }
      const current = await Location.getCurrentPositionAsync({});
      const [address] = await Location.reverseGeocodeAsync({
        latitude: current.coords.latitude,
        longitude: current.coords.longitude,
      });
      const currentPlace: Place = {
        name: address?.city || address?.district || 'Current location',
        country: address?.country || '',
        latitude: current.coords.latitude,
        longitude: current.coords.longitude,
      };
      void AsyncStorage.setItem(CURRENT_LOCATION_KEY, JSON.stringify(currentPlace)).catch(() => {
        setError('Your current-location city could not be saved on this device.');
      });
      await loadForecast(currentPlace);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to access your location.');
    } finally {
      setLocating(false);
    }
  };

  return (
    <WeatherThemeProvider theme={theme}>
      <SafeAreaProvider>
      <SafeAreaView style={[styles.background, { backgroundColor: theme.background }]}>
        <StatusBar style={theme.isDark ? 'light' : 'dark'} />
        <View style={styles.header}>
        <TopBar
          locating={locating}
          onLocate={() => void useMyLocation()}
          onSearch={() => openSearch('current')}
          onSettings={() => setSettingsOpen(true)}
        />
        </View>
        {error ? <View style={styles.error}><ErrorBanner message={error} onRetry={() => void loadForecast(place)} /></View> : null}
        <ScrollView key={activePage} style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {activePage === 'today' ? (
            <TodayPage
              place={place}
              forecast={forecast}
              loading={loading}
              unit={unit}
              favorite={currentIsFavorite}
              onToggleFavorite={toggleFavorite}
              onToggleUnit={() => updateSettings({
                measurementSystem: settings.measurementSystem === 'metric' ? 'imperial' : 'metric',
              })}
              onRefresh={() => void loadForecast(place)}
            />
          ) : null}
          {activePage === 'forecast' ? (
            <ForecastPage place={place} forecast={forecast} loading={loading} unit={unit} />
          ) : null}
          {activePage === 'air' ? (
            <AirQualityPage
              place={place}
              forecast={forecast}
              airQuality={airQuality}
              loading={airQualityLoading}
              error={airQualityError}
              onRetry={() => void refreshAirQuality(place)}
            />
          ) : null}
          {activePage === 'saved' ? (
            <SavedPlacesPage
              place={place}
              places={favorites}
              currentIsFavorite={currentIsFavorite}
              onSelect={choosePlace}
              onRemove={removeFavorite}
              onToggleCurrent={toggleFavorite}
              onAddPlace={() => openSearch('save')}
            />
          ) : null}
          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: theme.muted }]}>Weather by <Text style={[styles.footerBrand, { color: theme.accentStrong }]}>Open-Meteo</Text></Text>
            <Text style={[styles.footerSubtext, { color: theme.subtle }]}>Open data · CC BY 4.0</Text>
          </View>
        </ScrollView>
        <PageTabBar activePage={activePage} onChange={setActivePage} />
        <SearchModal
          visible={searchOpen}
          onClose={() => setSearchOpen(false)}
          mode={searchMode}
          savedPlaces={favorites}
          onSelect={handleSearchSelect}
          onSave={addSavedPlace}
        />
        <SettingsModal
          visible={settingsOpen}
          onClose={() => setSettingsOpen(false)}
        />
      </SafeAreaView>
      </SafeAreaProvider>
    </WeatherThemeProvider>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  header: { paddingHorizontal: 22, paddingTop: 14, maxWidth: 664, width: '100%', alignSelf: 'center' },
  error: { paddingHorizontal: 22, maxWidth: 664, width: '100%', alignSelf: 'center' },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 22, paddingTop: 4, paddingBottom: 22, maxWidth: 664, width: '100%', alignSelf: 'center' },
  footer: { alignItems: 'center', paddingTop: 4, paddingBottom: 12 },
  footerText: { fontSize: 11 },
  footerBrand: { fontWeight: '700' },
  footerSubtext: { fontSize: 9, marginTop: 5, letterSpacing: 0.5 },
});
