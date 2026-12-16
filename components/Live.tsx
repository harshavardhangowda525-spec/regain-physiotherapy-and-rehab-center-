'use client'

import { useEffect, useState } from 'react'
import { clinic, maps } from '@/lib/site'
import { nowInIndia } from '@/lib/validation'
import { Clock, MapPin } from './Icons'

const OPEN = 8 * 60
const CLOSE = 22 * 60
const SCALE = [[0, '12 AM'], [8, '8 AM'], [12, '12 PM'], [18, '6 PM'], [22, '10 PM']] as const

/**
 * Whether the clinic is open at this moment (India time). Days of operation are not confirmed yet,
 * so until `clinic.hours.days` is set the confirmed 8 AM – 10 PM timings are applied to every day.
 */
export function isClinicOpen(date: Date = new Date()) {
  const days = clinic.hours.days
  if (days) {
    const weekday = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', weekday: 'long' }).format(date)
    if (!days.includes(weekday)) return false
  }
  const m = nowInIndia(date).minutes
  return m >= OPEN && m < CLOSE
}

/** Minutes since midnight in India and the open state, refreshed every minute (client only; null before mount). */
function useIndiaMinutes() {
  const [state, setState] = useState<{ m: number; open: boolean } | null>(null)
  useEffect(() => {
    const tick = () => setState({ m: nowInIndia().minutes, open: isClinicOpen() })
    tick()
    const t = window.setInterval(tick, 60_000)
    return () => window.clearInterval(t)
  }, [])
  return state
}

/** Slim bar above the header: live open/closed status (IST) and the address. */
export function TopBar() {
  const now = useIndiaMinutes()
  const open = !!now?.open
  const text = now === null ? `Clinic timings · ${clinic.hours.display}` : open ? 'Open now · until 10:00 PM' : 'Closed now · clinic hours 8:00 AM – 10:00 PM'
  return (
    <div className="topbar">
      <div className="wrap">
        <span className="topStatus">
          <i className={`openDot${now && !open ? ' closed' : ''}`} aria-hidden />
          <b>{text}</b>
        </span>
        <a className="topAddr" href={maps.directions} target="_blank" rel="noopener" data-track="directions_click" data-loc="topbar">
          <MapPin size={15} /> 66, 1st Main Road, Sai Sree Layout, {clinic.locality}
        </a>
      </div>
    </div>
  )
}

/** Clinic-hours row with a live "now" marker on a 24-hour bar. */
export function HoursItem() {
  const now = useIndiaMinutes()
  const m = now?.m ?? null
  const open = !!now?.open
  return (
    <div className="vItem hours" data-reveal style={{ ['--d' as string]: '180ms' }}>
      <div>
        <span className="ic"><Clock size={22} /></span>
        <div>
          <b>{clinic.hours.display}</b>
          <span className="hoursNote">{m === null ? 'Clinic timings' : open ? 'Open now' : 'Closed now'}</span>
        </div>
      </div>
      <span className="hoursBar" aria-hidden>
        <i />
        {m !== null && <u style={{ left: `calc(${(m / 1440) * 100}% - 1.5px)` }} />}
      </span>
      <span className="hoursScale" aria-hidden>
        {SCALE.map(([h, l]) => <span key={h} style={{ left: `${(h / 24) * 100}%` }}>{l}</span>)}
      </span>
    </div>
  )
}
