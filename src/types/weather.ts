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
  | 'arrowDownRight';

export type Forecast = {
  current: {
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    weather_code: number;
    is_day: number;
    uv_index: number;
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
