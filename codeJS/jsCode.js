let requstApi = new XMLHttpRequest();
let resultApi;
let result = document.getElementById("result");
let inputSearch = document.getElementById("inputSearch");
let currentState;
let typingTimer;
const typingDelay = 500;

const apiKey = "ffb0a6db56394f97a2690538251209";
inputSearch.addEventListener("input", function () {
  clearTimeout(typingTimer);
  typingTimer = setTimeout(() => {
    getWeather(inputSearch.value.trim());
  }, typingDelay);
  
  currentState = inputSearch.value;
  console.log(currentState);
  requstApi.open(
    "get",
    `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${currentState}`
  );
  requstApi.send();
});

requstApi.addEventListener("readystatechange", function () {
  if (requstApi.readyState == 4) {
    resultApi = JSON.parse(requstApi.response);
    console.log(resultApi.location.country);

    result.innerHTML = `           
            <div
              class="result col-sm-12 col-md-8 col-lg-5 text-white text-center m-auto p-5"
            >
              <h2>${resultApi.location.region} , ${resultApi.location.country} </h2>
              <p>Time : ${resultApi.location.localtime}</p>
              <img src="${resultApi.current.condition.icon}" alt="iqon">
              <p>${resultApi.current.condition.text}</p>
              <p>${resultApi.current.temp_c} °C</p>
              <p>Humidity: ${resultApi.current.humidity} %</p>
              <p>Wind: ${resultApi.current.wind_mph} kph</p>
            </div>`;
  }
});
