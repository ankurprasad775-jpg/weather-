const form = document.querySelector("form");
const input = document.querySelector("#Uinput");
const cityName = document.querySelector("#cityName");
const temprature = document.querySelector("#temprature");
const weatherCondition = document.querySelector("#weatherCondition");
const humidity = document.querySelector("#humidity");
const wind = document.querySelector("#wind");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (input.value.trim() === "") {
    return;
  }

  const url = `Api_key_here`;
  const response = await fetch(url);
  const data = await response.json();
  console.log(data);
  cityName.textContent = data.location.name;
  temprature.textContent = `${data.current.temp_c}°C`;
  weatherCondition.textContent = data.current.condition.text;
  humidity.textContent = `Humidity: ${data.current.humidity}%`;
  wind.textContent = `Wind: ${data.current.wind_kph} km/h`;
  input.value = "";
});
