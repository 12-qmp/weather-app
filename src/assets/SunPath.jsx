import React from "react";
import "./SunPath.css";

const SunPath = ({ weatherData, theme }) => {
  if (!weatherData || !weatherData.sys) return null;

  const sunrise = weatherData.sys.sunrise * 1000;
  const sunset = weatherData.sys.sunset * 1000;
  const now = Date.now();

  const totalDay = sunset - sunrise;
  const elapsed = Math.max(0, Math.min(now - sunrise, totalDay));
  const progress = elapsed / totalDay;

  const weekday = new Date().toLocaleDateString("en-US", { weekday: "long" });

  const radiusX = 360;
  const radiusY = 65;
  const angle = progress * Math.PI;

  const startX = 40;
  const endX = 760;
  const midX = (startX + endX) / 2;
  const sunX = midX + radiusX * Math.cos(angle - Math.PI);
  const sunY = 135 - radiusY * Math.sin(angle);

  const formatTime = (time) =>
    new Date(time).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

  return (
    <div className={`sunpath-container ${theme}-mode`}>
      <p className="weekday-label">{weekday}</p>

      <svg viewBox="0 0 800 150" preserveAspectRatio="xMidYMid meet">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          d={`M${startX} 135 Q${midX} 35 ${endX} 135`}
          className="sun-curve"
          fill="transparent"
        />

        <circle
          cx={sunX}
          cy={sunY}
          r="10"
          className="sun-circle"
          filter="url(#glow)"
        />
      </svg>

      <div className="sun-times-xs">
        <div>
          <h2>{formatTime(sunrise)}</h2>
          <h3>Sunrise</h3>
        </div>
        <div>
          <h2>{formatTime(sunset)}</h2>
          <h3>Sunset</h3>
        </div>
      </div>
    </div>
  );
};

export default SunPath;
