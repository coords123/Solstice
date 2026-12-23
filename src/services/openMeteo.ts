import type { AirQuality, CurrentWeather, Forecast, Place, SearchResult } from '../types/weather';

export async function fetchCurrentWeather(place: Place): Promise<CurrentWeather> {
  const params = new URLSearchParams({
    latitude: String(place.latitude),
    longitude: String(place.longitude),
    current: 'temperature_2m,weather_code,is_day',
    temperature_unit: 'fahrenheit',
    timezone: 'auto',
  });
  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`);
  if (!response.ok) throw new Error('Current weather for this saved city is unavailable.');
  return response.json() as Promise<CurrentWeather>;
}

export async function fetchForecast(place: Place): Promise<Forecast> {
  const params = new URLSearchParams({
    latitude: String(place.latitude),
    longitude: String(place.longitude),
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,wind_direction_10m,wind_gusts_10m,weather_code,is_day,uv_index,dew_point_2m,visibility,surface_pressure,cloud_cover',
    hourly: 'temperature_2m,precipitation_probability,weather_code,is_day',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,uv_index_max,sunrise,sunset,daylight_duration,precipitation_probability_max,precipitation_sum,wind_gusts_10m_max',
    temperature_unit: 'fahrenheit',
    wind_speed_unit: 'mph',
    precipitation_unit: 'inch',
    forecast_days: '7',
    timezone: 'auto',
  });
  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`);
  if (!response.ok) throw new Error('Weather data is temporarily unavailable. Please try again.');
  return response.json() as Promise<Forecast>;
}

export async function fetchAirQuality(place: Place): Promise<AirQuality> {
  const params = new URLSearchParams({
    latitude: String(place.latitude),
    longitude: String(place.longitude),
    current: 'us_aqi,pm2_5,pm10,ozone',
    timezone: 'auto',
  });
  const response = await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?${params.toString()}`);
  if (!response.ok) throw new Error('Air-quality data is temporarily unavailable.');
  return response.json() as Promise<AirQuality>;
}

export async function searchPlaces(query: string): Promise<SearchResult[]> {
  const params = new URLSearchParams({ name: query, count: '6', language: 'en', format: 'json' });
  const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params.toString()}`);
  if (!response.ok) throw new Error('Could not search places right now. Please try again.');
  const data = (await response.json()) as { results?: SearchResult[] };
  return data.results ?? [];
}
