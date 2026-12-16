'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { services, serviceOptions } from '@/lib/services'
import { clinic, whatsappHref } from '@/lib/site'
import { track, trackLeadOnce } from '@/lib/analytics'
import { FIELDS, LIMITS, MAX_DAYS_AHEAD, addDays, appointmentMessage, nowInIndia, validateEnquiry, validateField, type EnquiryInput, type FieldErrors } from '@/lib/validation'
import { Phone, WhatsApp } from './Icons'

const SUCCESS_TEXT = 'Thank you for contacting Regain Physiotherapy & Rehab. Press send in WhatsApp and our clinic will reply shortly to confirm your appointment.'

/** 30-minute slots within clinic hours (08:00 – 21:30 latest start). */
const SLOTS = (() => {
  const out: { value: string; label: string; minutes: number }[] = []
  for (let m = 8 * 60; m <= 21 * 60 + 30; m += 30) {
    const h = Math.floor(m / 60)
    const mm = m % 60
    const h12 = ((h + 11) % 12) + 1
    out.push({ value: `${String(h).padStart(2, '0')}:${String(mm).padStart(2, '0')}`, label: `${h12}:${String(mm).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`, minutes: m })
  }
  return out
})()

/** Short non-reversible fingerprint, so one request counts as one lead without keeping any details. */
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

const empty: EnquiryInput = { name: '', phone: '', date: '', time: '', service: serviceOptions[0], message: '' }

type Status = { kind: 'idle' } | { kind: 'sent'; snapshot: EnquiryInput; url: string }

