/**
 * Weather App
 * TODO: Complete getWeatherData() to return json response Promise
 * TODO: Complete searchCity() to get user input and get data using getWeatherData()
 * TODO: Complete showWeatherData() to set the data in the the html file from response
 */

/* DIV ID's you'll need access to 👇
"city-name"
"weather-type"
"temp"
"min-temp"
"max-temp"
*/

/**
 * Retrieve city input and get the weather data
 * HINT: Use the promise returned from getWeatherData()
 */

/**
 * Show the weather data in HTML
 * HINT: make sure to console log the weatherData to see how the data looks like
 */

//HINT: Use template literals to create a url with input and an API key

const getWeatherData = async (city) => {
  const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-key": "34f4fcf1cfmshe1f10e6f2e1fd38p12192bjsn58f2d184c524",
      "x-rapidapi-host": "open-weather13.p.rapidapi.com",
    },
  };

  try {
    const response = await fetch(url, options);
    const result = await response.json();
    return result;
  } catch (error) {
    console.error(error);
  }
};

const searchCity = async () => {
  let city = document.getElementById("city-input").value;
  const data = await getWeatherData(city);
  showWeatherData(data);

};

const showWeatherData = (weatherData) => {
  document.getElementById("city-name").innerText = weatherData.name;
  document.getElementById("weather-type").innerText =
    weatherData.weather[0].main;
  document.getElementById("temp").innerText = weatherData.main.temp;
  document.getElementById("min-temp").innerText = weatherData.main["temp_min"];
  document.getElementById("max-temp").innerText = weatherData.main["temp_max"];
};
