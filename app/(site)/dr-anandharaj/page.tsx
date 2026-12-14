import Link from 'next/link'
import type { Metadata } from 'next'
import { clinic } from '@/lib/site'
import { services } from '@/lib/services'
import { personSchema } from '@/lib/schema'
import { JsonLd } from '@/components/JsonLd'
import { ContactButtons, CtaBand, DoctorPortrait, PageBanner } from '@/components/Sections'
import { Award, MapPin } from '@/components/Icons'

export const metadata: Metadata = {
  title: `${clinic.doctor.name}, BPT — Physiotherapist in Parappana Agrahara | Regain`,
  description: `${clinic.doctor.name} (BPT) is the physiotherapist at ${clinic.name}, Parappana Agrahara, Bangalore. Book a physiotherapy consultation.`,
  alternates: { canonical: '/dr-anandharaj' },
  openGraph: { url: '/dr-anandharaj', type: 'profile', title: `${clinic.doctor.name}, BPT — Physiotherapist | Regain` },
}

export default function DoctorPage() {
  const d = clinic.doctor
  return (
    <>
      <JsonLd data={personSchema()} />
      <PageBanner kicker="Our physiotherapist" title={<>{d.name}, <em>{d.qualification}</em></>} crumbs={[{ name: d.name, path: '/dr-anandharaj' }]} />
      <section className="profileSection blockpad">
        <div className="wrap profileGrid">
          <DoctorPortrait />
          <div>
            <div className="profileMeta" style={{ marginTop: 0 }}>
              <span className="badge"><Award size={16} /> {d.qualification} — Bachelor of Physiotherapy</span>
              <span className="badge"><MapPin size={16} /> {clinic.name}</span>
            </div>
            <h2>A patient-centred <em>approach</em></h2>
            <p className="lead">
              {d.name} is the physiotherapist at {clinic.name} in {clinic.locality}, {clinic.city}. Consultations focus on understanding what you want to get back to, assessing how you move and agreeing a plan you understand.
            </p>
            <ul className="checkList" style={{ marginTop: 18 }}>
              <li>Time to listen to your concerns and goals</li>
              <li>Clear explanations of the assessment and plan</li>
              <li>Exercises and advice that fit your daily routine</li>
              <li>Progress reviewed at each visit</li>
            </ul>
            <h3 style={{ marginTop: 28 }}>Services at the clinic</h3>
            <p style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 14px' }}>
              {services.map((s) => (
                <Link key={s.slug} className="link" href={`/treatments/${s.slug}`}>{s.name}</Link>
              ))}
            </p>
            <ContactButtons loc="doctor_profile" />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
