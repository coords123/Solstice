import { StyleSheet, View } from 'react-native';
import type { Forecast, TemperatureUnit } from '../types/weather';
import {
  formatDuration,
  formatLocalTime,
  formatPrecipitation,
  formatPressure,
  formatTemperature,
  formatVisibility,
  formatWind,
  formatWindDirection,
} from '../utils/weather';
import { useSettings } from '../settings/SettingsContext';
import SectionTitle from './SectionTitle';
import WeatherMetricCard from './WeatherMetricCard';

type Props = {
  forecast: Forecast | null;
};

export default function WeatherDetails({ forecast }: Props) {
  const { settings } = useSettings();
  const unit: TemperatureUnit = settings.measurementSystem === 'metric' ? 'C' : 'F';
  const today = forecast?.daily;
  const current = forecast?.current;

  return (
    <View style={styles.section}>
      <SectionTitle trailing="LIVE & TODAY">Weather details</SectionTitle>
      <View style={styles.grid}>
        <WeatherMetricCard label="UV INDEX" value={current ? current.uv_index.toFixed(1) : '—'} icon="sun" />
        <WeatherMetricCard label="SUNRISE" value={today ? formatLocalTime(today.sunrise[0], settings.timeFormat) : '—'} icon="sunrise" />
        <WeatherMetricCard label="SUNSET" value={today ? formatLocalTime(today.sunset[0], settings.timeFormat) : '—'} icon="sunset" />
        <WeatherMetricCard label="DAYLIGHT" value={today ? formatDuration(today.daylight_duration[0]) : '—'} icon="sun" />
        <WeatherMetricCard label="DEW POINT" value={current ? `${formatTemperature(current.dew_point_2m, unit)}°` : '—'} icon="humidity" />
        <WeatherMetricCard label="VISIBILITY" value={current ? formatVisibility(current.visibility, unit) : '—'} icon="eye" />
        <WeatherMetricCard label="MAX WIND GUST" value={today ? formatWind(today.wind_gusts_10m_max[0], unit) : '—'} icon="wind" />
        <WeatherMetricCard label="WIND DIRECTION" value={current ? formatWindDirection(current.wind_direction_10m) : '—'} icon="navigation" />
        <WeatherMetricCard label="PRESSURE" value={current ? formatPressure(current.surface_pressure, unit) : '—'} icon="gauge" />
        <WeatherMetricCard label="CLOUD COVER" value={current ? `${current.cloud_cover}%` : '—'} icon="cloud" />
        <WeatherMetricCard label="RAIN CHANCE" value={typeof today?.precipitation_probability_max[0] === 'number' ? `${today.precipitation_probability_max[0]}%` : '—'} icon="rain" />
        <WeatherMetricCard label="RAINFALL TODAY" value={today ? formatPrecipitation(today.precipitation_sum[0], unit) : '—'} icon="rain" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginBottom: 27 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
});
