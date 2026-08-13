const apikey = "7a73e461f5a1c8ec8e01411121af5322";

async function getWeather(){
    const city = document.getElementById("cityinput").value;
    const result = document.getElementById("weatherResult");

    if(!city){
        result.innerHTML = "Please enter a city name.";
        return;
    }
    try{
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${ "7a73e461f5a1c8ec8e01411121af5322"}&units=metric`,);
        if(!response.ok){
            throw new Error("City not found");
        }
        const data = await response.json();
        result.innerHTML = `<h3>${data.name}</h3>
        <p>Temperature: ${data.main.temp}</p>
        <p>conditions: ${data.weather[0].description}</p>
        <p>Humidity: ${data.main.humidity}m/s</p>
        <p>Wind Speed: ${data.wind.speed}</p>`;
    }
    catch(error){
        result.innerHTML = "Error: " + error.message;
    }
}