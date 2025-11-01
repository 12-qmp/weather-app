import React, { useState } from 'react';
import "./SearchBar.css";
import axios from "axios";
import { FaSearch } from "react-icons/fa";
import { LuSunMedium, LuMoonStar } from "react-icons/lu";

function SearchBar({ onSearch, theme, toggleTheme }) {
  const [suggestions, setSuggestions] = useState([]);
  const [city, setCity] = useState("");

  const fetchSuggestions = async (query) => {
    try {
      const url = `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=10&appid=d103b8f1524cf88a23dc437cec3e88c3`;
      const res = await axios.get(url);
      let list = res.data;

      if (!list || list.length === 0) {
        setSuggestions([]);
        return;
      }

      const lowerQuery = query.toLowerCase();

      // ✅ State-based matches
      const stateMatch = list.filter(
        item => item.state && item.state.toLowerCase().includes(lowerQuery)
      );

      if (stateMatch.length > 0) {
        setSuggestions(stateMatch.slice(0, 6));
        return;
      }

      // ✅ City-based matches
      const cityMatch = list.filter(
        item => item.name && item.name.toLowerCase().startsWith(lowerQuery)
      );

      setSuggestions(cityMatch.slice(0, 6));
    } catch (err) {
      console.log("Suggestion API error", err);
    }
  };

  // ✅ Function to handle when user selects a suggestion
  const handleSelectSuggestion = (item) => {
    const place = `${item.name}${item.state ? ", " + item.state : ""}`;
    onSearch(place);
    setCity("");         // ✅ clear input
    setSuggestions([]);  // ✅ hide dropdown
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (city.trim() === "") {
      alert("Please enter a city");
      return;
    }

    onSearch(city);
    setCity("");        // ✅ clear
    setSuggestions([]); // ✅ hide dropdown
  };

  return (
    <div className="NavBar">
      <h1 className="Title">FORECAST</h1>

      <form onSubmit={handleSubmit} autoComplete="off">

        <input
          className="searchInp"
          placeholder="Search city or state..."
          value={city}
          onChange={(e) => {
            const value = e.target.value;
            setCity(value);
            if (value.length > 1) fetchSuggestions(value);
            else setSuggestions([]);
          }}
        />

        <button className="searchbtn" type="submit">
          <FaSearch />
        </button>

        <button type="button" className="Togglebtn" onClick={toggleTheme}>
          {theme === "light" ? <LuMoonStar /> : <LuSunMedium />}
        </button>

        {suggestions.length > 0 && (
          <ul className="suggestions-box">
            {suggestions.map((item, index) => (
              <li key={index} onClick={() => handleSelectSuggestion(item)}>
                {item.name}
                {item.state ? `, ${item.state}` : ""}
                {`, ${item.country}`}
              </li>
            ))}
          </ul>
        )}

      </form>
    </div>
  );
}

export default SearchBar;
