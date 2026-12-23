import type { AirQuality, Forecast, Place } from '../types/weather';
import AirQualityCard from './AirQualityCard';
import PageHeading from './PageHeading';
import WeatherDetails from './WeatherDetails';

type Props = {
  place: Place;
  forecast: Forecast | null;
  airQuality: AirQuality | null;
  loading: boolean;
  error: string;
  onRetry: () => void;
};

export default function AirQualityPage({ place, forecast, airQuality, loading, error, onRetry }: Props) {
  return (
    <>
      <PageHeading title="Air quality" place={place} subtitle="Local air conditions and health guidance." />
      <AirQualityCard airQuality={airQuality} loading={loading} error={error} onRetry={onRetry} />
      <WeatherDetails forecast={forecast} />
    </>
  );
}
