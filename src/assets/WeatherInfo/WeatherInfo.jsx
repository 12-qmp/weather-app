import React from "react";
import "./WeatherInfo.css";
import Clock from "../clock";
import { IoMdHome } from "react-icons/io";
import InfoPopup from "../InfoPopup";
import weatherImages from '../weatherImages';
import Forecast from "../Forecast/Forecast";


function WeatherInfo({ data}) {

  if (!data || !data.main || !data.weather) return null;

  const name = data.name;
  const sys = data.sys;
  const main = data.main;
  const weather = data.weather;
  const wind = data.wind;
  const visibility = data.visibility; // in meters
  const airQuality = data.air?.main?.aqi; // from air pollution API


  // Convert visibility from meters to km
  const visibilityKm = (visibility / 1000).toFixed(1);

  // Convert wind from meters to km
  const windkm = wind.speed != null? wind.speed * 3.6 : 0;

  // Dew point (approx formula)
  const dewPoint = (main.temp - ((100 - main.humidity) / 5)).toFixed(1);

  // Get weather icon (from OpenWeather)
  const weatherMain = weather[0].main; // e.g., "Clear", "Clouds"
  const iconUrl = weatherImages[weatherMain] || weatherImages["Clear"];  

  // AQI levels meaning
  const aqiText = {
    1: "Good 😊",
    2: "Fair 🙂",
    3: "Moderate 😐",
    4: "Poor 😷",
    5: "Very Poor 😵",
  }[airQuality] || "N/A";


  return (
    <>
    <div className="country-box">
      <div>
        <h1><IoMdHome className="home-icon"></IoMdHome></h1>
        <h2>
          {name}, {new Intl.DisplayNames(['en'], { type: 'region' }).of(sys.country)}
        </h2>
      </div>
    </div>

    <div className="weather-container">

      <div className="Timezone">
        <h3>current weather</h3>
        <p><Clock></Clock></p>
      </div>
      
      <div className="middle-info">
        <div className="I-box">
          <img src={iconUrl} alt="Weather Icon" className="weather-icon"/>
        </div>

        <div className="T-box"> 
          <p className="temp">{Math.round(main.temp)}<sup style={{ fontSize: '35px'}}>°C</sup></p>
        </div>

        <div className="TFL-box">
          <p className="description">{weather[0].description}</p>
          <p style={{ fontSize: '15px'}}><b>Feels like</b> {Math.round(main.feels_like)}°</p>
        </div>
      </div>

      <div className="details">
          <p>
            <b>Humidity</b> 
            <InfoPopup definition="Humidity shows the amount of water vapor present in the air." />
            <p>{main.humidity} %{" "}</p>
          </p>
          <p>
            <b>Pressure</b> 
            <InfoPopup definition="Pressure indicates the weight of the air above you — measured in hPa." />
            <p>{main.pressure} hPa{" "}</p>
          </p>
          <p>
            <b>Visibility</b> 
            <InfoPopup definition="Visibility tells how far you can clearly see — affected by fog or rain." />
            <p>{visibilityKm} km{" "}</p>
          </p>
          <p>
            <b>Dew Point</b> 
            <InfoPopup definition="Dew Point is the temperature at which air becomes fully saturated with moisture."/>
            <p>{dewPoint}°C{" "}</p>
          </p>
          <p>
            <b>Wind</b> 
            <InfoPopup definition="Wind speed measures how fast air is moving near the surface." />
            <p>{windkm.toFixed(1)} km/h{" "}</p>
          </p>
          <p>
            <b>Air Quality</b> 
            <InfoPopup definition="Air Quality Index (AQI) indicates how clean or polluted the air is." />
            <p>{aqiText}{" "}</p>
          </p>
      </div>

    </div>
    </>

  );
}

export default WeatherInfo;
