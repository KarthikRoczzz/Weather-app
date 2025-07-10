# Weather App

A simple web application to get the latest weather updates for any city, your current location, or selected countries via an interactive SVG map.

## Features
- Search weather by city name
- Get weather for your current location using geolocation
- Toggle between Celsius (°C) and Fahrenheit (°F)
- Interactive SVG map for country/capital selection
- Displays temperature, weather description, feels like, humidity, wind speed
- Error handling for invalid city names and geolocation issues

## Setup
1. Clone or download this repository.
2. Place your OpenWeather API key in `script.js` (replace the value of `API_KEY`).
3. Make sure `world.svg` (and/or `india-map.svg` if using state map) is present in the project folder.
4. Open `index.html` in your browser.

## Usage
- Enter a city name and click "Get Weather" or press Enter.
- Click "📍 Use My Location" to get weather for your current location.
- Use the unit toggle to switch between °C and °F.
- Click on a country in the SVG map to get its capital's weather.

## Customization
- Expand the `capitals` object in `script.js` to add more countries/capitals.
- For India states, expand the `stateCapitals` object.

## Dependencies
- [OpenWeather API](https://openweathermap.org/api)

## License
This project is for educational purposes.
