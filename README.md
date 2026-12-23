# Solstice

A minimalist, four-page weather app built with Expo and React Native, using Lucide vector icons and a weather-responsive color theme. The palette shifts with current conditions and day/night status. Navigate between Today, Forecast, Air Quality, and Saved Places. Features include current conditions, a live city-local clock formatted for the selected location's timezone, configurable metric or imperial units, 12- or 24-hour time, optional weather-responsive colors, a 24-hour hourly forecast, daily rain probabilities, a 7-day outlook, wind direction and gusts, dew point, visibility, pressure, cloud cover, daylight duration, a rain outlook, local air quality with health guidance, city search, optional current-location weather, and a multi-city weather watchlist.

## Run locally

```sh
npm install
npm start
```

Use the Expo CLI to open the app on a device or simulator. For web, run `npm run web`.

## Weather data

Solstice uses the free Open-Meteo Forecast, Air Quality, and Geocoding APIs. The live city clock formats the current device time for the location's IANA timezone returned by Open-Meteo. No API key is required. Weather data is provided under CC BY 4.0; attribution is shown in the app.

Location access is optional and is requested only when you tap the location button. City search works without location permission.

The city found with **Use my current location**, display preferences, and saved places are stored locally on the device. Search for several cities from Saved Places and add them without changing the saved current-location city. UI components live in `src/components`, with Open-Meteo requests, shared weather types, and formatting helpers kept in separate service, type, and utility modules.
