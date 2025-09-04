// La tua API key di OpenWeatherMap
const API_KEY = "138a1b26082cce4c7754674dea3b5061";

// Bottone e input
const searchBtn = document.getElementById("bottone_ricerca");
const cityInput = document.getElementById("ricerca");
const resultDiv = document.getElementById("risultato");

// Evento click sul bottone
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim(); //valore di city senza spazi
  if (city !== "") {
    getWeather(city); //funzione creata sotto
  } else {
    resultDiv.innerHTML = "<p>Inserisci una città valida</p>";
  }
});

// Funzione per prendere i dati dall'API
async function getWeather(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=it`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Città non trovata");
    }

    const data = await response.json();
    console.log(data);

    // Prendo i dati che mi interessano
    const name = data.name;
    const temp = data.main.temp;
    const desc = data.weather[0].description;
    const icon = data.weather[0].icon;

    // Mostro il risultato
    resultDiv.style.display = "block"; //rende visibile il risultato dell'api
    resultDiv.innerHTML = `
      <h2>${name}</h2>
      <p>Temperatura: ${temp}°C</p>
      <p>${desc}</p>
      <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Icona meteo">
    `;
  } catch (error) {
    resultDiv.innerHTML = `<p>Errore: ${error.message}</p>`;
  }
}
