import type { Metadata } from 'next'
import { faqs } from '@/lib/faqs'
import { CtaBand, FaqList, PageBanner } from '@/components/Sections'

export const metadata: Metadata = {
  title: 'Physiotherapy FAQs | Regain Physiotherapy & Rehab, Parappana Agrahara',
  description: 'Answers to common questions about appointments, clinic timings, your first visit and location at Regain Physiotherapy & Rehab, Parappana Agrahara.',
  alternates: { canonical: '/faqs' },
  openGraph: { url: '/faqs', title: 'FAQs | Regain Physiotherapy & Rehab' },
}

export default function FaqsPage() {
  return (
    <>
      <PageBanner kicker="FAQs" title={<>Frequently asked <em>questions</em></>} crumbs={[{ name: 'FAQs', path: '/faqs' }]} />
      <FaqList items={faqs} title={<>Before your <em>visit</em></>} />
      <CtaBand />
    </>
  )
}
