import React, { useState, useEffect } from "react";

const Clock = () => {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true,});
      setCurrentTime(timeString);
    };

    updateClock();
    const timer = setInterval(updateClock, 60000); // har 1 min baad update

    return () => clearInterval(timer);
  }, []);

  return (
    <p className="real-time">{currentTime}</p>
  );
};

export default Clock;
