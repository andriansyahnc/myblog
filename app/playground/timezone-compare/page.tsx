'use client'

import { useState, useSyncExternalStore } from 'react'
import { DateTime } from 'luxon'
import siteMetadata from '@/data/siteMetadata'

interface TimeZone {
  id: string
  city: string
  timezone: string
}

const popularTimezones = [
  { city: 'Jakarta', timezone: 'Asia/Jakarta' },
  { city: 'Austin, Texas', timezone: 'America/Chicago' },
  { city: 'Ukraine (Kyiv)', timezone: 'Europe/Kiev' },
  { city: 'Poland (Warsaw)', timezone: 'Europe/Warsaw' },
  { city: 'New York', timezone: 'America/New_York' },
  { city: 'Los Angeles', timezone: 'America/Los_Angeles' },
  { city: 'London', timezone: 'Europe/London' },
  { city: 'Paris', timezone: 'Europe/Paris' },
  { city: 'Tokyo', timezone: 'Asia/Tokyo' },
  { city: 'Singapore', timezone: 'Asia/Singapore' },
  { city: 'Sydney', timezone: 'Australia/Sydney' },
  { city: 'Dubai', timezone: 'Asia/Dubai' },
  { city: 'Hong Kong', timezone: 'Asia/Hong_Kong' },
  { city: 'Mumbai', timezone: 'Asia/Kolkata' },
  { city: 'Bangkok', timezone: 'Asia/Bangkok' },
]

const noopSubscribe = () => () => {}

