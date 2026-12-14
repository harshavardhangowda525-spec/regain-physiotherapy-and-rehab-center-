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
  hours: {
    opens: '08:00',
    closes: '22:00',
    display: '8:00 AM – 10:00 PM',
    /**
     * Days of operation have NOT been confirmed by the client.
     * Set e.g. ['Monday', …, 'Sunday'] once confirmed; structured data includes
     * opening hours only when this is set.
     */
    days: null as null | string[],
  },
  /** Latest appointment start time accepted by the form (clinic closes 22:00). */
  lastAppointment: '21:30',
  doctor: {
    name: 'Dr. Anandharaj',
    qualification: 'BPT',
    role: 'Physiotherapist',
    /** Path under /public to the doctor's genuine photograph, once supplied. */
    photo: null as null | string,
  },
  /** Verified Google Maps coordinates — not supplied yet, so never guessed. */
  geo: null as null | { latitude: number; longitude: number },
  /** Official social profile URLs, once supplied. */
  social: [] as string[],
  agency: { name: 'Infinity Web & Apps' },
} as const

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
