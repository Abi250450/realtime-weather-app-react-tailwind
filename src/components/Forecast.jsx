import React from 'react'

function formatDay(dateStr) {
  const date = new Date(dateStr)
  return date.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })
}

export default function Forecast({ items }) {
  if (!items || items.length === 0) return null

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-4 md:p-5">
      <p className="text-xs uppercase tracking-widest text-slate-400 mb-3">
        Next days forecast
      </p>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {items.map((day) => (
          <div
            key={day.date}
            className="rounded-2xl bg-slate-800/70 border border-slate-700/80 px-3 py-3 flex flex-col gap-1"
          >
            <p className="text-xs md:text-sm font-medium text-slate-100">
              {formatDay(day.date)}
            </p>
            <p className="text-[11px] md:text-xs text-slate-300 h-8 line-clamp-2">
              {day.summary}
            </p>
            <div className="mt-1 flex items-baseline gap-1 text-sm md:text-base">
              <span className="font-semibold">{Math.round(day.max)}°</span>
              <span className="text-slate-400 text-[11px] md:text-xs">
                / {Math.round(day.min)}°C
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
