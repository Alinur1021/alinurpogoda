const API_KEY = "57dfa97ecee03b12f676a167149eb547";

async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();

    if (!city) {
        alert("Введите город!");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=ru`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        console.log(data);

        if (data.cod !== 200) {
            document.getElementById("weatherBox").innerHTML =
                "Город не найден 😢";
            return;
        }

        document.getElementById("weatherBox").innerHTML = `
            <h2>${data.name}</h2>
            <p>🌡 Температура: ${data.main.temp}°C</p>
            <p>☁️ ${data.weather[0].description}</p>
            <p>💨 Ветер: ${data.wind.speed} м/с</p>
        `;
    } catch (error) {
        document.getElementById("weatherBox").innerHTML =
            "Ошибка загрузки 😔";
        console.error(error);
    }
}