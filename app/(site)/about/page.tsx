import type { Metadata } from 'next'
import { clinic } from '@/lib/site'
import { CtaBand, PageBanner, ProfileSection, WhySection } from '@/components/Sections'

export const metadata: Metadata = {
  title: 'About Regain Physiotherapy & Rehab | Parappana Agrahara, Bangalore',
  description: `${clinic.name} is a physiotherapy and rehabilitation clinic in Parappana Agrahara, Bangalore, led by ${clinic.doctor.name}, ${clinic.doctor.qualification}, a senior physiotherapist with ${clinic.doctor.experienceYears} years of experience.`,
  alternates: { canonical: '/about' },
  openGraph: { url: '/about', title: 'About Regain Physiotherapy & Rehab' },
}

export default function AboutPage() {
  return (
    <>
      <PageBanner kicker="About Regain" title={<>Movement that <em>matters to you</em></>} crumbs={[{ name: 'About', path: '/about' }]} />
      <section className="blockpad">
        <div className="wrap prosePage" data-reveal>
          <p className="lead">{clinic.doctor.bio}</p>
          <p style={{ marginTop: 16 }}>
            Each visit begins with listening and assessment, followed by a plan that is explained clearly and adapted as you progress. The clinic is open {clinic.hours.display}, so appointments can fit around work and family.
          </p>
        </div>
      </section>
      <ProfileSection tinted showBio={false} />
      <WhySection />
      <CtaBand />
    </>
  )
}
