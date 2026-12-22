/**
 * Appointment request validation and the WhatsApp message it produces.
 * Runs entirely in the browser — the website stores nothing. Pure functions.
 */
import { clinic, isBookable, hoursOn } from './site'
import { serviceOptions } from './services'

export const TIMEZONE = 'Asia/Kolkata'
export const MAX_DAYS_AHEAD = 90
export const LIMITS = { name: 70, message: 500 } as const

export type EnquiryInput = {
  name: string
  phone: string
  date: string
  time: string
  service: string
  message: string
}

export type FieldErrors = Partial<Record<keyof EnquiryInput, string>>

/** Today's date (YYYY-MM-DD) and minutes since midnight in India Standard Time. */
export function nowInIndia(now: Date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '00'
  return { date: `${get('year')}-${get('month')}-${get('day')}`, minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

export function addDays(isoDate: string, days: number) {
  const d = new Date(`${isoDate}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

/** Normalise an Indian mobile number to 10 digits, or return null if invalid. */
export function normalisePhone(raw: string): string | null {
  let digits = String(raw || '').replace(/[\s\-().]/g, '')
  if (digits.startsWith('+91')) digits = digits.slice(3)
  else if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2)
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1)
  return /^[6-9]\d{9}$/.test(digits) ? digits : null
}

/** Strip control characters and collapse whitespace so the WhatsApp message stays tidy. */
export function cleanText(raw: unknown, max: number, multiline = false): string {
  let s = typeof raw === 'string' ? raw : ''
  s = s.replace(/\r\n?/g, '\n')
  if (!multiline) s = s.replace(/[\n\t]/g, ' ')
  s = s.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '')
  s = multiline ? s.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n') : s.replace(/\s+/g, ' ')
  return s.trim().slice(0, max)
}

export function validateField<K extends keyof EnquiryInput>(field: K, input: EnquiryInput, now: Date = new Date()): string | undefined {
  const today = nowInIndia(now)
  switch (field) {
    case 'name': {
      const v = input.name.trim()
      if (!v) return 'Please enter the patient’s name.'
      if (v.length < 2) return 'Please enter at least 2 characters.'
      if (v.length > LIMITS.name) return `Please keep the name under ${LIMITS.name} characters.`
      if (!/^[\p{L}\p{M} .'-]+$/u.test(v)) return 'Please use letters only.'
      return
    }
    case 'phone':
      if (!input.phone.trim()) return 'Please enter a mobile number.'
      if (!normalisePhone(input.phone)) return 'Please enter a valid 10-digit Indian mobile number (starting 6–9).'
      return
    case 'date': {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date)) return 'Please choose a preferred date.'
      if (Number.isNaN(Date.parse(`${input.date}T00:00:00Z`))) return 'Please choose a valid date.'
      if (input.date < today.date) return 'Please choose today or a future date.'
      if (input.date > addDays(today.date, MAX_DAYS_AHEAD)) return `Please choose a date within the next ${MAX_DAYS_AHEAD} days.`
      return
    }
    case 'time': {
      if (!/^\d{2}:\d{2}$/.test(input.time)) return 'Please choose a preferred time.'
      const t = toMinutes(input.time)
      if (/^\d{4}-\d{2}-\d{2}$/.test(input.date) && !isBookable(input.date, t))
        return `Please choose a time within clinic hours on that day (${hoursOn(input.date)}; last appointment 30 minutes before closing).`
      if (input.date === today.date && t < today.minutes + 30) return 'That time has passed today — please choose a later time or another day.'
      return
    }
    case 'service':
      if (!serviceOptions.includes(input.service)) return 'Please choose a service.'
      return
    case 'message':
      if (input.message.length > LIMITS.message) return `Please keep the message under ${LIMITS.message} characters.`
      return
  }
}

export const FIELDS: (keyof EnquiryInput)[] = ['name', 'phone', 'date', 'time', 'service', 'message']

export function validateEnquiry(input: EnquiryInput, now: Date = new Date()): FieldErrors {
  const errors: FieldErrors = {}
  for (const f of FIELDS) {
    const e = validateField(f, input, now)
    if (e) errors[f] = e
  }
  return errors
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

const formatTime = (hhmm: string) => {
  const m = toMinutes(hhmm)
  const h = Math.floor(m / 60)
  return `${((h + 11) % 12) + 1}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
}

/** The text pre-filled in WhatsApp. Plain text only; WhatsApp renders *bold*. */
export function appointmentMessage(input: EnquiryInput): string {
  const phone = normalisePhone(input.phone)
  const message = cleanText(input.message, LIMITS.message, true)
  const lines = [
    `Hello ${clinic.name}, I would like to request a physiotherapy appointment.`,
    '',
    `*Name:* ${cleanText(input.name, LIMITS.name)}`,
    `*Mobile:* ${phone ? `+91 ${phone.slice(0, 5)} ${phone.slice(5)}` : cleanText(input.phone, 20)}`,
    `*Preferred date:* ${formatDate(input.date)}`,
    `*Preferred time:* ${formatTime(input.time)}`,
    `*Service:* ${cleanText(input.service, 80)}`,
  ]
  if (message) lines.push(`*Message:* ${message}`)
  lines.push('', 'Please confirm if this time is available. Thank you.')
  return lines.join('\n')
}
