/**
 * Verified clinic information — the single source of truth for Name, Address and Phone (NAP).
 * Only facts confirmed by the client belong here. Anything unconfirmed stays `null`
 * and the UI hides it rather than guessing.
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://regain-physiotherapy-rehab.vercel.app').replace(/\/$/, '')
export const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true'

export const clinic = {
  name: 'Regain Physiotherapy & Rehab',
  shortName: 'Regain',
  locality: 'Parappana Agrahara',
  city: 'Bengaluru',
  cityAlt: 'Bangalore',
  address: {
    street: '66, 1st Main Road, Sai Sree Layout, Parappana Agrahara',
    locality: 'Bengaluru',
    region: 'Karnataka',
    postalCode: '560100',
    country: 'IN',
  },
  fullAddress: '66, 1st Main Road, Sai Sree Layout, Parappana Agrahara, Bengaluru, Karnataka – 560100',
  phoneDisplay: '+91 97896 01588',
  phoneE164: '+919789601588',
  telHref: 'tel:+919789601588',
  whatsappNumber: '919789601588',
  whatsappMessage: 'Hello, I would like to enquire about a physiotherapy appointment at Regain Physiotherapy & Rehab.',
  /** Client-confirmed 22 Dec 2026 (open 7 days; Mon–Fri split shift). Times are 24-hour HH:MM. */
  hours: {
    display: 'Mon–Fri 8:00–10:00 AM & 2:00–10:00 PM · Sat–Sun 9:00 AM–10:00 PM',
    rows: [
      { days: 'Monday – Friday', time: '8:00 – 10:00 AM & 2:00 – 10:00 PM' },
      { days: 'Saturday & Sunday', time: '9:00 AM – 10:00 PM' },
    ],
    weekday: [['08:00', '10:00'], ['14:00', '22:00']] as [string, string][],
    weekend: [['09:00', '22:00']] as [string, string][],
    /** schema.org OpeningHoursSpecification entries. */
    spec: [
      { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '10:00' },
      { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '14:00', closes: '22:00' },
      { days: ['Saturday', 'Sunday'], opens: '09:00', closes: '22:00' },
    ],
  },
  /** Client-confirmed 22 Dec 2026: every physiotherapy session lasts one hour; start times are every 30 minutes. */
  sessionMinutes: 60,
  doctor: {
    name: 'Dr. Anandharaj',
    qualification: 'BPT',
    role: 'Physiotherapist',
    /** Client-confirmed 21 Dec 2026. */
    title: 'Senior physiotherapist',
    experienceYears: 9,
    experiencePlaces: 'Coimbatore and Palani in Tamil Nadu, and Dehradun and Mussoorie in Uttarakhand',
    yearsAtRegain: 2,
    /** Client-supplied biography (grammar only edited). */
    bio: 'Regain Physiotherapy & Rehab is a physiotherapy and rehabilitation clinic located in Parappana Agrahara, Bengaluru. It is led by Dr. Anandharaj, a senior physiotherapist. Dr. Anandharaj has 9 years of experience working in hospitals across India. He has served in Coimbatore and Palani in Tamil Nadu, and Dehradun and Mussoorie in Uttarakhand. For the last 2 years, he has been successfully running the Regain Physiotherapy clinic in Parappana Agrahara, Bengaluru.',
    /** Path under /public to the doctor's genuine photograph, once supplied. */
    /** Genuine photo supplied by the client (26 Dec 2026). */
    photo: '/doctor/dr-anandharaj.webp' as null | string,
  },
  /** Verified Google Maps coordinates — not supplied yet, so never guessed. */
  geo: null as null | { latitude: number; longitude: number },
  /** Official social profile URLs, once supplied. */
  social: [] as string[],
  /** Client-confirmed 22 Dec 2026: consultation always free (clinic and home visit); treatment is charged. */
  offer: 'Free physiotherapy consultation',
  offerTerms: 'at the clinic or at home. Treatment after the consultation is charged.' as null | string,
  /** Client-confirmed 22 Dec 2026. No timings or charges to be published — ask people to call or WhatsApp. */
  homeVisitAreas: ['Parappana Agrahara', 'Singasandra', 'Electronic City', 'Haralur Road', 'Hosa Road', 'Kudlu', 'HSR Layout', 'Sarjapura Road'],
  agency: { name: 'Infinity Web & Apps' },
} as const

const toMin = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5))

/** Opening sessions [from, to) in minutes for a YYYY-MM-DD date (weekday vs weekend). */
export function sessionsOn(isoDate: string): [number, number][] {
  const dow = new Date(`${isoDate}T00:00:00Z`).getUTCDay()
  const list = dow === 0 || dow === 6 ? clinic.hours.weekend : clinic.hours.weekday
  return list.map(([a, b]) => [toMin(a), toMin(b)])
}

/** Whether a one-hour session may start at `minutes` on `isoDate` (it must finish before that opening block closes). */
export const isBookable = (isoDate: string, minutes: number) =>
  sessionsOn(isoDate).some(([a, b]) => minutes >= a && minutes + clinic.sessionMinutes <= b)

/** 12-hour label for minutes since midnight, e.g. 840 → "2:00 PM". */
export const label12 = (m: number) => {
  const h = Math.floor(m / 60)
  return `${((h + 11) % 12) + 1}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
}

/** Short hours line for one date, e.g. "8:00–10:00 AM & 2:00–10:00 PM". */
/** "6:00 PM – 7:00 PM" for a session starting at `minutes`. */
export const sessionLabel = (minutes: number) => `${label12(minutes)} – ${label12(minutes + clinic.sessionMinutes)}`

export const hoursOn = (isoDate: string) => sessionsOn(isoDate).map(([a, b]) => `${label12(a)} – ${label12(b)}`).join(' & ')

export const whatsappHref = (message: string = clinic.whatsappMessage) =>
  `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(message)}`

const mapsQuery = encodeURIComponent(`${clinic.name}, ${clinic.fullAddress}`)
const placeId = process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID || ''

export const maps = {
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}${placeId ? `&destination_place_id=${placeId}` : ''}`,
  search: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}${placeId ? `&query_place_id=${placeId}` : ''}`,
  /** Keyless embed by name + address (no guessed coordinates). Loaded on click only. */
  embed: `https://www.google.com/maps?q=${mapsQuery}&output=embed`,
  writeReview: placeId ? `https://search.google.com/local/writereview?placeid=${placeId}` : null,
  placeId: placeId || null,
}

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/treatments', label: 'Treatments' },
  { href: '/dr-anandharaj', label: 'Our Physiotherapist' },
  { href: '/faqs', label: 'FAQs' },
  { href: '/contact', label: 'Contact' },
] as const
