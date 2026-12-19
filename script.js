
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherCard = document.getElementById("weatherCard");
const message = document.getElementById("message");

const API_KEY = "YOUR_API_KEY";

async function getWeather() {
  const city = cityInput.value.trim();

  if (city === "") {
    message.textContent = "Please enter a city name!";
    weatherCard.hidden = true;
    return;
  }

  if (API_KEY === "YOUR_API_KEY") {
    message.textContent = "Please add your OpenWeatherMap API key!";
    weatherCard.hidden = true;
    return;
  }

  message.textContent = "Loading weather...";
  searchBtn.disabled = true;
  weatherCard.hidden = true;

  try {
    const url =
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to get weather data");
    }

    document.getElementById("cityName").textContent =
      `${data.name}, ${data.sys.country}`;

    document.getElementById("temperature").textContent =
      `${Math.round(data.main.temp)}°C`;

    document.getElementById("description").textContent =
      data.weather[0].description;

    document.getElementById("humidity").textContent =
      `${data.main.humidity}%`;

    document.getElementById("wind").textContent =
      `${data.wind.speed} m/s`;

    document.getElementById("weatherIcon").src =
      `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    document.getElementById("weatherIcon").alt =
      data.weather[0].description;

    message.textContent = "";
    weatherCard.hidden = false;

  } catch (error) {
    message.textContent =
      error.message === "city not found"
        ? "City not found. Please try another city."
        : error.message;

    weatherCard.hidden = true;

  } finally {
    searchBtn.disabled = false;
  }
}

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    getWeather();
  }
});
