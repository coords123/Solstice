import type { TemperatureUnit } from '../types/weather';

export function weatherDetails(code: number, isDay = true) {
  if (code === 0) return { label: 'Clear sky', icon: isDay ? 'sun' : 'moon' } as const;
  if (code <= 3) return { label: code === 1 ? 'Mostly clear' : 'Partly cloudy', icon: isDay ? 'cloudSun' : 'cloudMoon' } as const;
  if (code === 45 || code === 48) return { label: 'Misty', icon: 'fog' } as const;
  if (code >= 51 && code <= 57) return { label: 'Drizzle', icon: 'drizzle' } as const;
  if (code >= 61 && code <= 67) return { label: 'Rain showers', icon: 'rain' } as const;
  if (code >= 71 && code <= 77) return { label: 'Snowfall', icon: 'snow' } as const;
  if (code >= 80 && code <= 82) return { label: 'Rain showers', icon: 'rain' } as const;
  if (code >= 85 && code <= 86) return { label: 'Snow showers', icon: 'snow' } as const;
  if (code >= 95) return { label: 'Thunderstorm', icon: 'thunderstorm' } as const;
  return { label: 'Cloudy', icon: 'cloud' } as const;
}

export function formatTemperature(valueF: number, unit: TemperatureUnit) {
  return Math.round(unit === 'C' ? (valueF - 32) * 5 / 9 : valueF);
}

export function formatWind(valueMph: number, unit: TemperatureUnit) {
  return `${Math.round(unit === 'C' ? valueMph * 1.60934 : valueMph)} ${unit === 'C' ? 'km/h' : 'mph'}`;
}

export function formatDay(value: string) {
  return new Date(`${value}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short' });
}

export function formatHour(value: string) {
  return new Date(value).toLocaleTimeString(undefined, { hour: 'numeric' });
}

export function formatLocalTime(value: string) {
  const [hours, minutes] = value.split('T')[1]?.split(':') ?? [];
  if (hours === undefined || minutes === undefined) return '—';
  return new Date(2020, 0, 1, Number(hours), Number(minutes)).toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function samePlace(first: { latitude: number; longitude: number }, second: { latitude: number; longitude: number }) {
  return first.latitude.toFixed(3) === second.latitude.toFixed(3)
    && first.longitude.toFixed(3) === second.longitude.toFixed(3);
}
