'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { GENERAL_OPTION, LEGACY_SLUGS, services, serviceOptions } from '@/lib/services'
import { clinic, hoursOn, isBookable, label12, sessionLabel, whatsappHref } from '@/lib/site'
import { track, trackLeadOnce } from '@/lib/analytics'
import { LIMITS, MAX_DAYS_AHEAD, addDays, appointmentMessage, nowInIndia, validateEnquiry, type EnquiryInput, type FieldErrors } from '@/lib/validation'
import { Gift, Phone, Shield, WhatsApp } from './Icons'
import { isClinicOpen } from './Live'

export const SUCCESS_TEXT =
  'Thank you for contacting Regain Physiotherapy & Rehab. Press send in WhatsApp and our clinic will reply shortly to confirm your appointment.'

const DAYS_SHOWN = 14
const PARTS = [
  { id: 'm', label: 'Morning', from: 8 * 60, to: 11 * 60 + 30 },
  { id: 'a', label: 'Afternoon', from: 12 * 60, to: 16 * 60 + 30 },
  { id: 'e', label: 'Evening', from: 17 * 60, to: 21 * 60 },
] as const
type PartId = (typeof PARTS)[number]['id']

const toMin = (v: string) => Number(v.slice(0, 2)) * 60 + Number(v.slice(3, 5))
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
const dayParts = (iso: string) => {
  const d = new Date(`${iso}T00:00:00Z`)
  const f = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-IN', { timeZone: 'UTC', ...o })
  return { wd: f({ weekday: 'short' }), day: d.getUTCDate(), mon: f({ month: 'short' }), long: f({ weekday: 'long', day: 'numeric', month: 'long' }) }
}

/** Short non-reversible fingerprint so one request counts as one lead, without keeping any details. */
const fingerprint = (text: string) => {
  let h = 5381
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0
  return (h >>> 0).toString(36)
}

/** Opens WhatsApp: a new tab on desktop keeps the site open; falls back to same-tab if blocked. */
function openWhatsApp(url: string) {
  const w = window.open(url, '_blank')
  if (w) w.opener = null
  else window.location.href = url
}

type Sent = { url: string; values: EnquiryInput }

/**
 * Booking card — the conversion centre of the site.
 * Tap a treatment, a day and a time, add a name and mobile, and WhatsApp opens with the
 * request ready to send to the clinic. Nothing is stored or sent anywhere by the website.
 */
