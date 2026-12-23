# Solstice

A minimalist, four-page weather app built with Expo and React Native, using Lucide vector icons. Navigate between Today, Forecast, Air Quality, and Saved Places. Features include current conditions, an hourly forecast, a 7-day outlook, a 24-hour rain outlook, local air quality with health guidance, city search, optional current-location weather, saved cities, and °C/°F controls. Today's UV index, sunrise, and sunset are included in Air Quality details.

## Run locally

```sh
npm install
npm start
```

Use the Expo CLI to open the app on a device or simulator. For web, run `npm run web`.

## Weather data

Solstice uses the free Open-Meteo Forecast, Air Quality, and Geocoding APIs. No API key is required. Weather data is provided under CC BY 4.0; attribution is shown in the app.

Location access is optional and is requested only when you tap the location button. City search works without location permission.

Saved places are stored locally on the device. UI components live in `src/components`, with Open-Meteo requests, shared weather types, and formatting helpers kept in separate service, type, and utility modules.
