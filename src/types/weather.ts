export type Place = {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
};

export type SearchResult = Place & {
  id: number;
  admin1?: string;
};

export type TemperatureUnit = 'F' | 'C';
export type MeasurementSystem = 'metric' | 'imperial';
export type TimeFormat = '12h' | '24h';
export type WeatherSettings = {
  measurementSystem: MeasurementSystem;
  timeFormat: TimeFormat;
  weatherColors: boolean;
};

export type CurrentWeather = {
  timezone: string;
  current: {
    temperature_2m: number;
    weather_code: number;
    is_day: number;
  };
};

export type IconName =
  | 'sun'
  | 'moon'
  | 'cloudSun'
  | 'cloudMoon'
  | 'cloud'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'snow'
  | 'thunderstorm'
  | 'wind'
  | 'humidity'
  | 'thermometer'
  | 'sunrise'
  | 'sunset'
  | 'navigation'
  | 'search'
  | 'refresh'
  | 'star'
  | 'close'
  | 'pin'
  | 'arrowUpRight'
  | 'arrowDownRight'
  | 'settings'
  | 'eye'
  | 'gauge';

export type Forecast = {
  timezone: string;
  current: {
    time: string;
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
    wind_gusts_10m: number;
    weather_code: number;
    is_day: number;
    uv_index: number;
    dew_point_2m: number;
    visibility: number;
    surface_pressure: number;
    cloud_cover: number;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    precipitation_probability: number[];
    weather_code: number[];
    is_day: number[];
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    uv_index_max: number[];
    sunrise: string[];
    sunset: string[];
    daylight_duration: number[];
    precipitation_probability_max: Array<number | null>;
    precipitation_sum: number[];
    wind_gusts_10m_max: number[];
  };
};

export type AirQuality = {
  current: {
    time: string;
    us_aqi: number | null;
    pm2_5: number | null;
    pm10: number | null;
    ozone: number | null;
  };
};
