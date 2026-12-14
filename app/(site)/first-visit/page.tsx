import type { Metadata } from 'next'
import { clinic } from '@/lib/site'
import { CtaBand, PageBanner } from '@/components/Sections'

export const metadata: Metadata = {
  title: 'Your First Physiotherapy Visit | Regain Physiotherapy & Rehab',
  description: `A simple checklist to prepare for your first physiotherapy visit at ${clinic.name}, Parappana Agrahara, Bangalore.`,
  alternates: { canonical: '/first-visit' },
  openGraph: { url: '/first-visit', title: 'Your First Visit | Regain Physiotherapy & Rehab' },
}

const ITEMS = [
  'Confirm your appointment time with the clinic',
  'Bring any relevant reports, prescriptions or referral notes',
  'Wear comfortable clothing that lets you move freely',
  'Note which everyday movements feel difficult',
  'Write down any questions you would like to ask',
  'Plan to arrive a few minutes early',
]

export default function FirstVisitPage() {
  return (
    <>
      <PageBanner kicker="Planning your visit" title={<>Your first <em>visit</em></>} lead="A short checklist to help you feel prepared." crumbs={[{ name: 'First visit', path: '/first-visit' }]} />
      <section className="blockpad">
        <div className="wrap prosePage">
          <div className="visit" data-reveal>
            <h2 style={{ marginTop: 0 }}>Checklist</h2>
            {ITEMS.map((t) => (
              <label className="checkitem" key={t}>
                <input type="checkbox" />
                <span>{t}</span>
              </label>
            ))}
            <p className="note" style={{ marginTop: 16 }}>Ticks are kept only on this screen and are not sent anywhere.</p>
          </div>
          <h3>Clinic timings</h3>
          <p>{clinic.hours.display}. Call {clinic.phoneDisplay} if you need to change your appointment.</p>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
