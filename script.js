const apikey = "858e249b0e920dd92ee1ca069c87eafc";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");

const WeatherIcon = document.getElementById("weatherIcon");


async function checkWeather(city) {
    const response = await fetch(apiurl + city + `&appid=${apikey}`);
    var data = await response.json();

    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.getElementById("weather").style.display = "none";
    } else {
        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind-speed").innerHTML = data.wind.speed + " km/h";

        if (data.weather[0].main == "Clouds") {
            WeatherIcon.src = "/assets/clouds.png";
        }
        else if (data.weather[0].main == "Clear") {
            WeatherIcon.src = "/assets/clear.png";
        }
        else if (data.weather[0].main == "Rain") {
            WeatherIcon.src = "/assets/rain.png";
        }
        else if (data.weather[0].main == "Drizzle") {
            WeatherIcon.src = "/assets/drizzle.png";
        }
        else if (data.weather[0].main == "Mist") {
            WeatherIcon.src = "/assets/mist.png";
        }

        document.getElementById("weather").style.display = "block";
        document.getElementById("error").style.display = "none";
    }

}
searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
})




