'use client'

import { useEffect, useState } from 'react'
import { clinic, label12, maps, sessionsOn } from '@/lib/site'
import { addDays, nowInIndia } from '@/lib/validation'
import { Clock, MapPin } from './Icons'

const SCALE = [[0, '12 AM'], [8, '8 AM'], [14, '2 PM'], [22, '10 PM']] as const

/** Whether the clinic is open at this moment (India time), using the weekday / weekend sessions. */
export function isClinicOpen(date: Date = new Date()) {
  const { date: d, minutes } = nowInIndia(date)
  return sessionsOn(d).some(([a, b]) => minutes >= a && minutes < b)
}

/** Status line: "Open now · until 10:00 AM" or "Closed now · opens 2:00 PM" / "opens tomorrow 8:00 AM". */
export function statusText(date: Date = new Date()) {
  const { date: d, minutes } = nowInIndia(date)
  const today = sessionsOn(d)
  const cur = today.find(([a, b]) => minutes >= a && minutes < b)
  if (cur) return `Open now · until ${label12(cur[1])}`
  const later = today.find(([a]) => a > minutes)
  if (later) return `Closed now · opens ${label12(later[0])}`
  return `Closed now · opens tomorrow ${label12(sessionsOn(addDays(d, 1))[0][0])}`
}

/** Minutes since midnight in India and the open state, refreshed every minute (client only; null before mount). */
function useIndiaMinutes() {
  const [state, setState] = useState<{ m: number; open: boolean; date: string; text: string } | null>(null)
  useEffect(() => {
    const tick = () => { const n = nowInIndia(); setState({ m: n.minutes, open: isClinicOpen(), date: n.date, text: statusText() }) }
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
  const text = now === null ? 'Open 7 days · Mon–Fri 8–10 AM & 2–10 PM · Sat–Sun 9 AM–10 PM' : now.text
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
          {clinic.hours.rows.map((r) => <b key={r.days} className="hoursRow"><small>{r.days}</small> {r.time}</b>)}
          <span className="hoursNote">{m === null ? 'Clinic timings' : open ? 'Open now' : 'Closed now'}</span>
        </div>
      </div>
      <span className="hoursBar" aria-hidden>
        {sessionsOn(now?.date ?? '2026-12-21').map(([a, b]) => <i key={a} style={{ left: `${(a / 1440) * 100}%`, width: `${((b - a) / 1440) * 100}%` }} />)}
        {m !== null && <u style={{ left: `calc(${(m / 1440) * 100}% - 1.5px)` }} />}
      </span>
      <span className="hoursScale" aria-hidden>
        {SCALE.map(([h, l]) => <span key={h} style={{ left: `${(h / 24) * 100}%` }}>{l}</span>)}
      </span>
    </div>
  )
}
