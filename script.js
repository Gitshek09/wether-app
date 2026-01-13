const apiKey = "692a5a7de7aa4e49adf175657252712"; 

document.getElementById("getWeatherBtn").addEventListener("click", getWeather);

function getWeather() {
    const city = document.getElementById("city").value.trim();
    const resultDiv = document.getElementById("result");

    if (!city) {
        resultDiv.innerText = "Please enter a city name ❌";
        return;
    }

    resultDiv.innerText = "Fetching weather... 🌦️";

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

    fetch(url)
        .then(res => {
            if (!res.ok) throw new Error("City not found");
            return res.json();
        })
        .then(data => {
            resultDiv.innerHTML = `
                🌍 <b>City:</b> ${data.location.name}, ${data.location.country}<br>
                🌡️ <b>Temperature:</b> ${data.current.temp_c} °C<br>
                ☁️ <b>Weather:</b> ${data.current.condition.text}<br>
                💨 <b>Wind:</b> ${data.current.wind_kph} kph
            `;
        })
        .catch(err => {
            resultDiv.innerText = err.message + " ❌";
        });
}
