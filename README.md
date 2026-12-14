# SkyCast — Weather Dashboard

A responsive weather dashboard built with HTML, CSS and vanilla JavaScript. It uses the free Open-Meteo Geocoding and Forecast APIs; no API key is required.

## Features
- Search for a city by name
- Current temperature, weather condition, wind speed and WMO weather code
- Five-day forecast with daily high and low temperatures
- Last five successfully searched cities saved in localStorage, with quick-search buttons
- Recent city shortcuts persist after refreshing the page
- Responsive layout for mobile, tablet and desktop
- Loading, city-not-found, network and server error handling

## Recent searches

The dashboard stores up to five successfully searched city names in your browser localStorage. Select a recent-city button to search again. The list remains after a page refresh on the same browser/device.

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a browser. If your browser restricts requests from local files, run a local server:
   - VS Code: use the Live Server extension.
   - Python: `python -m http.server 8000`
3. Visit `http://localhost:8000`.

## APIs used
- Geocoding: `https://geocoding-api.open-meteo.com/v1/search`
- Forecast: `https://api.open-meteo.com/v1/forecast`

Weather data is provided by [Open-Meteo](https://open-meteo.com/).

## Deployment
This is a static site. It can be deployed using GitHub Pages:
1. Push the project files to a public GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.
5. Wait for the published URL to appear in the Pages section.

## Live demo

https://anuraggupta0.github.io/weather-dashboard/