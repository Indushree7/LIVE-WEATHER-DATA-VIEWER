const apiKey = "a64445ec8b8bbe7f276774540af6d3c1"; 
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";


const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
const weatherDisplay = document.querySelector(".weather");
const errorDisplay = document.querySelector(".error");

async function checkWeather(city) {
  
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

   
    if (response.status == 404 || response.status == 400) { 
        errorDisplay.style.display = "block"; 
        weatherDisplay.style.display = "none"; 
        console.error(`Error: ${response.status} - City not found or invalid input.`);
        return; 
    }

    
    const data = await response.json();

    
    console.log(data);

    
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°c";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = Math.round(data.wind.speed * 3.6) + " km/h"; 

   
    const weatherCondition = data.weather[0].main; 

    switch (weatherCondition) {
        case "Clouds":
            weatherIcon.src = "images/clouds.png";
            break;
        case "Clear":
            weatherIcon.src = "images/clear.png";
            break;
        case "Rain":
            weatherIcon.src = "images/rain.png";
            break;
        case "Drizzle":
            weatherIcon.src = "images/drizzle.png";
            break;
        case "Mist":
        case "Haze":
        case "Fog":
            weatherIcon.src = "images/mist.png"; 
            break;
        case "Snow":
            weatherIcon.src = "images/snow.png";
            break;
        case "Thunderstorm": 
            weatherIcon.src = "images/thunderstorm.png";
            break;
        default:
            weatherIcon.src = "images/default.png";
            break;
    }

    
    weatherDisplay.style.display = "block";
    errorDisplay.style.display = "none";
}


searchBtn.addEventListener("click", () => {
   
    const cityInput = searchBox.value.trim();
    if (cityInput) {
        checkWeather(cityInput);
    } else {
        
        errorDisplay.style.display = "block";
        weatherDisplay.style.display = "none";
        console.warn("Please enter a city name.");
    }
});


searchBox.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        const cityInput = searchBox.value.trim();
        if (cityInput) {
            checkWeather(cityInput);
        } else {
            errorDisplay.style.display = "block";
            weatherDisplay.style.display = "none";
            console.warn("Please enter a city name.");
        }
    }
});

