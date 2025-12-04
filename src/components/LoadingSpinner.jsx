import React from 'react'

export default function LoadingSpinner() {
  return (
    <div className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl bg-slate-900/80 border border-slate-700/80">
      <div className="w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin" />
      <span className="text-sm text-slate-100">Loading weather data...</span>
    </div>
  )
}
