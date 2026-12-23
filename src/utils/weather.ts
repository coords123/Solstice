import type { TemperatureUnit, TimeFormat } from "../types/weather";

export function weatherDetails(code: number, isDay = true) {
  if (code === 0)
    return { label: "Clear sky", icon: isDay ? "sun" : "moon" } as const;
  if (code <= 3)
    return {
      label: code === 1 ? "Mostly clear" : "Partly cloudy",
      icon: isDay ? "cloudSun" : "cloudMoon",
    } as const;
  if (code === 45 || code === 48)
    return { label: "Misty", icon: "fog" } as const;
  if (code >= 51 && code <= 57)
    return { label: "Drizzle", icon: "drizzle" } as const;
  if (code >= 61 && code <= 67)
    return { label: "Rain showers", icon: "rain" } as const;
  if (code >= 71 && code <= 77)
    return { label: "Snowfall", icon: "snow" } as const;
  if (code >= 80 && code <= 82)
    return { label: "Rain showers", icon: "rain" } as const;
  if (code >= 85 && code <= 86)
    return { label: "Snow showers", icon: "snow" } as const;
  if (code >= 95)
    return { label: "Thunderstorm", icon: "thunderstorm" } as const;
  return { label: "Cloudy", icon: "cloud" } as const;
}

export function formatTemperature(valueF: number, unit: TemperatureUnit) {
  return Math.round(unit === "C" ? ((valueF - 32) * 5) / 9 : valueF);
}

export function formatWind(valueMph: number, unit: TemperatureUnit) {
  return `${Math.round(unit === "C" ? valueMph * 1.60934 : valueMph)} ${unit === "C" ? "km/h" : "mph"}`;
}

export function formatWindDirection(value: number) {
  const directions = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
  const direction = directions[Math.round(value / 22.5) % directions.length];
  return `${direction} · ${Math.round(value)}°`;
}

export function formatVisibility(valueFeet: number, unit: TemperatureUnit) {
  const distance = unit === "C" ? valueFeet * 0.0003048 : valueFeet / 5280;
  return `${distance.toFixed(1)} ${unit === "C" ? "km" : "mi"}`;
}

export function formatPressure(valueHpa: number, unit: TemperatureUnit) {
  return unit === "C"
    ? `${Math.round(valueHpa)} hPa`
    : `${(valueHpa * 0.02953).toFixed(2)} inHg`;
}

export function formatPrecipitation(valueInches: number, unit: TemperatureUnit) {
  return unit === "C"
    ? `${(valueInches * 25.4).toFixed(1)} mm`
    : `${valueInches.toFixed(2)} in`;
}

export function formatDuration(valueSeconds: number) {
  const totalMinutes = Math.round(valueSeconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${minutes}m`;
}

export function formatDay(value: string) {
  return new Date(`${value}T12:00:00`).toLocaleDateString(undefined, {
    weekday: "short",
  });
}

export function formatHour(value: string, timeFormat: TimeFormat = "24h") {
  const match = value.match(/T(\d{1,2}):(\d{2})/);
  if (!match) return "—";
  const hour = Number(match[1]);
  if (timeFormat === "12h") {
    return `${hour % 12 || 12}:${match[2]} ${hour >= 12 ? "PM" : "AM"}`;
  }
  return `${match[1].padStart(2, "0")}:${match[2]}`;
}

export function formatLocalTime(value: string, timeFormat: TimeFormat = "24h") {
  return formatHour(value, timeFormat);
}

export function formatCityTime(timezone: string, timeFormat: TimeFormat, date = new Date()) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: timeFormat === "24h" ? "h23" : "h12",
  }).format(date);
}

export function samePlace(
  first: { latitude: number; longitude: number },
  second: { latitude: number; longitude: number },
) {
  return (
    first.latitude.toFixed(3) === second.latitude.toFixed(3) &&
    first.longitude.toFixed(3) === second.longitude.toFixed(3)
  );
}
