import React, { useState } from 'react'

export default function WeatherForm({ city, onSearch }) {
  const [value, setValue] = useState(city || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!value.trim()) return
    onSearch(value.trim())
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col md:flex-row gap-3 items-stretch md:items-center"
    >
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Enter city name (e.g. Hyderabad, London, New York)"
        className="flex-1 px-4 py-3 rounded-2xl bg-slate-800/80 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-sm md:text-base placeholder:text-slate-500"
      />
      <button
        type="submit"
        className="px-5 py-3 rounded-2xl bg-sky-500 hover:bg-sky-400 active:bg-sky-600 text-sm md:text-base font-semibold text-slate-950 shadow-lg shadow-sky-500/30 transition-colors"
      >
        Get Weather
      </button>
    </form>
  )
}
