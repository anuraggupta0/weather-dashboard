const form=document.querySelector("#search-form");
const cityInput=document.querySelector("#city-input");
const searchButton=document.querySelector("#search-button");
const statusMessage=document.querySelector("#status");
const weatherDescriptions={0:["Clear sky","☀️"],1:["Mainly clear","🌤️"],2:["Partly cloudy","⛅"],3:["Overcast","☁️"],45:["Fog","🌫️"],48:["Depositing rime fog","🌫️"],51:["Light drizzle","🌦️"],53:["Moderate drizzle","🌦️"],55:["Dense drizzle","🌧️"],56:["Light freezing drizzle","🌧️"],57:["Dense freezing drizzle","🌧️"],61:["Slight rain","🌦️"],63:["Moderate rain","🌧️"],65:["Heavy rain","🌧️"],66:["Light freezing rain","🌧️"],67:["Heavy freezing rain","🌧️"],71:["Slight snowfall","🌨️"],73:["Moderate snowfall","🌨️"],75:["Heavy snowfall","❄️"],77:["Snow grains","❄️"],80:["Slight rain showers","🌦️"],81:["Moderate rain showers","🌧️"],82:["Violent rain showers","⛈️"],85:["Slight snow showers","🌨️"],86:["Heavy snow showers","❄️"],95:["Thunderstorm","⛈️"],96:["Thunderstorm with hail","⛈️"],99:["Thunderstorm with heavy hail","⛈️"]};
function describeWeather(code){return weatherDescriptions[code]||["Weather conditions","🌡️"]}
function formatDay(dateString,index){if(index===0)return"Today";return new Intl.DateTimeFormat("en",{weekday:"short"}).format(new Date(`${dateString}T12:00:00`))}
function showStatus(message,isError=false){statusMessage.textContent=message;statusMessage.classList.toggle("error",isError)}
const RECENT_KEY="skycast-recent-cities";
function getRecentCities(){try{const value=JSON.parse(localStorage.getItem(RECENT_KEY)||"[]");return Array.isArray(value)?value.slice(0,5):[]}catch{return []}}
function renderRecentCities(){const cities=getRecentCities();const section=document.querySelector("#recent-section");const list=document.querySelector("#recent-list");list.replaceChildren();section.hidden=cities.length===0;cities.forEach(name=>{const button=document.createElement("button");button.type="button";button.className="recent-city";button.textContent=name;button.addEventListener("click",()=>{cityInput.value=name;loadWeather(name)});list.appendChild(button)})}
function saveRecentCity(name){const cities=getRecentCities().filter(city=>city.toLowerCase()!==name.toLowerCase());cities.unshift(name);try{localStorage.setItem(RECENT_KEY,JSON.stringify(cities.slice(0,5)))}catch{}renderRecentCities()}
function renderWeather(city,forecast){
 const current=forecast.current;const[condition,icon]=describeWeather(current.weather_code);
 document.querySelector("#city-name").textContent=city.name;
 document.querySelector("#location-meta").textContent=[city.admin1,city.country].filter(Boolean).join(", ")||city.country_code||"Selected location";
 document.querySelector("#current-icon").textContent=icon;
 document.querySelector("#current-temp").textContent=Math.round(current.temperature_2m);
 document.querySelector("#current-condition").textContent=condition;
 document.querySelector("#wind-speed").textContent=Number(current.wind_speed_10m).toFixed(1);
 document.querySelector("#weather-code").textContent=current.weather_code;
 document.querySelector("#local-time").textContent=current.time?.slice(11,16)||"--:--";
 const forecastList=document.querySelector("#forecast-list");forecastList.replaceChildren();
 forecast.daily.time.forEach((date,index)=>{const[dayCondition,dayIcon]=describeWeather(forecast.daily.weather_code[index]);const row=document.createElement("div");row.className="forecast-row";row.innerHTML=`<span class="forecast-day" title="${dayCondition}">${formatDay(date,index)}</span><span class="forecast-weather" aria-label="${dayCondition}">${dayIcon}</span><span class="forecast-temps">${Math.round(forecast.daily.temperature_2m_max[index])}° <span>${Math.round(forecast.daily.temperature_2m_min[index])}°</span></span>`;forecastList.appendChild(row)});
 document.querySelector("#today-label").textContent=new Intl.DateTimeFormat("en",{month:"short",day:"numeric"}).format(new Date(`${forecast.current.time.slice(0,10)}T12:00:00`)).toUpperCase();
}
async function loadWeather(cityName){
 const trimmedCity=cityName.trim();if(!trimmedCity){showStatus("Please enter a city name.",true);cityInput.focus();return}
 searchButton.disabled=true;showStatus("Loading weather...");
 try{
  const geoUrl=`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmedCity)}&count=1&language=en&format=json`;
  const geoResponse=await fetch(geoUrl);if(!geoResponse.ok)throw new Error("SERVER");const geoData=await geoResponse.json();
  if(!geoData.results||geoData.results.length===0){showStatus("City not found. Check the spelling and try again.",true);return}
  const city=geoData.results[0];const params=new URLSearchParams({latitude:city.latitude,longitude:city.longitude,current:"temperature_2m,wind_speed_10m,weather_code",daily:"weather_code,temperature_2m_max,temperature_2m_min",timezone:"auto",forecast_days:"5"});
  const weatherResponse=await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);if(!weatherResponse.ok)throw new Error("SERVER");const forecast=await weatherResponse.json();if(!forecast.current||!forecast.daily)throw new Error("DATA");
  renderWeather(city,forecast);saveRecentCity(city.name);showStatus(`Showing live weather for ${city.name}.`);
 }catch(error){if(error instanceof TypeError)showStatus("Check your connection and try again.",true);else if(error.message==="SERVER")showStatus("Weather service is unavailable right now. Please try again.",true);else showStatus("We couldn't read the weather data. Please try again.",true)}
 finally{searchButton.disabled=false}
}
form.addEventListener("submit",event=>{event.preventDefault();loadWeather(cityInput.value)});
loadWeather("Lucknow");

// Light/dark theme preference
const themeToggle=document.querySelector("#theme-toggle");
const savedTheme=localStorage.getItem("skycast-theme");
function applyTheme(theme){
 const isDark=theme==="dark";document.body.classList.toggle("dark-theme",isDark);
 themeToggle.setAttribute("aria-pressed",String(isDark));
 themeToggle.setAttribute("aria-label",isDark?"Switch to light theme":"Switch to dark theme");
 themeToggle.querySelector(".theme-icon").textContent=isDark?"☀":"☾";
 themeToggle.querySelector(".theme-label").textContent=isDark?"Light mode":"Dark mode";
}
applyTheme(savedTheme==="dark"?"dark":"light");
renderRecentCities();
themeToggle.addEventListener("click",()=>{
 const nextTheme=document.body.classList.contains("dark-theme")?"light":"dark";
 applyTheme(nextTheme);localStorage.setItem("skycast-theme",nextTheme);
});
