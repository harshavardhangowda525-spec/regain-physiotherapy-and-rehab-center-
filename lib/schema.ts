import { gallery } from './gallery'
/** JSON-LD builders — only verified facts from lib/site.ts are emitted. */
import { SITE_URL, clinic, maps } from './site'
import { services, type Service } from './services'

const CLINIC_ID = `${SITE_URL}/#clinic`

export function clinicSchema() {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['MedicalClinic', 'Physiotherapy'],
    '@id': CLINIC_ID,
    name: clinic.name,
    url: SITE_URL,
    telephone: clinic.phoneE164,
    image: [`${SITE_URL}/opengraph-image`, ...gallery.map((g) => `${SITE_URL}${g.src}`)],
    logo: `${SITE_URL}/brand/regain-logo.png`,
    medicalSpecialty: 'Physiotherapy',
    address: {
      '@type': 'PostalAddress',
      streetAddress: clinic.address.street,
      addressLocality: clinic.address.locality,
      addressRegion: clinic.address.region,
      postalCode: clinic.address.postalCode,
      addressCountry: clinic.address.country,
    },
    areaServed: { '@type': 'Place', name: `${clinic.locality}, ${clinic.city}` },
    hasMap: maps.search,
    employee: { '@type': 'Person', '@id': `${SITE_URL}/dr-anandharaj#person`, name: clinic.doctor.name },
    availableService: services.map((s) => ({ '@type': 'MedicalTherapy', name: s.name, url: `${SITE_URL}/treatments/${s.slug}` })),
  }
  data.openingHoursSpecification = clinic.hours.spec.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes }))
  if (clinic.geo) data.geo = { '@type': 'GeoCoordinates', ...clinic.geo }
  if (clinic.social.length) data.sameAs = clinic.social
  return data
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: clinic.name,
    publisher: { '@id': CLINIC_ID },
    inLanguage: 'en-IN',
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE_URL}${it.path}` })),
  }
}

export function serviceSchema(s: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}/treatments/${s.slug}#service`,
    name: s.heading,
    serviceType: s.name,
    description: s.seoDescription,
    url: `${SITE_URL}/treatments/${s.slug}`,
    provider: { '@id': CLINIC_ID },
    areaServed: { '@type': 'Place', name: `${clinic.locality}, ${clinic.city}` },
  }
}

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/dr-anandharaj#person`,
    name: clinic.doctor.name,
    jobTitle: clinic.doctor.title,
    honorificPrefix: 'Dr.',
    hasCredential: { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: 'Bachelor of Physiotherapy (BPT)' },
    worksFor: { '@id': CLINIC_ID },
    url: `${SITE_URL}/dr-anandharaj`,
    ...(clinic.doctor.photo ? { image: `${SITE_URL}${clinic.doctor.photo}` } : {}),
  }
}