export default function TimezoneCompare() {
  const MAX_CITIES = siteMetadata.features?.timezoneCompare?.maxCities ?? 6
  const [timezones, setTimezones] = useState<TimeZone[]>([
    { id: '1', city: 'Jakarta', timezone: 'Asia/Jakarta' },
  ])
  // Base settings: selected base timezone and minutes-of-day slider
  const [baseZone, setBaseZone] = useState<string>('Asia/Jakarta')
  const [baseMinutes, setBaseMinutes] = useState<number>(0)
  const [baseDateStr, setBaseDateStr] = useState<string>('')
  const [selectedCity, setSelectedCity] = useState('')
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  )

  // Initialize base slider and base date to current local time/date in the base zone
  if (mounted && !baseDateStr) {
    const nowInBase = DateTime.now().setZone(baseZone)
    setBaseMinutes(nowInBase.hour * 60 + nowInBase.minute)
    setBaseDateStr(nowInBase.toFormat('yyyy-LL-dd'))
  }

  // Derived base DateTime for the selected base zone, date, and slider minutes
  const baseDateTime = (() => {
    const baseDate = baseDateStr
      ? DateTime.fromFormat(baseDateStr, 'yyyy-LL-dd', { zone: baseZone })
      : DateTime.now().setZone(baseZone)
    return baseDate.startOf('day').plus({ minutes: baseMinutes })
  })()

  const addTimezone = () => {
    if (!selectedCity) return
    if (timezones.length >= MAX_CITIES) return

    const selected = popularTimezones.find((tz) => tz.city === selectedCity)
    if (!selected) return

    const newTimezone: TimeZone = {
      id: Date.now().toString(),
      city: selected.city,
      timezone: selected.timezone,
    }

    setTimezones([...timezones, newTimezone])
    setSelectedCity('')
  }

  // keeps the chosen instant and shows it in the new base city's clock
  const selectBase = (zone: string) => {
    const moved = baseDateTime.setZone(zone)
    setBaseZone(zone)
    setBaseMinutes(moved.hour * 60 + moved.minute)
    setBaseDateStr(moved.toFormat('yyyy-LL-dd'))
  }

  const removeTimezone = (id: string) => {
    const remaining = timezones.filter((tz) => tz.id !== id)
    setTimezones(remaining)
    const first = remaining[0]
    if (first && !remaining.some((tz) => tz.timezone === baseZone)) selectBase(first.timezone)
  }

  // read from the chosen date, so daylight saving is included
  const offsetLabel = (zone: string) => `GMT${baseDateTime.setZone(zone).toFormat('Z')}`

  const getTimeDifference = (tz1: TimeZone, tz2: TimeZone): string => {
    // Compute difference at the selected baseDateTime, using real zone offsets
    const offset1 = baseDateTime.setZone(tz1.timezone).offset // in minutes
    const offset2 = baseDateTime.setZone(tz2.timezone).offset // in minutes
    const diffMin = offset2 - offset1
    if (diffMin === 0) return 'Same time'
    const sign = diffMin > 0 ? '+' : '-'
    const absMin = Math.abs(diffMin)
    const hours = Math.floor(absMin / 60)
    const minutes = absMin % 60
    return `${sign}${hours}${minutes > 0 ? `:${minutes.toString().padStart(2, '0')}` : ''} hours`
  }

  const formatDateForZone = (timezone: string): string => {
    try {
      return baseDateTime.setZone(timezone).toFormat('ccc, LLL dd, yyyy') // e.g., Wed, Jan 03, 2026
    } catch {
      return 'Invalid date'
    }
  }

  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700">
      <div className="space-y-2 pb-8 pt-6 md:space-y-5">
        <h1 className="text-3xl font-extrabold leading-9 tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14">
          Timezone Compare
        </h1>
        <p className="text-lg leading-7 text-gray-500 dark:text-gray-400">
          Pick a time in one city and see it in the others
        </p>
      </div>

      <div className="py-8">
        {/* Base Time Controller */}
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <h2 className="mb-2 text-xl font-bold text-gray-900 dark:text-gray-100">Set Base Time</h2>
          <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
            Click a city card to set the base timezone. Use the slider to adjust the time for that
            city; other cities update accordingly.
          </p>
          <div className="flex flex-col gap-6">
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-700 dark:text-gray-300">Base Zone</div>
              <div className="mt-1 text-lg font-semibold text-cyan-700 dark:text-cyan-400">
                {timezones.find((tz) => tz.timezone === baseZone)?.city || baseZone}
              </div>
              <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">{baseZone}</div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex-1">
                <label
                  htmlFor="base-date"
                  className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Date: {baseDateTime.toFormat('ccc, LLL dd, yyyy')}
                </label>
                <input
                  id="base-date"
                  type="date"
                  value={baseDateStr}
                  onChange={(e) => setBaseDateStr(e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-cyan-500 focus:ring-cyan-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
                />
                <div className="mt-2 flex items-center gap-3">
                  <button
                    onClick={() => {
                      const now = DateTime.now().setZone(baseZone)
                      setBaseDateStr(now.toFormat('yyyy-LL-dd'))
                    }}
                    className="rounded-md border border-gray-300 px-3 py-1 text-sm text-gray-800 transition hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-700"
                  >
                    Reset to Today
                  </button>
                </div>
              </div>
              <div className="flex-1">
                <label
                  htmlFor="base-time"
                  className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Time: {baseDateTime.toFormat('HH:mm')}
                </label>
                <input
                  id="base-time"
                  type="range"
                  min={0}
                  max={1439}
                  step={1}
                  value={baseMinutes}
                  onChange={(e) => setBaseMinutes(Number(e.target.value))}
                  className="w-full cursor-pointer appearance-none rounded-lg bg-gray-200 accent-cyan-600 dark:bg-gray-700"
                />
                <div className="mt-2 flex items-center gap-3">
                  <button
                    onClick={() => {
                      const now = DateTime.now().setZone(baseZone)
                      setBaseMinutes(now.hour * 60 + now.minute)
                    }}
                    className="rounded-md border border-gray-300 px-3 py-1 text-sm text-gray-800 transition hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-700"
                  >
                    Reset to Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Add Timezone Section */}
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-gray-100">
            Add City / Timezone
          </h2>
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="flex-1">
              <label
                htmlFor="city-select"
                className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Select City
              </label>
              <select
                id="city-select"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full rounded-md border border-gray-300 bg-white px-4 py-2 text-gray-900 focus:border-cyan-500 focus:ring-cyan-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
              >
                <option value="">Choose a city...</option>
                {popularTimezones
                  .filter((tz) => !timezones.some((t) => t.city === tz.city))
                  .map((tz) => (
                    <option key={tz.city} value={tz.city}>
                      {tz.city} ({offsetLabel(tz.timezone)})
                    </option>
                  ))}
              </select>
              <div className="mt-2 text-xs text-gray-600 dark:text-gray-400">
                You can add up to {MAX_CITIES} cities. Currently {timezones.length}.
              </div>
            </div>
            <div className="flex items-end">
              <button
                onClick={addTimezone}
                disabled={!selectedCity || timezones.length >= MAX_CITIES}
                className="rounded-md bg-gray-950 px-6 py-2 font-medium text-white transition-all hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-gray-50 dark:text-gray-950 dark:hover:bg-gray-200"
              >
                {timezones.length >= MAX_CITIES ? 'Limit Reached' : 'Add City'}
              </button>
            </div>
          </div>
        </div>

        {/* Timezone Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {timezones.map((tz, index) => (
            <div
              key={tz.id}
              onClick={() => selectBase(tz.timezone)}
              onKeyDown={(e) => {
                // keys pressed on the Remove button inside the card belong to that button
                if (e.target !== e.currentTarget) return
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  selectBase(tz.timezone)
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Set ${tz.city} as base timezone`}
              className={`group relative overflow-hidden rounded-lg border bg-white p-6 shadow-md transition-all hover:shadow-xl dark:bg-gray-800 ${
                tz.timezone === baseZone
                  ? 'border-cyan-500 dark:border-cyan-500'
                  : 'border-gray-200 dark:border-gray-700'
              }`}
            >
              {/* Remove Button */}
              {timezones.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    removeTimezone(tz.id)
                  }}
                  className="absolute right-4 top-4 rounded-full p-1 text-gray-400 transition-colors hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900/30 dark:hover:text-red-400"
                  aria-label={`Remove ${tz.city}`}
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              )}

              {/* City Name + Base icon (inline) */}
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{tz.city}</h3>
                {tz.timezone === baseZone ? (
                  <svg
                    className="h-4 w-4 text-cyan-600 dark:text-cyan-400"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-label="Base timezone"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ) : (
                  <span className="invisible h-4 w-4" aria-hidden="true" />
                )}
              </div>

              {/* Time */}
              <div className="mb-4">
                <div className="text-4xl font-bold tabular-nums text-cyan-600 dark:text-cyan-400">
                  {mounted ? baseDateTime.setZone(tz.timezone).toFormat('HH:mm') : '--:--'}
                </div>
                <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  {mounted ? formatDateForZone(tz.timezone) : 'Loading...'}
                </div>
              </div>

              {/* GMT Offset */}
              <div className="mb-4 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>
                  {offsetLabel(tz.timezone)} • {tz.timezone}
                </span>
              </div>

              {/* Time Differences */}
              {index > 0 && (
                <div className="border-t border-gray-200 pt-4 dark:border-gray-700">
                  <div className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    Time Difference from:
                  </div>
                  <div className="mt-2 space-y-1">
                    {timezones.slice(0, index).map((otherTz) => (
                      <div key={otherTz.id} className="flex items-center justify-between text-sm">
                        <span className="text-gray-700 dark:text-gray-300">{otherTz.city}</span>
                        <span className="font-medium text-cyan-600 dark:text-cyan-400">
                          {getTimeDifference(otherTz, tz)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {timezones.length === 0 && (
          <div className="py-12 text-center">
            <svg
              className="mx-auto mb-4 h-16 w-16 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-lg text-gray-600 dark:text-gray-400">No timezones added yet</p>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-500">
              Add a city to start comparing times
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
