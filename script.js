const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherInfoDiv = document.getElementById("weather-info");
const cityNameEl = document.getElementById("cityName");
const temperatureEl = document.getElementById("temperature");
const descriptionEl = document.getElementById("description");
const errorMessageEl = document.getElementById("error-message");

const apiKey = "U51E8V6CExEhpIvkl9LQkmzguhtmLarM";

function getWeatherDescription(code) {
  const codes = {
    0: "Unknown",
    1000: "Clear, Sunny",
    1100: "Mostly Clear",
    1101: "Partly Cloudy",
    1102: "Mostly Cloudy",
    1001: "Cloudy",
    2000: "Fog",
    2100: "Light Fog",
    4000: "Drizzle",
    4001: "Rain",
    4200: "Light Rain",
    4201: "Heavy Rain",
    5000: "Snow",
    5001: "Flurries",
    5100: "Light Snow",
    5101: "Heavy Snow",
    6000: "Freezing Drizzle",
    6001: "Freezing Rain",
    6200: "Light Freezing Rain",
    6201: "Heavy Freezing Rain",
    7000: "Ice Pellets",
    7101: "Heavy Ice Pellets",
    7102: "Light Ice Pellets",
    8000: "Thunderstorm",
  };
  return codes[code] || "Unknown weather";
}

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeather(city);
  } else {
    showError("Please enter a city name.");
  }
});

function getWeather(city) {
  const apiUrl = `https://api.tomorrow.io/v4/weather/realtime?location=${encodeURIComponent(
    city
  )}&fields=temperature,weatherCode&apikey=${apiKey}`;

  fetch(apiUrl)
    .then((response) => {
      if (!response.ok) {
        throw new Error("City not found or API error");
      }
      return response.json();
    })
    .then((data) => {
      displayWeather(data);
    })
    .catch((error) => {
      showError(error.message);
    });
}

function displayWeather(data) {
  if (data && data.data && data.location) {
    errorMessageEl.classList.add("hide");
    weatherInfoDiv.classList.remove("hide");

    const location = data.location.name;
    const temperature = data.data.values.temperature;
    const weatherCode = data.data.values.weatherCode;
    const description = getWeatherDescription(weatherCode);

    cityNameEl.textContent = location.split(",")[0];
    temperatureEl.textContent = `Temperature: ${temperature}°C`;
    descriptionEl.textContent = `Description: ${description}`;
  } else {
    showError("Could not retrieve weather data for that location.");
  }
}

function showError(message) {
  weatherInfoDiv.classList.add("hide");
  errorMessageEl.classList.remove("hide");
  errorMessageEl.textContent = message;
}
