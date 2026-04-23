const apiKey = "868427768d39a1892247b77c892a7fa0";

async function getWeather() {
  const cityInput = document.getElementById("city");
  const city = cityInput.value.trim();

  if (city === "") {
    alert("City name likho");
    return;
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await response.json();

    if (data.cod !== 200) {
      alert("City not found");
      return;
    }

    document.getElementById("temp").innerText =
      Math.round(data.main.temp) + "°C";

    document.getElementById("cityName").innerText =
      data.name + ", " + data.sys.country;

    document.getElementById("condition").innerText =
      data.weather[0].main;

    document.getElementById("humidity").innerText =
      "Humidity: " + data.main.humidity + "%";

    document.getElementById("wind").innerText =
      "Wind: " + data.wind.speed + " m/s";

  } catch (error) {
    alert("API ya internet problem");
    console.error(error);
  }
}
