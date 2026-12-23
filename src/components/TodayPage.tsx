import type { Forecast, Place, TemperatureUnit } from '../types/weather';
import HourlyForecast from './HourlyForecast';
import RainOutlook from './RainOutlook';
import WeatherHero from './WeatherHero';

type Props = {
  place: Place;
  forecast: Forecast | null;
  loading: boolean;
  unit: TemperatureUnit;
  favorite: boolean;
  onToggleFavorite: () => void;
  onToggleUnit: () => void;
  onRefresh: () => void;
};

export default function TodayPage({
  place,
  forecast,
  loading,
  unit,
  favorite,
  onToggleFavorite,
  onToggleUnit,
  onRefresh,
}: Props) {
  return (
    <>
      <WeatherHero
        place={place}
        forecast={forecast}
        loading={loading}
        refreshing={loading && forecast !== null}
        favorite={favorite}
        unit={unit}
        onToggleFavorite={onToggleFavorite}
        onToggleUnit={onToggleUnit}
        onRefresh={onRefresh}
      />
      <HourlyForecast forecast={forecast} loading={loading} unit={unit} />
      <RainOutlook forecast={forecast} />
    </>
  );
}
