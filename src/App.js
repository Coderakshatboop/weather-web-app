
import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import "./styles/App.css";

const API_KEY = "7ca1114e15bfda8c70528cc6f2f023c7";

function App() {

  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (city) => {

    try{
      setLoading(true);
      setError("");

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );

      const data = await res.json();

      if(data.cod !== 200){
        setError("City not found");
        setWeather(null);
      }else{
        setWeather(data);
      }

      setLoading(false);

    }catch(err){
      setError("Something went wrong");
      setLoading(false);
    }
  };

  const temp = weather?.main?.temp;

  let bgClass = "app";

  if(temp){
    if(temp > 30) bgClass += " hot";
    else if(temp < 15) bgClass += " cold";
  }

  return (
    <div className={bgClass}>
      <h1 className="title">🌤 Weather App</h1>

      <SearchBar onSearch={fetchWeather} />

      {loading && <p className="loading">Loading weather...</p>}

      {error && <p className="error">{error}</p>}

      {weather && <WeatherCard data={weather} />}

    </div>
  );
}

export default App;
