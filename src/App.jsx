import { useState } from 'react';
import './app.css';

const API_KEY = '6b1ca434eb1a74af6abf075a47877cdc'; 

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError('Please enter a city name');
      setWeather(null);
      return;
    }

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();

      if (data.cod !== 200) {
        setError(data.message || 'City not found');
        setWeather(null);
      } else {
        setWeather({
          temp: data.main.temp,
          humidity: data.main.humidity,
          condition: data.weather[0].main,
        });
        setError('');
      }
    } catch (err) {
      setError('Failed to fetch weather data');
      setWeather(null);
    }
  };

  return (
    <div className="weather-container">
      <h2>🌦️ React Weather App</h2>
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={fetchWeather}>Get Weather</button>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {weather && (
        <div className="weather-details">
          <p>🌡️ Temperature: {weather.temp}°C</p>
          <p>💧 Humidity: {weather.humidity}%</p>
          <p>🌤️ Condition: {weather.condition}</p>
        </div>
      )}
    </div>
  );
}

export default App;