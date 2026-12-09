/*const API_KEY = '8e666cfcd77386fae22f8da361d24bc3'; // Replace with your real OpenWeather API key
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

const cityInput = document.getElementById('city-input');
const searchButton = document.getElementById('search-button');
const locationButton = document.getElementById('location-button');
const unitToggle = document.getElementById('unitToggle');

const weatherResult = document.getElementById('weather-result');
const cityName = document.getElementById('cityName');
const temperatureValue = document.getElementById('temperatureValue');
const unitLabel = document.getElementById('unitLabel');
const weatherDescription = document.getElementById('weatherDescription');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const error = document.getElementById('error');
const errorMessage = document.getElementById('error-message');

let currentUnit = 'metric'; // or 'imperial'

// Load world SVG map dynamically
fetch('world.svg') // You must place this SVG file in your project folder
  .then(res => res.text())
  .then(svg => {
    document.getElementById('india-map-container').innerHTML = svg;
    setupMapEvents();
  });

function setupMapEvents() {
  const countries = document.querySelectorAll('#india-map-container svg path');

  countries.forEach(country => {
    const code = country.id;
    country.style.cursor = 'pointer';

    country.addEventListener('click', () => {
      const capital = getCapitalFromCountryCode(code);
      if (capital) {
        fetchWeatherData(capital);
      }
    });

    country.addEventListener('mouseover', () => {
      country.style.opacity = '0.7';
    });

    country.addEventListener('mouseout', () => {
      country.style.opacity = '1';
    });
  });
}

// Capital city mapping (expand as needed)
const capitals = {
  IN: 'New Delhi',
  US: 'Washington',
  GB: 'London',
  FR: 'Paris',
  CN: 'Beijing',
  JP: 'Tokyo',
  BR: 'Brasilia',
  AU: 'Canberra'
};

function getCapitalFromCountryCode(code) {
  return capitals[code.toUpperCase()];
}

// Search by city
searchButton.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (!city) {
    showError('Please enter a city name.');
    return;
  }
  fetchWeatherData(city);
});

// Optional: Enter key support
cityInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') {
    searchButton.click();
  }
});

// Toggle unit °C <-> °F
unitToggle.addEventListener('change', () => {
  currentUnit = unitToggle.checked ? 'imperial' : 'metric';
  unitLabel.textContent = unitToggle.checked ? 'F' : 'C';
});

// Get current location weather
locationButton.addEventListener('click', () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const { latitude, longitude } = position.coords;
      fetchWeatherByCoords(latitude, longitude);
    });
  } else {
    showError('Geolocation not supported');
  }
});

function fetchWeatherByCoords(lat, lon) {
  const url = `${API_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${currentUnit}`;
  fetchWeather(url);
}

function fetchWeatherData(city) {
  const url = `${API_URL}?q=${city}&appid=${API_KEY}&units=${currentUnit}`;
  fetchWeather(url);
}

function fetchWeather(url) {
  clearError();
  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error('City not found');
      }
      return response.json();
    })
    .then(data => {
      displayWeatherData(data);
    })
    .catch(err => {
      showError(err.message);
    });
}

function displayWeatherData(data) {
  const temp = Math.round(data.main.temp);
  const feel = Math.round(data.main.feels_like);
  const humid = data.main.humidity;
  const wind = Math.round(data.wind.speed);
  const description = data.weather[0].description;
  const city = `${data.name}, ${data.sys.country}`;

  cityName.textContent = city;
  temperatureValue.textContent = temp;
  feelsLike.textContent = feel;
  humidity.textContent = humid;
  windSpeed.textContent = wind;
  weatherDescription.textContent = description;

  weatherResult.classList.remove('hidden');
}

function showError(msg) {
  error.classList.remove('hidden');
  errorMessage.textContent = msg;
  weatherResult.classList.add('hidden');
}

function clearError() {
  error.classList.add('hidden');
  errorMessage.textContent = '';
}
*/
