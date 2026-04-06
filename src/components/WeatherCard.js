
import React from "react";

function WeatherCard({ data }) {

  const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  const date = new Date().toLocaleString();

  return (
    <div className="weather-card">

      <h2>{data.name}</h2>

      <p className="date">{date}</p>

      <img src={icon} alt="weather icon" />

      <h3>{data.main.temp}°C</h3>

      <p>{data.weather[0].main}</p>

      <div className="details">
        <p>Humidity: {data.main.humidity}%</p>
        <p>Wind: {data.wind.speed} m/s</p>
      </div>

    </div>
  );
}

export default WeatherCard;
