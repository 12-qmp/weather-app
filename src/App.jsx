import React from 'react'
import './App.css'
import axios from 'axios';
import { useState, useEffect } from 'react';
import WeatherInfo from './assets/WeatherInfo/WeatherInfo'
import SearchBar from './assets/SearchBar/SearchBar'
import SunPath from "./assets/SunPath";
import Forecast from './assets/Forecast/Forecast';

function App() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.body.className = newTheme === "dark" ? "dark-theme" : "";
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.body.className = savedTheme === "dark" ? "dark-theme" : "";
  }, []);

  const spinner = document.getElementById("spinner");
  if (spinner) {
    setTimeout(() => {
      spinner.style.display = "none";
      setLoading(false);
    }, 2000);
  }

  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [suggestions, setSuggestions] = useState([]);

  // ✅ Geo API Auto-suggest
  async function fetchSuggestions(query) {
    if (!query) return setSuggestions([]);

    try {
      const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=d103b8f1524cf88a23dc437cec3e88c3`;
      const res = await axios.get(geoUrl);
      setSuggestions(res.data);
    } catch (error) {
      console.error("City suggestion error:", error);
    }
  }

  async function handleSearch(city) {
    try {
      setSuggestions([]); // ✅ Hide suggestions after search

      const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=d103b8f1524cf88a23dc437cec3e88c3&units=metric`;
      const weatherResponse = await axios.get(weatherUrl);
      const data = weatherResponse.data;

      const lat = data.coord.lat;
      const lon = data.coord.lon;

      const airUrl = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=d103b8f1524cf88a23dc437cec3e88c3`;
      const airResponse = await axios.get(airUrl);

      const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=d103b8f1524cf88a23dc437cec3e88c3&units=metric`;
      const forecastResponse = await axios.get(forecastUrl);

      setWeatherData({ ...data, air: airResponse.data.list[0] });
      setForecastData(forecastResponse.data);
    } catch (error) {
      console.log("Error fetching weather data: ", error);
      alert("City not found or API error");
    }
  }

  return (
    !loading && (
      <div className="app-bg">
        <SearchBar
          onSearch={handleSearch}
          theme={theme}
          toggleTheme={toggleTheme}
          suggestions={suggestions}
          onInputChange={fetchSuggestions}
        />

        {weatherData && (
          <>
            <WeatherInfo data={weatherData} forecastData={forecastData} theme={theme} />
            <SunPath weatherData={weatherData} theme={theme}/>
            <Forecast forecastData={forecastData} theme={theme} />
          </>
        )}
      </div>
    )
  );
}

export default App;
