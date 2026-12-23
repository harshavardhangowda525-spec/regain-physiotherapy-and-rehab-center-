import { describe, expect, it } from 'vitest'
import { addDays, appointmentMessage, cleanText, nowInIndia, normalisePhone, validateEnquiry, type EnquiryInput } from '@/lib/validation'

// Fixed clock: 14 Dec 2026, 10:00 IST (04:30 UTC)
const NOW = new Date('2026-12-14T04:30:00Z')
const ok: EnquiryInput = { name: 'Priya Sharma', phone: '9876543210', date: '2026-12-15', time: '09:00', service: 'Muscular Physiotherapy', message: '' }

describe('nowInIndia', () => {
  it('converts to IST', () => {
    expect(nowInIndia(NOW)).toEqual({ date: '2026-12-14', minutes: 600 })
    // 20:00 UTC is already the next day in India
    expect(nowInIndia(new Date('2026-12-14T20:00:00Z')).date).toBe('2026-12-15')
  })
})

describe('normalisePhone', () => {
  it.each([
    ['9876543210', '9876543210'],
    ['+91 98765 43210', '9876543210'],
    ['919876543210', '9876543210'],
    ['09876543210', '9876543210'],
    ['98765-43210', '9876543210'],
  ])('accepts %s', (raw, out) => expect(normalisePhone(raw)).toBe(out))
  it.each(['5876543210', '987654321', '98765432101', 'abcdefghij', '+1 202 555 0100', ''])('rejects %s', (raw) => expect(normalisePhone(raw)).toBeNull())
})

describe('validateEnquiry', () => {
  it('accepts a valid enquiry', () => expect(validateEnquiry(ok, NOW)).toEqual({}))
  it('requires a name', () => expect(validateEnquiry({ ...ok, name: ' ' }, NOW).name).toBeTruthy())
  it('rejects names with digits or symbols', () => expect(validateEnquiry({ ...ok, name: 'Bob <script>' }, NOW).name).toBeTruthy())
  it('accepts Indian-language names', () => expect(validateEnquiry({ ...ok, name: 'ಅನಂತ್ ಕುಮಾರ್' }, NOW).name).toBeUndefined())
  it('rejects past dates', () => expect(validateEnquiry({ ...ok, date: '2026-12-13' }, NOW).date).toBeTruthy())
  it('rejects dates beyond 90 days', () => expect(validateEnquiry({ ...ok, date: addDays('2026-12-14', 91) }, NOW).date).toBeTruthy())
  it('rejects times before opening', () => expect(validateEnquiry({ ...ok, time: '07:30' }, NOW).time).toBeTruthy())
  it('rejects times after last appointment', () => expect(validateEnquiry({ ...ok, time: '22:00' }, NOW).time).toBeTruthy())
  it('rejects the weekday midday break (10 AM – 2 PM)', () => {
    expect(validateEnquiry({ ...ok, time: '10:00' }, NOW).time).toBeTruthy()
    expect(validateEnquiry({ ...ok, time: '12:00' }, NOW).time).toBeTruthy()
    expect(validateEnquiry({ ...ok, time: '14:00' }, NOW).time).toBeUndefined()
  })
  it('uses weekend hours (9 AM – 10 PM) on Saturday and Sunday', () => {
    expect(validateEnquiry({ ...ok, date: '2026-12-19', time: '08:30' }, NOW).time).toBeTruthy()
    expect(validateEnquiry({ ...ok, date: '2026-12-20', time: '12:00' }, NOW).time).toBeUndefined()
  })
  it('accepts the first and last slots', () => {
    expect(validateEnquiry({ ...ok, time: '08:00' }, NOW).time).toBeUndefined()
    expect(validateEnquiry({ ...ok, time: '21:00' }, NOW).time).toBeUndefined()
  })
  it('needs a full 1-hour session before each closing time', () => {
    expect(validateEnquiry({ ...ok, time: '09:30' }, NOW).time).toBeTruthy() // would run past 10 AM
    expect(validateEnquiry({ ...ok, time: '21:30' }, NOW).time).toBeTruthy() // would run past 10 PM
    expect(validateEnquiry({ ...ok, date: '2026-12-19', time: '21:00' }, NOW).time).toBeUndefined()
  })
  it('rejects a time that has passed today', () => expect(validateEnquiry({ ...ok, date: '2026-12-14', time: '10:00' }, NOW).time).toBeTruthy())
  it('accepts a later time today', () => expect(validateEnquiry({ ...ok, date: '2026-12-14', time: '14:30' }, NOW).time).toBeUndefined())
  it('rejects unknown services', () => expect(validateEnquiry({ ...ok, service: 'Acupuncture' }, NOW).service).toBeTruthy())
  it('limits message length', () => expect(validateEnquiry({ ...ok, message: 'x'.repeat(501) }, NOW).message).toBeTruthy())
})

describe('cleanText', () => {
  it('coerces non-strings to empty', () => expect(cleanText({ $ne: 1 }, 50)).toBe(''))
  it('strips control characters and collapses whitespace', () => {
    expect(cleanText('a\u0000b   c\n\nd', 50)).toBe('ab c d')
    expect(cleanText('line1\n\n\n\nline2', 50, true)).toBe('line1\n\nline2')
  })
})

describe('appointmentMessage (WhatsApp text)', () => {
  const msg = appointmentMessage({ ...ok, phone: '+91 98765-43210', message: 'Knee pain\n\n\n\nafter running' })
  it('includes every detail, formatted for people', () => {
    expect(msg).toContain('*Name:* Priya Sharma')
    expect(msg).toContain('*Mobile:* +91 98765 43210')
    expect(msg).toContain('*Preferred date:* Tuesday, 15 December 2026')
    expect(msg).toContain('*Preferred time:* 9:00 AM – 10:00 AM (1-hour session)')
    expect(msg).toContain('*Service:* Muscular Physiotherapy')
    expect(msg).toContain('*Message:* Knee pain\n\nafter running')
  })
  it('formats evening times and omits an empty message', () => {
    const m = appointmentMessage({ ...ok, time: '21:00' })
    expect(m).toContain('9:00 PM – 10:00 PM')
    expect(m).not.toContain('*Message:*')
  })
  it('starts with a greeting to the clinic', () => expect(msg.startsWith('Hello Regain Physiotherapy & Rehab')).toBe(true))
})

describe('service options', () => {
  it('lists the nine client services first and the general option last', async () => {
    const { serviceOptions, services, GENERAL_OPTION } = await import('../lib/services')
    expect(services).toHaveLength(9)
    expect(serviceOptions.at(-1)).toBe(GENERAL_OPTION)
    expect(serviceOptions.slice(0, 9)).toEqual(services.map((s) => s.name))
  })
  it('accepts the general option', () => expect(validateEnquiry({ ...ok, service: 'General physiotherapy / not sure' }, NOW).service).toBeUndefined())
})
