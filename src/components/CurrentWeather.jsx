import React from 'react'

function formatDateTime(isoString, timezone) {
  if (!isoString) return ''
  const date = new Date(isoString)
  return date.toLocaleString(undefined, {
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function CurrentWeather({ weather, location }) {
  if (!weather || !location) return null

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
      <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-sky-500/20 via-sky-500/5 to-slate-900 p-5 md:p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-300/80 mb-1">
              Current Conditions
            </p>
            <h2 className="text-xl md:text-2xl font-semibold">
              {location.name}
              {location.country ? (
                <span className="text-sky-300">, {location.country}</span>
              ) : null}
            </h2>
            {location.admin1 && (
              <p className="text-slate-300 text-xs md:text-sm mt-1">{location.admin1}</p>
            )}
          </div>
          <div className="text-right text-xs text-slate-300/90">
            <p>{formatDateTime(weather.time, location.timezone)}</p>
            <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-400">
              {location.timezone}
            </p>
          </div>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-4xl md:text-5xl font-semibold leading-none mb-1">
              {Math.round(weather.temperature)}°
              <span className="text-lg align-top ml-1 text-slate-200">C</span>
            </p>
            <p className="text-sm md:text-base text-slate-200">{weather.summary}</p>
            <p className="text-xs text-slate-300 mt-2">
              Feels like <span className="font-semibold">{Math.round(weather.feelsLike)}°C</span>
            </p>
          </div>

          <div className="flex flex-col items-end gap-1 text-xs md:text-sm text-slate-200">
            <p>
              Humidity: <span className="font-semibold">{Math.round(weather.humidity)}%</span>
            </p>
            <p>
              Wind: <span className="font-semibold">{Math.round(weather.windSpeed)} km/h</span>
            </p>
          </div>
        </div>

        <div className="pointer-events-none absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-sky-500/20 blur-3xl" />
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5 md:p-6 flex flex-col justify-center">
        <p className="text-xs uppercase tracking-widest text-slate-400 mb-3">
          Quick Summary
        </p>
        <ul className="space-y-2 text-sm md:text-base text-slate-200">
          <li className="flex justify-between">
            <span>Temperature now</span>
            <span className="font-semibold">{Math.round(weather.temperature)}°C</span>
          </li>
          <li className="flex justify-between">
            <span>Feels like</span>
            <span className="font-semibold">{Math.round(weather.feelsLike)}°C</span>
          </li>
          <li className="flex justify-between">
            <span>Humidity</span>
            <span className="font-semibold">{Math.round(weather.humidity)}%</span>
          </li>
          <li className="flex justify-between">
            <span>Wind speed</span>
            <span className="font-semibold">{Math.round(weather.windSpeed)} km/h</span>
          </li>
        </ul>
      </div>
    </div>
  )
}