export function BookingCard({ location: formLocation = 'home_hero', headingLevel = 2 }: { location?: string; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3'
  const id = (k: string) => `${formLocation}-${k}`
  const [now, setNow] = useState<{ date: string; minutes: number } | null>(null)
  const [service, setService] = useState(GENERAL_OPTION)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [part, setPart] = useState<PartId>('m')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [noteOpen, setNoteOpen] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [sent, setSent] = useState<Sent | null>(null)
  const started = useRef(false)
  const root = useRef<HTMLDivElement>(null)

  // Browser-only values (IST clock, ?service=) are read after mount so the HTML stays deterministic.
  useEffect(() => {
    const t = nowInIndia()
    const firstDay = t.minutes >= 20 * 60 + 30 ? addDays(t.date, 1) : t.date
    const q = new URLSearchParams(window.location.search).get('service') || ''
    const svc = services.find((s) => s.slug === (LEGACY_SLUGS[q] || q))
    const m = firstDay === t.date ? t.minutes + 30 : 0
    /* eslint-disable react-hooks/set-state-in-effect */
    setNow(t)
    setDate(firstDay)
    setPart(m >= 17 * 60 ? 'e' : m >= 12 * 60 ? 'a' : 'm')
    if (svc) setService(svc.name)
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [])

  const days = useMemo(() => (now ? Array.from({ length: DAYS_SHOWN }, (_, i) => addDays(now.date, i)).filter((d) => d <= addDays(now.date, MAX_DAYS_AHEAD)) : []), [now])
  const slots = useMemo(() => {
    const p = PARTS.find((x) => x.id === part)!
    const out: { value: string; label: string; disabled: boolean }[] = []
    for (let m = p.from; m <= p.to; m += 30) if (!date || isBookable(date, m)) out.push({ value: hhmm(m), label: label12(m), disabled: !!now && date === now.date && m < now.minutes + 30 })
    return out
  }, [part, date, now])

  const start = () => {
    if (started.current) return
    started.current = true
    track('appointment_form_start', { form_location: formLocation })
  }
  const clearErr = (k: keyof EnquiryInput) => errors[k] && setErrors((e) => ({ ...e, [k]: undefined }))

  const values: EnquiryInput = { name, phone, date, time, service, message }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    start()
    const fe = validateEnquiry(values)
    setErrors(fe)
    const order: (keyof EnquiryInput)[] = ['service', 'date', 'time', 'name', 'phone', 'message']
    const first = order.find((k) => fe[k])
    if (first) {
      const target = root.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)
      target?.focus()
      target?.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
      return
    }
    const text = appointmentMessage(values)
    const url = whatsappHref(text)
    openWhatsApp(url)
    const svc = services.find((s) => s.name === service)
    trackLeadOnce(fingerprint(text), { form_location: formLocation, service: svc?.slug || 'general' })
    setSent({ url, values })
  }

  useEffect(() => {
    if (!sent || !root.current) return
    root.current.focus({ preventScroll: true })
    root.current.scrollIntoView({ block: 'nearest', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [sent])

  const errText = (k: keyof EnquiryInput) => (errors[k] ? <p className="err" id={id(`${k}-err`)}>{errors[k]}</p> : null)

  if (sent) {
    const v = sent.values
    const dp = dayParts(v.date)
    const [h, m] = v.time.split(':').map(Number)
    return (
      <div className="bookCard sent" ref={root} tabIndex={-1} role="status" aria-live="polite">
        <svg className="tick" viewBox="0 0 84 84" aria-hidden>
          <circle cx="42" cy="42" r="25" pathLength={160} />
          <path d="M31 43l8 8 15-17" pathLength={40} />
        </svg>
        <H className="bookTitle">Almost done — send it on WhatsApp</H>
        <p className="sentLead">{SUCCESS_TEXT}</p>
        <dl className="summary" aria-label="Your appointment request">
          <div><dt>Treatment</dt><dd>{v.service}</dd></div>
          <div><dt>Day</dt><dd>{dp.long}</dd></div>
          <div><dt>Time</dt><dd>{sessionLabel(h * 60 + m)} <small>(1 hour)</small></dd></div>
        </dl>
        <p className="note">WhatsApp should have opened with your request ready to send. It’s a request, not a confirmed booking — the clinic will reply to confirm.</p>
        <div className="sentActions">
          <a className="btn wa" href={sent.url} target="_blank" rel="noopener"><WhatsApp size={19} /> Open WhatsApp again</a>
          <a className="btn glass" href={clinic.telHref} data-track="phone_click" data-loc="booking_sent"><Phone size={18} /> Call the clinic</a>
        </div>
        <button type="button" className="link" onClick={() => { setSent(null); setTime(''); setName(''); setPhone(''); setMessage(''); setNoteOpen(false); started.current = false }}>
          Request another appointment
        </button>
      </div>
    )
  }

  return (
    <div className="bookCard" ref={root} tabIndex={-1}>
      <form onSubmit={submit} noValidate onFocus={start} aria-labelledby={id('title')}>
        <div className="bookHead">
          <div>
            <H className="bookTitle" id={id('title')}>Book your visit</H>
            <p className="bookSub">Takes under a minute · no sign-up</p>
          </div>
          <OpenBadge now={now} />
        </div>
        <p className="bookOffer"><Gift size={15} /> {clinic.offer}{clinic.offerTerms ? <small> · {clinic.offerTerms}</small> : null}</p>

        <fieldset className="step">
          <legend className="stepLbl">1 · What do you need help with?</legend>
          <div className="opts" role="radiogroup" aria-label="Treatment">
            {serviceOptions.map((o, i) => (
              <button key={o} type="button" role="radio" aria-checked={service === o} className="opt" data-field={i === 0 ? 'service' : undefined} onClick={() => { start(); setService(o); clearErr('service') }}>
                {o === GENERAL_OPTION ? 'Not sure / general' : o}
              </button>
            ))}
          </div>
          {errText('service')}
        </fieldset>

        <fieldset className="step">
          <legend className="stepLbl">2 · Pick a day</legend>
          <div className="opts" role="radiogroup" aria-label="Day" aria-describedby={errors.date ? id('date-err') : undefined}>
            {days.length === 0
              ? Array.from({ length: 7 }, (_, i) => <span key={i} className="opt dayOpt ghost" aria-hidden />)
              : days.map((d, i) => {
                  const p = dayParts(d)
                  const closedToday = i === 0 && now && d === now.date && now.minutes >= 21 * 60
                  return (
                    <button key={d} type="button" role="radio" aria-checked={date === d} className="opt dayOpt" disabled={!!closedToday} data-field={i === 0 ? 'date' : undefined} aria-label={p.long}
                      onClick={() => { start(); setDate(d); clearErr('date'); if (time && now && d === now.date) { const [hh, mm] = time.split(':').map(Number); if (hh * 60 + mm < now.minutes + 30) setTime('') } }}>
                      <small>{now && d === now.date ? 'Today' : now && d === addDays(now.date, 1) ? 'Tmrw' : p.wd}</small>
                      <b>{p.day}</b>
                      <small>{p.mon}</small>
                    </button>
                  )
                })}
          </div>
          {errText('date')}
        </fieldset>

        <fieldset className="step">
          <legend className="stepLbl stack">3 · Pick a start time <i>{date ? hoursOn(date) : clinic.hours.display} · each session is 1 hour</i></legend>
          <div className="tabs" role="tablist" aria-label="Part of day">
            {PARTS.map((p) => (
              <button key={p.id} type="button" role="tab" aria-selected={part === p.id} onClick={() => setPart(p.id)}>{p.label}</button>
            ))}
          </div>
          <div className="slots" role="radiogroup" aria-label="Time" aria-describedby={errors.time ? id('time-err') : undefined}>
            {slots.map((s, i) => {
              // A 1-hour session also covers the next half-hour start, shown as part of the chosen hour.
              const covered = !!time && s.value !== time && toMin(s.value) > toMin(time) && toMin(s.value) < toMin(time) + clinic.sessionMinutes
              return (
                <button key={s.value} type="button" role="radio" aria-checked={time === s.value} aria-label={sessionLabel(toMin(s.value))} className={`opt${covered ? ' covered' : ''}`} disabled={s.disabled} data-field={i === slots.findIndex((x) => !x.disabled) ? 'time' : undefined} onClick={() => { start(); setTime(s.value); clearErr('time') }}>
                  {s.label}
                </button>
              )
            })}
          </div>
          {time && !errors.time ? <p className="sessionNote" aria-live="polite">Your session: <b>{sessionLabel(toMin(time))}</b> (1 hour)</p> : null}
          {errText('time')}
        </fieldset>

        <div className="step two">
          <div>
            <label className="sr-only" htmlFor={id('name')}>Patient name</label>
            <input className="in" id={id('name')} name="name" data-field="name" placeholder="Patient name" autoComplete="name" maxLength={LIMITS.name}
              value={name} onChange={(e) => { setName(e.target.value); clearErr('name') }} aria-invalid={!!errors.name || undefined} aria-describedby={errors.name ? id('name-err') : undefined} />
            {errText('name')}
          </div>
          <div>
            <label className="sr-only" htmlFor={id('phone')}>Mobile number</label>
            <input className="in" id={id('phone')} name="phone" data-field="phone" type="tel" inputMode="tel" placeholder="Mobile number" autoComplete="tel-national" maxLength={16}
              value={phone} onChange={(e) => { setPhone(e.target.value); clearErr('phone') }} aria-invalid={!!errors.phone || undefined} aria-describedby={errors.phone ? id('phone-err') : undefined} />
            {errText('phone')}
          </div>
        </div>

        {noteOpen ? (
          <div className="step">
            <label className="stepLbl" htmlFor={id('message')}>Note for the clinic <i>Optional · {message.length}/{LIMITS.message}</i></label>
            <textarea className="in area" id={id('message')} name="message" data-field="message" rows={2} maxLength={LIMITS.message} placeholder="Anything that helps the clinic arrange your visit (no medical records, please)"
              value={message} onChange={(e) => { setMessage(e.target.value); clearErr('message') }} />
            {errText('message')}
          </div>
        ) : (
          <button type="button" className="addNote" onClick={() => setNoteOpen(true)}>+ Add a note (optional)</button>
        )}

        <button className="btn wa xl block bookSubmit" type="submit">
          <WhatsApp size={20} /> Book on WhatsApp
        </button>
        <p className="trustline"><Shield size={14} /> Opens WhatsApp with your request ready to send. Nothing is stored on this website.</p>
      </form>
    </div>
  )
}

function OpenBadge({ now }: { now: { minutes: number } | null }) {
  if (!now) return null
  const open = isClinicOpen()
  return <span className={`openBadge${open ? '' : ' closed'}`}><i className={`openDot${open ? '' : ' closed'}`} aria-hidden />{open ? 'Open now' : 'Closed now'}</span>
}
