document.getElementById('getBtn').addEventListener('click', getWeather);

async function getWeather() {
  const city = document.getElementById('cityInput').value.trim();
  const output = document.getElementById('output');

  if (city === "") {
    output.innerText = "⚠ Please enter a city name!";
    return;
  }

  output.innerText = "⏳ Fetching weather data...";

  try {
    // Properly formatted API URL with proxy
    const apiUrl = `https://api.weatherapi.com/v1/current.json?key=79cbd997398c4149a1595857251009&q=${city}&aqi=no`;
    const url = `https://api.allorigins.win/raw?url=${encodeURIComponent(apiUrl)}`;

    const res = await fetch(url);

    if (!res.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await res.json();

    output.innerText = `🌡 ${data.location.name}, ${data.location.country}
Temperature: ${data.current.temp_c}°C
Condition: ${data.current.condition.text}`;
  } catch (error) {
    console.error(error);
    output.innerText = "⚠ Unable to fetch weather data!";
  }
}
