import React, { useEffect, useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";

const weatherData = {
  NewYork: {
    summary: "Sunny, 25°C",
    details: "Clear skies throughout the day with mild temperatures.",
  },
  London: {
    summary: "Cloudy, 18°C",
    details: "Overcast with occasional light rain in the afternoon.",
  },
  Tokyo: {
    summary: "Rainy, 22°C",
    details: "Continuous rain expected throughout the day.",
  },
};

function CityForecast() {
  const { cityName } = useParams();
  const [weather, setWeather] = useState(null);
  const detailsRef = useRef(null);

  useEffect(() => {
    // Simulate fetching data with timeout
    const fetchWeather = () => {
      if (weatherData[cityName]) {
        setWeather(weatherData[cityName]);
      } else {
        setWeather(null); // Invalid city
      }
    };

    fetchWeather();
  }, [cityName]);

  const scrollToDetails = () => {
    if (detailsRef.current) {
      detailsRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (weather === null) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>City "{cityName}" not found.</h2>
        <Link to="/">Back to City List</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Weather Forecast for {cityName}</h1>
      <p><strong>Summary:</strong> {weather.summary}</p>
      <button onClick={scrollToDetails} style={{ marginBottom: "20px" }}>
        View Details
      </button>

      <div
        ref={detailsRef}
        style={{
          border: "1px solid #ccc",
          padding: "10px",
          backgroundColor: "#f9f9f9",
          maxWidth: "400px",
        }}
      >
        <h3>Details</h3>
        <p>{weather.details}</p>
      </div>

      <Link to="/" style={{ display: "block", marginTop: "20px" }}>
        Back to City List
      </Link>
    </div>
  );
}

export default CityForecast;
