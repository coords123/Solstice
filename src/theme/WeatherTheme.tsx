import { createContext, useContext, type ReactNode } from 'react';

export type WeatherTheme = {
  background: string;
  surface: string;
  raisedSurface: string;
  hero: string;
  text: string;
  muted: string;
  subtle: string;
  accent: string;
  accentStrong: string;
  accentSoft: string;
  border: string;
  divider: string;
  control: string;
  dangerBackground: string;
  dangerBorder: string;
  dangerText: string;
  isDark: boolean;
};

const themes: Record<'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'stormy' | 'night', WeatherTheme> = {
  sunny: {
    background: '#FAF7EF',
    surface: '#FFFFFF',
    raisedSurface: '#FBFAF7',
    hero: '#F0E2C2',
    text: '#292B25',
    muted: '#85877F',
    subtle: '#A0A198',
    accent: '#B7792D',
    accentStrong: '#9B6124',
    accentSoft: '#F3E9D4',
    border: '#ECEAE4',
    divider: '#F0EFEA',
    control: '#F7F1E5',
    dangerBackground: '#FCE9E6',
    dangerBorder: '#F1C9C4',
    dangerText: '#833D3B',
    isDark: false,
  },
  cloudy: {
    background: '#F1F4F3',
    surface: '#FFFFFF',
    raisedSurface: '#F8FAF9',
    hero: '#E1E9E7',
    text: '#29312F',
    muted: '#78817F',
    subtle: '#9AA3A0',
    accent: '#5D7D75',
    accentStrong: '#45675F',
    accentSoft: '#E6EFED',
    border: '#E1E8E6',
    divider: '#E9EEEC',
    control: '#F3F7F6',
    dangerBackground: '#FCE9E6',
    dangerBorder: '#F1C9C4',
    dangerText: '#833D3B',
    isDark: false,
  },
  rainy: {
    background: '#EEF4F7',
    surface: '#FFFFFF',
    raisedSurface: '#F8FBFC',
    hero: '#DCEAF1',
    text: '#29343A',
    muted: '#71818A',
    subtle: '#91A1A8',
    accent: '#4D7895',
    accentStrong: '#355F7C',
    accentSoft: '#E3EEF3',
    border: '#DCE7EC',
    divider: '#E7EEF1',
    control: '#F2F7F9',
    dangerBackground: '#FCE9E6',
    dangerBorder: '#F1C9C4',
    dangerText: '#833D3B',
    isDark: false,
  },
  snowy: {
    background: '#F1F5FA',
    surface: '#FFFFFF',
    raisedSurface: '#F9FBFE',
    hero: '#E0EAF5',
    text: '#293444',
    muted: '#78879A',
    subtle: '#98A5B5',
    accent: '#5D7FA3',
    accentStrong: '#426589',
    accentSoft: '#E5EDF6',
    border: '#E0E8F0',
    divider: '#E9EEF4',
    control: '#F3F7FB',
    dangerBackground: '#FCE9E6',
    dangerBorder: '#F1C9C4',
    dangerText: '#833D3B',
    isDark: false,
  },
  stormy: {
    background: '#202A38',
    surface: '#2A3545',
    raisedSurface: '#303D4F',
    hero: '#35465B',
    text: '#F2F4F6',
    muted: '#B3C0CC',
    subtle: '#98A7B5',
    accent: '#F0BD76',
    accentStrong: '#F0BD76',
    accentSoft: '#3B5064',
    border: '#465669',
    divider: '#435365',
    control: '#45576B',
    dangerBackground: '#4A3034',
    dangerBorder: '#70454A',
    dangerText: '#FFD3D0',
    isDark: true,
  },
  night: {
    background: '#202638',
    surface: '#2A3144',
    raisedSurface: '#30394E',
    hero: '#333E57',
    text: '#F2F1EE',
    muted: '#B5BDCA',
    subtle: '#969FB0',
    accent: '#E8BA70',
    accentStrong: '#E8BA70',
    accentSoft: '#3C4359',
    border: '#434C60',
    divider: '#40495D',
    control: '#414A60',
    dangerBackground: '#4A3034',
    dangerBorder: '#70454A',
    dangerText: '#FFD3D0',
    isDark: true,
  },
};

const ThemeContext = createContext<WeatherTheme>(themes.sunny);

export function getWeatherTheme(weatherCode?: number, isDay = true, weatherColors = true): WeatherTheme {
  if (!weatherColors || weatherCode === undefined) return themes.sunny;
  if (weatherCode >= 95) return themes.stormy;
  if ((weatherCode >= 71 && weatherCode <= 77) || (weatherCode >= 85 && weatherCode <= 86)) return themes.snowy;
  if ((weatherCode >= 51 && weatherCode <= 67) || (weatherCode >= 80 && weatherCode <= 82)) return themes.rainy;
  if (!isDay) return themes.night;
  if (weatherCode === 45 || weatherCode === 48 || weatherCode >= 2) return themes.cloudy;
  return themes.sunny;
}

export function WeatherThemeProvider({ theme, children }: { theme: WeatherTheme; children: ReactNode }) {
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useWeatherTheme() {
  return useContext(ThemeContext);
}
