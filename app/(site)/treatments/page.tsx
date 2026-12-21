import type { Metadata } from 'next'
import { services } from '@/lib/services'
import { clinic } from '@/lib/site'
import { ServiceGrid } from '@/components/ServiceGrid'
import { CtaBand, PageBanner } from '@/components/Sections'

export const metadata: Metadata = {
  title: 'Physiotherapy Treatments in Parappana Agrahara | Regain Physiotherapy & Rehab',
  description: `Explore physiotherapy and rehabilitation services at ${clinic.name}, Parappana Agrahara, Bangalore — joint pain, post surgical rehab, sports injury, neuro, paediatric, geriatric, muscular and home care physiotherapy.`,
  alternates: { canonical: '/treatments' },
  openGraph: { url: '/treatments', title: 'Physiotherapy Treatments | Regain Physiotherapy & Rehab' },
}

export default function TreatmentsPage() {
  return (
    <>
      <PageBanner
        kicker="Physiotherapy & rehab"
        title={<>Physiotherapy treatments in <em>Parappana Agrahara</em></>}
        lead="Choose a treatment to see what an assessment could cover and what to expect at your visit."
        crumbs={[{ name: 'Treatments', path: '/treatments' }]}
      />
      <section className="services blockpad" aria-labelledby="all-treatments" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <h2 id="all-treatments" className="sr-only">All treatments</h2>
          <ServiceGrid services={services} />
          <p className="note center" style={{ marginTop: 32 }}>Not sure which applies to you? Choose “Not sure / general” when you book and Dr. Anandharaj will advise at your assessment.</p>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
