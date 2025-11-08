let result = document.getElementById("result");
let searchBtn = document.getElementById("search-btn");
let cityRef = document.getElementById("city");

// Fetch and display weather data
let getWeather = (cityValue) => {
  // If cityValue is not provided, take from input box
  cityValue = cityValue || cityRef.value.trim();

  if (cityValue.length === 0) {
    result.innerHTML = `<h3 class="msg">Please enter a city name</h3>`;
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${key}&units=metric`;

  cityRef.value = "";

  fetch(url)
    .then((resp) => resp.json())
    .then((data) => {
      if (data.cod != 200) {
        result.innerHTML = `<h3 class="msg">${data.message}</h3>`;
        return;
      }

      // Pretty-print all received JSON data
      let allDetails = `
        <div class="top-section">
          <div class="left">
            <h2>${data.name}, ${data.sys.country}</h2>
            <p class="weather-main">${data.weather[0].main}</p>
            <p class="desc">${data.weather[0].description}</p>
          </div>
          <div class="right">
            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="icon">
            <h1>${Math.round(data.main.temp)}°C</h1>
          </div>
        </div>

        <div class="info-grid">
          <div><i class="fa fa-solid fa-car"></i> Feels Like: ${data.main.feels_like}°C</div>
          <div><i class="fa fa-arrow-down"></i> Min Temp: ${data.main.temp_min}°C</div>
          <div><i class="fa fa-arrow-up"></i> Max Temp: ${data.main.temp_max}°C</div>
          <div><i class="fa fa-tint"></i> Humidity: ${data.main.humidity}%</div>
          <div><i class="fa fa-tachometer"></i> Pressure: ${data.main.pressure} hPa</div>
          <div><i class="fas fa-wind"></i> Wind Speed: ${data.wind.speed} m/s</div>
          <div><i class="fa fa-compass"></i> Wind Direction: ${data.wind.deg}°</div>
          <div><i class="fa fa-eye"></i> Visibility: ${data.visibility / 1000} km</div>
          <div><i class="fa fa-sun"></i> Sunrise: ${new Date(data.sys.sunrise * 1000).toLocaleTimeString()}</div>
          <div><i class="fa fa-moon"></i> Sunset: ${new Date(data.sys.sunset * 1000).toLocaleTimeString()}</div>
          <div><i class="fa fa-map-marker-alt"></i> Lat: ${data.coord.lat}, Lon: ${data.coord.lon}</div>
          <div><i class="fa fa-cloud"></i> Cloudiness: ${data.clouds.all}%</div>
        </div>
      `;

      result.innerHTML = allDetails;
    })
    .catch((error) => {
      console.error(error);
      result.innerHTML = `<h3 class="msg">Error fetching data</h3>`;
    });
};

// Event Listeners
searchBtn.addEventListener("click", () => getWeather());
cityRef.addEventListener("keypress", (e) => {
  if (e.key === "Enter") getWeather();
});

// 🌤️ Load default city Delhi on page load
window.addEventListener("load", () => {
  getWeather("Delhi");
});
