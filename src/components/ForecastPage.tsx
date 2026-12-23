import type { Forecast, Place, TemperatureUnit } from '../types/weather';
import PageHeading from './PageHeading';
import WeeklyForecast from './WeeklyForecast';
import RainOutlook from './RainOutlook';

type Props = {
  place: Place;
  forecast: Forecast | null;
  loading: boolean;
  unit: TemperatureUnit;
};

export default function ForecastPage({ place, forecast, loading, unit }: Props) {
  return (
    <>
      <PageHeading title="7-day forecast" place={place} subtitle="A closer look at the week ahead." />
      <WeeklyForecast forecast={forecast} loading={loading} unit={unit} />
      <RainOutlook forecast={forecast} />
    </>
  );
}
