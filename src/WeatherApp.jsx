import { useState} from 'react';
import './index.css';

function WeatherApp() {
    const [city, setCity] = useState('');
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState(null);

    const apiKey = "75590d186fcd75de34e09b40ee9d8bf0";

    const getWeather = async () => {
        if (!city) {
            setError('Please enter a city name.');
            return;
        }
        setError('');
        try {
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
            );
            const data = await response.json();
            if (data.cod === 200) {
                setWeather(data);
            } else {
                setError('city not found.');
                setWeather(null);
            }
        } catch (err) {
            setError('Failed to fetch weather data.');
        }
    };

    return (
        <div className="weather-container">
            <h1>🌤️ Weather App</h1>
            <div className="search-box">
                <input
                type="text"
                placeholder="Enter city name..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
                />
                <button onClick={getWeather}>Search</button>
            </div>

            {error && <p className="error">{error}</p>}

            {weather && (
                <div className="weather-info">
                    <h2>{weather.name}, {weather.sys.country}</h2>
                    <p>Temprature: {weather.main.temp}°C</p>
                    <p>Condition: {weather.weather[0].description}</p>
                    <p>Humidity: {weather.main.humidity}%</p>
                </div>
            )}
        </div>
    );
}

export default WeatherApp;