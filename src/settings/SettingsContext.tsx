import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { WeatherSettings } from '../types/weather';

const SETTINGS_KEY = 'solstice.settings.v1';

const DEFAULT_SETTINGS: WeatherSettings = {
  measurementSystem: 'imperial',
  timeFormat: '24h',
  weatherColors: true,
};

type SettingsContextValue = {
  settings: WeatherSettings;
  ready: boolean;
  error: string;
  updateSettings: (updates: Partial<WeatherSettings>) => void;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

function isWeatherSettings(value: unknown): value is WeatherSettings {
  if (typeof value !== 'object' || value === null) return false;
  const settings = value as Record<string, unknown>;
  return (settings.measurementSystem === 'metric' || settings.measurementSystem === 'imperial')
    && (settings.timeFormat === '12h' || settings.timeFormat === '24h')
    && typeof settings.weatherColors === 'boolean';
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const loadSettings = async () => {
      try {
        const stored = await AsyncStorage.getItem(SETTINGS_KEY);
        if (!active) return;
        if (stored) {
          try {
            const parsed: unknown = JSON.parse(stored);
            if (!isWeatherSettings(parsed)) throw new Error('Invalid settings');
            setSettings(parsed);
          } catch {
            setError('Saved settings could not be read. Defaults are being used.');
          }
        }
      } catch {
        if (active) setError('Saved settings could not be loaded. Defaults are being used.');
      } finally {
        if (active) setReady(true);
      }
    };

    void loadSettings();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)).catch(() => {
      setError('Settings could not be saved on this device.');
    });
  }, [ready, settings]);

  const updateSettings = useCallback((updates: Partial<WeatherSettings>) => {
    setError('');
    setSettings((current) => ({ ...current, ...updates }));
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, ready, error, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider.');
  return context;
}
