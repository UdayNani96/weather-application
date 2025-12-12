function getdata() {
    let input = document.getElementById("cityInput");
    let city = input.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    show(city);
}

async function show(city) {
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '63a74b58f9mshdc93393b9c24c39p113badjsn1c6edee84109',
            'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);

        if (!response.ok) {
            alert("City not found!");
            return;
        }

        const data = await response.json();
        showdata(data);

    } catch (error) {
        console.error(error);
        alert("Network or API error");
    }
}

function showdata(data) {

    // Fahrenheit → Celsius
    let f = data.main.temp;
    let c = ((f - 32) * 5/9).toFixed(2);

    document.querySelector(".temp").innerText = `${c}°C`;
    document.querySelector(".city").innerText = data.name;
    document.querySelector(".date").innerText = new Date().toDateString();

    document.querySelector(".weather-extra").innerHTML = `
        <div class="metric">💧 Humidity: ${data.main.humidity}%</div>
        <div class="metric">🌬️ Wind: ${data.wind.speed} m/s</div>
        <div class="metric">🌡️ Pressure: ${data.main.pressure} hPa</div>
        <div class="metric">🔆 UV Index: --</div>
    `;

    let icon = data.weather[0].icon;
    document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${icon}@2x.png`;
}
