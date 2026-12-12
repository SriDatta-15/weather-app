const apiKey = "6f0799c924037efe4001c1407e0cb061";
const weatherUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const forecastUrl = "https://api.openweathermap.org/data/2.5/forecast?units=metric&q=";

const cityInput = document.getElementById("city-input");
const getWeatherBtn = document.getElementById("get-weather");
const themeToggle = document.getElementById("theme-toggle");

const weatherInfo = document.getElementById("weather-info");
const forecastBox = document.getElementById("forecast");
const forecastTitle = document.getElementById("forecast-title");
const errorMessage = document.getElementById("error-message");

const cityName = document.getElementById("city-name");
const icon = document.getElementById("weather-icon");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");

/* THEME TOGGLE */
themeToggle.onclick = () => {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");
    themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
};

/* WEATHER */
getWeatherBtn.onclick = getWeather;

async function getWeather() {
    const city = cityInput.value.trim();
    if (!city) return showError("Enter a city name");

    try {
        const res = await fetch(`${weatherUrl}${city}&appid=${apiKey}`);
        if (!res.ok) throw new Error("City not found");

        const data = await res.json();
        showWeather(data);
        getForecast(city);
    } catch (err) {
        showError(err.message);
    }
}

function animateFadeIn(element) {
    if (!element) return;
    element.classList.remove("fade-in");
    void element.offsetWidth;
    element.classList.add("fade-in");
}

function showWeather(data) {
    errorMessage.classList.add("hidden");
    weatherInfo.classList.remove("hidden");
    animateFadeIn(weatherInfo);

    cityName.textContent = `${data.name}, ${data.sys.country}`;
    temperature.innerHTML = `🌡 ${data.main.temp}°C`;
    description.textContent = data.weather[0].description;
    humidity.innerHTML = `💧 ${data.main.humidity}%`;
    windSpeed.innerHTML = `🌬 ${data.wind.speed} m/s`;

    icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}

/* WEEKLY FORECAST */
async function getForecast(city) {
    const res = await fetch(`${forecastUrl}${city}&appid=${apiKey}`);
    const data = await res.json();

    forecastBox.innerHTML = "";
    forecastTitle.classList.remove("hidden");
    animateFadeIn(forecastTitle);

    const daily = data.list.filter(item => item.dt_txt.includes("12:00"));

    daily.slice(0, 7).forEach(day => {
        const div = document.createElement("div");
        const date = new Date(day.dt_txt).toDateString().slice(0, 10);

        div.innerHTML = `
            <p>${date}</p>
            <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">
            <p>${Math.round(day.main.temp)}°C</p>
        `;
        forecastBox.appendChild(div);
    });

    animateFadeIn(forecastBox);
}

function showError(msg) {
    weatherInfo.classList.add("hidden");
    forecastTitle.classList.add("hidden");
    forecastBox.innerHTML = "";
    errorMessage.textContent = msg;
    errorMessage.classList.remove("hidden");
    errorMessage.classList.add("shake");

    setTimeout(() => {
        errorMessage.classList.remove("shake");
    }, 400);
}