export function AppointmentForm({ location: formLocation = 'appointment_page', headingLevel = 2 }: { location?: string; headingLevel?: 2 | 3 }) {
  const [values, setValues] = useState<EnquiryInput>(empty)
  const [touched, setTouched] = useState<Partial<Record<keyof EnquiryInput, boolean>>>({})
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [today, setToday] = useState<{ date: string; minutes: number } | null>(null)
  const started = useRef(false)
  const formRef = useRef<HTMLFormElement>(null)
  const alertRef = useRef<HTMLDivElement>(null)
  const H = headingLevel === 2 ? 'h2' : 'h3'

  useEffect(() => {
    // Browser-only values (current IST time, ?service= pre-selection) are read after mount to keep SSR deterministic.
    const t = nowInIndia()
    const slug = new URLSearchParams(window.location.search).get('service')
    const svc = services.find((s) => s.slug === slug)
    /* eslint-disable react-hooks/set-state-in-effect */
    setToday(t)
    if (svc) setValues((v) => ({ ...v, service: svc.name }))
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [])

  const minDate = today?.date
  const maxDate = today ? addDays(today.date, MAX_DAYS_AHEAD) : undefined
  const slots = useMemo(
    () => SLOTS.map((s) => ({ ...s, disabled: !!today && values.date === today.date && s.minutes < today.minutes + 30 })),
    [today, values.date],
  )

  const markStarted = () => {
    if (started.current) return
    started.current = true
    track('appointment_form_start', { form_location: formLocation })
  }

  const update = <K extends keyof EnquiryInput>(field: K, value: EnquiryInput[K]) => {
    markStarted()
    const next = { ...values, [field]: value }
    // If the chosen time is no longer valid for a newly chosen date, clear it.
    if (field === 'date' && next.time && validateField('time', next)) next.time = ''
    const out = { ...errors }
    for (const f of [field, ...(field === 'date' ? (['time'] as const) : [])] as (keyof EnquiryInput)[]) {
      if (touched[f] || errors[f]) out[f] = validateField(f, next)
    }
    setValues(next)
    setErrors(out)
  }

  const blur = (field: keyof EnquiryInput) => {
    setTouched((t) => ({ ...t, [field]: true }))
    setErrors((e) => ({ ...e, [field]: validateField(field, values) }))
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fe = validateEnquiry(values)
    setTouched(Object.fromEntries(FIELDS.map((f) => [f, true])))
    setErrors(fe)
    const firstBad = FIELDS.find((f) => fe[f])
    if (firstBad) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus()
      return
    }
    // Nothing is stored or sent by the website: the details travel only inside the WhatsApp message.
    const text = appointmentMessage(values)
    const url = whatsappHref(text)
    openWhatsApp(url)
    const svc = services.find((s) => s.name === values.service)
    trackLeadOnce(fingerprint(text), { form_location: formLocation, service: svc?.slug || 'general' })
    setStatus({ kind: 'sent', snapshot: values, url })
  }

  useEffect(() => {
    const el = alertRef.current
    if (!el || status.kind !== 'sent') return
    el.focus({ preventScroll: true })
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
  }, [status.kind])

  if (status.kind === 'sent') {
    const s = status.snapshot
    const slot = SLOTS.find((x) => x.value === s.time)
    const dateLabel = new Date(`${s.date}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
    return (
      <div className="formbox success" ref={alertRef} tabIndex={-1} role="status" aria-live="polite">
        <svg className="tick" viewBox="0 0 84 84" aria-hidden>
          <circle cx="42" cy="42" r="25" pathLength={160} />
          <path d="M31 43l8 8 15-17" pathLength={40} />
        </svg>
        <H>Almost done — send it on WhatsApp</H>
        <p className="lead" style={{ marginInline: 'auto' }}>{SUCCESS_TEXT}</p>
        <dl className="summary" aria-label="Your enquiry">
          <div><dt>Preferred date</dt><dd>{dateLabel}</dd></div>
          <div><dt>Preferred time</dt><dd>{slot?.label ?? s.time}</dd></div>
          <div><dt>Service</dt><dd>{s.service}</dd></div>
        </dl>
        <p className="note" style={{ marginTop: 14 }}>WhatsApp should have opened with your request ready to send. This is a request, not a confirmed booking — the clinic will confirm availability with you.</p>
        <div className="btnRow">
          <a className="btn primary" href={status.url} target="_blank" rel="noopener"><WhatsApp size={18} /> Open WhatsApp again</a>
          <a className="btn secondary" href={clinic.telHref} data-track="phone_click" data-loc="form_success"><Phone size={18} /> Call the clinic</a>
        </div>
        <button className="link" style={{ marginTop: 18 }} onClick={() => { setValues(empty); setTouched({}); setErrors({}); started.current = false; setStatus({ kind: 'idle' }) }}>
          Request another appointment
        </button>
      </div>
    )
  }

  const err = (f: keyof EnquiryInput) => (touched[f] ? errors[f] : undefined)
  const aria = (f: keyof EnquiryInput) => ({
    'aria-invalid': err(f) ? (true as const) : undefined,
    'aria-describedby': err(f) ? `${formLocation}-${f}-err` : undefined,
    'data-valid': touched[f] && !errors[f] && f !== 'message' ? 'true' : undefined,
  })
  const errorText = (f: keyof EnquiryInput) => (err(f) ? <span className="err" id={`${formLocation}-${f}-err`}>{err(f)}</span> : null)

  return (
    <form ref={formRef} className="formbox" onSubmit={submit} noValidate onFocus={markStarted}>
      <H style={{ marginBottom: 4 }}>Request an appointment</H>
      <p style={{ marginBottom: 6 }}>Fill in your details — we’ll open WhatsApp with your request ready to send to the clinic.</p>

      <div className="formGrid">
        <label className="field">
          <span>Patient name</span>
          <input className="input" name="name" autoComplete="name" maxLength={LIMITS.name} value={values.name} onChange={(e) => update('name', e.target.value)} onBlur={() => blur('name')} {...aria('name')} />
          {errorText('name')}
        </label>
        <label className="field">
          <span>Mobile number</span>
          <input className="input" name="phone" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="10-digit mobile number" maxLength={16} value={values.phone} onChange={(e) => update('phone', e.target.value)} onBlur={() => blur('phone')} {...aria('phone')} />
          {errorText('phone')}
        </label>
        <label className="field">
          <span>Preferred date</span>
          <input className="input" name="date" type="date" min={minDate} max={maxDate} value={values.date} onChange={(e) => update('date', e.target.value)} onBlur={() => blur('date')} {...aria('date')} />
          {errorText('date')}
        </label>
        <label className="field">
          <span>Preferred time <i>{clinic.hours.display}</i></span>
          <select className="input" name="time" value={values.time} onChange={(e) => update('time', e.target.value)} onBlur={() => blur('time')} {...aria('time')}>
            <option value="">Choose a time</option>
            {slots.map((s) => (
              <option key={s.value} value={s.value} disabled={s.disabled}>
                {s.label}
              </option>
            ))}
          </select>
          {errorText('time')}
        </label>
        <label className="field full">
          <span>Physiotherapy service</span>
          <select className="input" name="service" value={values.service} onChange={(e) => update('service', e.target.value)} onBlur={() => blur('service')} {...aria('service')}>
            {serviceOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          {errorText('service')}
        </label>
        <label className="field full">
          <span>Message <i>Optional · {values.message.length}/{LIMITS.message}</i></span>
          <textarea className="input" name="message" rows={3} maxLength={LIMITS.message} placeholder="Anything the clinic should know to arrange your visit? Please don’t include medical records." value={values.message} onChange={(e) => update('message', e.target.value)} onBlur={() => blur('message')} {...aria('message')} />
          {errorText('message')}
        </label>
      </div>

      <div className="submitRow">
        <button className="btn primary xl block" type="submit">
          <WhatsApp size={19} /> Continue on WhatsApp
        </button>
        <p className="note" style={{ textAlign: 'center' }}>
          Your details are not stored on this website — they go only to the clinic’s WhatsApp ({clinic.phoneDisplay}). Prefer to talk? <a className="link" href={clinic.telHref}>Call the clinic</a>.
        </p>
      </div>
    </form>
  )
}
