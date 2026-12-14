import type { Metadata } from 'next'
import { clinic } from '@/lib/site'
import { CtaBand, LocationSection, PageBanner } from '@/components/Sections'

export const metadata: Metadata = {
  title: 'Contact & Directions | Regain Physiotherapy & Rehab, Parappana Agrahara',
  description: `Call ${clinic.phoneDisplay}, WhatsApp or get directions to ${clinic.name} at 66, 1st Main Road, Sai Sree Layout, Parappana Agrahara, Bengaluru 560100.`,
  alternates: { canonical: '/contact' },
  openGraph: { url: '/contact', title: 'Contact & Directions | Regain Physiotherapy & Rehab' },
}

export default function ContactPage() {
  return (
    <>
      <PageBanner kicker={clinic.name} title={<>Contact &amp; <em>location</em></>} lead={`${clinic.fullAddress} · ${clinic.hours.display}`} crumbs={[{ name: 'Contact', path: '/contact' }]} />
      <LocationSection />
      <CtaBand />
    </>
  )
}
