import React from "react";
import "./Forecast.css";
import weatherImages from "../weatherImages";

function Forecast({ forecastData, theme }) {
  if (!forecastData || !forecastData.list) return null;

  // ✅ Only next 4 days (32 items, since 8 per day)
  const slicedData = forecastData.list.slice(0, 8 * 4);

  const formatTime = (dt) => {
    const date = new Date(dt * 1000);
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      hour12: true,
    });
  };

  const getDayName = (dt) => {
    const date = new Date(dt * 1000);
    return date.toLocaleDateString("en-US", { weekday: "short" });
  };

  return (
    <div className={`forecast-container ${theme}`}>
        
      <h3>Weather Forecast(3hrs)</h3>
      <div className="forecast-scroll">
        {slicedData.map((item, index) => {
          const weatherMain = item.weather[0].main;
          const iconImg = weatherImages[weatherMain] || weatherImages["Clear"];

          return (
            <div className="forecast-card" key={index}>
              <p className="forecast-day">{getDayName(item.dt)}</p>
              <p className="forecast-time">{formatTime(item.dt)}</p>
              <img src={iconImg} alt="icon" className="forecast-icon" />
              <p className="forecast-temp">{Math.round(item.main.temp)}°C</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Forecast;
