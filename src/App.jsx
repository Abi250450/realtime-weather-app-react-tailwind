import React, { useState } from 'react'
import WeatherForm from './components/WeatherForm.jsx'
import CurrentWeather from './components/CurrentWeather.jsx'
import Forecast from './components/Forecast.jsx'
import LoadingSpinner from './components/LoadingSpinner.jsx'

const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast'

const weatherCodeMap = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  56: 'Freezing drizzle',
  57: 'Dense freezing drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  66: 'Light freezing rain',
  67: 'Heavy freezing rain',
  71: 'Slight snow fall',
  73: 'Moderate snow fall',
  75: 'Heavy snow fall',
  77: 'Snow grains',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Violent rain showers',
  85: 'Slight snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with slight hail',
  99: 'Thunderstorm with heavy hail',
}

function mapWeatherCode(code) {
  return weatherCodeMap[code] || 'Unknown conditions'
}

async function fetchWeatherForCity(city) {
  const geoRes = await fetch(
    `${GEO_URL}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`,
  )
  if (!geoRes.ok) {
    throw new Error('Failed to look up location')
  }
  const geoData = await geoRes.json()
  if (!geoData.results || geoData.results.length === 0) {
    throw new Error('City not found. Try another name.')
  }

  const place = geoData.results[0]

  const weatherRes = await fetch(
    `${WEATHER_URL}?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`,
  )

  if (!weatherRes.ok) {
    throw new Error('Failed to fetch weather data')
  }

  const weatherData = await weatherRes.json()

  const current = weatherData.current
    ? {
        temperature: weatherData.current.temperature_2m,
        feelsLike: weatherData.current.apparent_temperature,
        humidity: weatherData.current.relative_humidity_2m,
        windSpeed: weatherData.current.wind_speed_10m,
        code: weatherData.current.weather_code,
        summary: mapWeatherCode(weatherData.current.weather_code),
        time: weatherData.current.time,
      }
    : null

  const forecast = weatherData.daily
    ? weatherData.daily.time.map((time, index) => ({
        date: time,
        max: weatherData.daily.temperature_2m_max[index],
        min: weatherData.daily.temperature_2m_min[index],
        code: weatherData.daily.weather_code[index],
        summary: mapWeatherCode(weatherData.daily.weather_code[index]),
      }))
    : []

  return {
    location: {
      name: place.name,
      country: place.country,
      admin1: place.admin1,
      timezone: weatherData.timezone,
    },
    current,
    forecast,
  }
}

export default function App() {
  const [city, setCity] = useState('Hyderabad')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = async (value) => {
    setCity(value)
    setError('')
    setLoading(true)
    try {
      const data = await fetchWeatherForCity(value)
      setWeather(data)
    } catch (err) {
      console.error(err)
      setError(err.message || 'Something went wrong')
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }

  React.useEffect(() => {
    // initial load
    handleSearch(city)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-sky-900 text-slate-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-3xl">
        <div className="mb-6 text-center">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
            Real-Time Weather App
          </h1>
          <p className="text-slate-300 text-sm md:text-base">
            Search any city worldwide to see current conditions and a multi-day forecast.
          </p>
        </div>

        <div className="bg-slate-900/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-800 p-4 md:p-6 space-y-6">
          <WeatherForm city={city} onSearch={handleSearch} />

          {loading && (
            <div className="flex justify-center py-6">
              <LoadingSpinner />
            </div>
          )}

          {error && !loading && (
            <div className="bg-red-500/10 border border-red-500/40 text-red-200 px-4 py-3 rounded-2xl text-sm">
              {error}
            </div>
          )}

          {weather && !loading && (
            <div className="space-y-6">
              <CurrentWeather weather={weather.current} location={weather.location} />
              <Forecast items={weather.forecast.slice(0, 5)} />
            </div>
          )}
        </div>

        <p className="mt-4 text-center text-xs text-slate-400">
          Powered by the free Open-Meteo weather API.
        </p>
      </div>
    </div>
  )
}
