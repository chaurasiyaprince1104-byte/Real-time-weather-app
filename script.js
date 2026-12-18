const apiKey = "0e364cd89dffa0e58d2b54d97441f313";

const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchbtn = document.getElementById("search-btn");

const searchbox = document.getElementById("input");

const weatherIcon = document.querySelector(".wather-icon");

const weather = document.querySelector(".wather");

async function checkweather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if (response.status == 404) {
        document.querySelector(".Error").style.display = "block";
        weather.style.display = "none";
    }
    else {
        var data = await response.json();
        document.querySelector(".city").innerHTML = data.name;

        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + " °C";

        document.querySelector(".humidity").innerHTML = data.main.humidity + " %";

        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

        if (data.weather[0].main == "clouds") {
            weatherIcon.src = "clouds.png";
        }
        else if (data.weather[0].main == "clear") {
            weatherIcon.src = "clear.png";
        }
        else if (data.weather[0].main == "rain") {
            weatherIcon.src = "rain.png";
        }
        else if (data.weather[0].main == "snow") {
            weatherIcon.src = "snow.png";
        }
        else if (data.weather[0].main == "drizzle") {
            weatherIcon.src = "drizzle.png";
        }
        else if (data.weather[0].main == "mist") {
            weatherIcon.src = "mist.png";
        }
        weather.style.display = "block";

        document.querySelector(".error").style.display = "none";

    }
}

searchbtn.addEventListener("click", () => {

    checkweather(searchbox.value);
})


