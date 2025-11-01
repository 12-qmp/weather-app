import React from "react";
import "./ThemeToggle.css";

export default function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button className="theme-toggle-btn" onClick={toggleTheme}>
      {theme === "light" ? "🌙" : "☀️"}
    </button>
  );
}
