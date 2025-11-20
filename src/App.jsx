import { useState } from "react";
import "./App.css";

const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY;
console.log("API_KEY i frontend:", API_KEY);

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | loading | error | success
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!city.trim()) return;

    setStatus("loading");
    setError(null);
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&appid=${API_KEY}&units=metric&lang=sv`
      );

      if (!response.ok) {
        throw new Error("Hittade ingen stad med det namnet.");
      }

      const data = await response.json();

      const weatherData = {
        city: data.name,
        country: data.sys.country,
        temp: Math.round(data.main.temp),
        feelsLike: Math.round(data.main.feels_like),
        description: data.weather[0].description,
        icon: data.weather[0].icon,
        wind: Math.round(data.wind.speed),
        humidity: data.main.humidity,
      };

      setWeather(weatherData);
      setStatus("success");
    } catch (err) {
      setError(err.message || "Något gick fel.");
      setStatus("error");
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Väderkoll</h1>
        <p>Skriv in en stad och få aktuellt väder.</p>
      </header>

      <main className="app-main">
        <form className="search-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Till exempel: Stockholm"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button type="submit">Sök</button>
        </form>

        {status === "loading" && <p className="info-text">Hämtar väder...</p>}

        {status === "error" && <p className="error-text">{error}</p>}

        {status === "success" && weather && (
          <section className="weather-card">
            <h2>
              {weather.city}, {weather.country}
            </h2>
            <div className="weather-main">
              <div className="weather-temp">
                <span className="temp">{weather.temp}°C</span>
                <span className="feels-like">
                  Känns som {weather.feelsLike}°C
                </span>
                <span className="description">
                  {weather.description.charAt(0).toUpperCase() +
                    weather.description.slice(1)}
                </span>
              </div>
              <div className="weather-icon">
                <img
                  src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
                  alt={weather.description}
                />
              </div>
            </div>

            <div className="weather-extra">
              <div>
                <span className="label">Vind</span>
                <span>{weather.wind} m/s</span>
              </div>
              <div>
                <span className="label">Luftfuktighet</span>
                <span>{weather.humidity}%</span>
              </div>
            </div>
          </section>
        )}

        {status === "idle" && (
          <p className="info-text">
            Börja med att skriva in en stad ovanför 👆
          </p>
        )}
      </main>

      <footer className="app-footer">
        <p>
          Byggd med React och Javascript· Data från{" "}
          <a
            href="https://openweathermap.org/"
            target="_blank"
            rel="noreferrer"
          >
            OpenWeatherMap
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
