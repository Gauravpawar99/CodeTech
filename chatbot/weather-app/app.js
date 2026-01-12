console.log("JS FILE LOADED");

const API_KEY = "8048d5a117b6657282aec44a5c5abe8c"; 

const form = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const current = document.getElementById("current");
const statusDiv = document.getElementById("status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const city = cityInput.value.trim();
  if (!city) return;

  statusDiv.textContent = "Loading weather data...";
  current.innerHTML = "";   // ✅ FIXED (was resultDiv)

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "City not found");
    }

    displayWeather(data);
    statusDiv.textContent = "";
  } catch (error) {
    statusDiv.textContent = error.message;
  }
});

function displayWeather(data) {
  const html = `
    <h2>${data.name}, ${data.sys.country}</h2>
    <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
    <p><strong>Feels Like:</strong> ${data.main.feels_like} °C</p>
    <p><strong>Weather:</strong> ${data.weather[0].description}</p>
    <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
    <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
  `;

  current.innerHTML = html;  // ✅ FIXED (was resultDiv)
}
