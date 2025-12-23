const apiKey = "YOUR_API_KEY"; // put your API key here

function getWeather() {
  const city = document.getElementById("cityInput").value;
  const error = document.getElementById("error");

  if (city === "") {
    error.innerText = "Please enter city name";
    return;
  }

  error.innerText = "";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then(data => {
      document.getElementById("city").innerText = data.name;
      document.getElementById("temp").innerText =
        "Temperature: " + data.main.temp + "°C";
      document.getElementById("condition").innerText =
        "Condition: " + data.weather[0].description;
      document.getElementById("humidity").innerText =
        "Humidity: " + data.main.humidity + "%";

      const iconCode = data.weather[0].icon;
      document.getElementById("icon").src =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    })
    .catch(err => {
      error.innerText = err.message;
    });
}
