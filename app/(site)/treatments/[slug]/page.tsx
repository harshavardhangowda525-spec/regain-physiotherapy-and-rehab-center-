import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getService, services } from '@/lib/services'
import { clinic, maps, whatsappHref } from '@/lib/site'
import { serviceSchema } from '@/lib/schema'
import { JsonLd } from '@/components/JsonLd'
import { ServiceVisual } from '@/components/ServiceVisual'
import { TrackOnMount } from '@/components/Consent'
import { CtaBand, FaqList, PageBanner } from '@/components/Sections'
import { Arrow, Calendar, Clock, MapPin, Navigation, Phone, WhatsApp } from '@/components/Icons'

export const dynamicParams = false

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: PageProps<'/treatments/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const s = getService(slug)
  if (!s) return {}
  return {
    title: s.seoTitle,
    description: s.seoDescription,
    alternates: { canonical: `/treatments/${s.slug}` },
    openGraph: { url: `/treatments/${s.slug}`, title: s.seoTitle, description: s.seoDescription },
  }
}

export default async function ServicePage({ params }: PageProps<'/treatments/[slug]'>) {
  const { slug } = await params
  const s = getService(slug)
  if (!s) notFound()
  const related = s.related.map(getService).filter(Boolean) as NonNullable<ReturnType<typeof getService>>[]

  return (
    <>
      <JsonLd data={serviceSchema(s)} />
      <TrackOnMount name="service_view" params={{ service: s.slug, view_type: 'page' }} />
      <PageBanner
        kicker={s.name}
        title={s.heading}
        lead={s.summary}
        crumbs={[
          { name: 'Treatments', path: '/treatments' },
          { name: s.name, path: `/treatments/${s.slug}` },
        ]}
      />

      <section className="blockpad">
        <div className="wrap serviceLayout">
          <article className="prose">
            <div className={`serviceArtHero${s.photo ? ' photo' : ''}`} aria-hidden={!s.photo || undefined}>
              <ServiceVisual service={s} sizes="(max-width: 1020px) 92vw, 720px" priority />
            </div>
            <h2>About this <em>service</em></h2>
            <p>{s.intro}</p>

            <div className="twoCol">
              <div className="panel" data-reveal>
                <h3>Conditions commonly addressed</h3>
                <ul className="checkList">{s.conditions.map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
              <div className="panel" data-reveal>
                <h3>Who may benefit</h3>
                <ul className="checkList">{s.whoMayBenefit.map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
            </div>

            {s.slug === 'home-care-physiotherapy' && (
              <div className="panel homeAreas" data-reveal>
                <h3 style={{ display: 'flex', gap: 8, alignItems: 'center' }}><MapPin size={18} /> Home visit areas</h3>
                <ul className="areaChips">{clinic.homeVisitAreas.map((a) => <li key={a}>{a}</li>)}</ul>
                <p>The consultation at home is free; treatment after the consultation is charged. Call <a href={clinic.telHref} data-track="phone_click" data-loc="home_areas">{clinic.phoneDisplay}</a> or <a href={whatsappHref('Hello, I would like to ask about a home physiotherapy visit.')} target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="home_areas">WhatsApp the clinic</a> to arrange a visit.</p>
              </div>
            )}

            <h2>Our general <em>approach</em></h2>
            <ol className="steps">{s.approach.map((a) => <li key={a}>{a}</li>)}</ol>

            <h2>What to expect at your <em>consultation</em></h2>
            <ul className="checkList">{s.expect.map((a) => <li key={a}>{a}</li>)}</ul>

            <p className="disclaimer">
              This page offers general information and is not a diagnosis. Treatment is planned individually after assessment by a physiotherapist. Please confirm availability and suitability with the clinic.
            </p>
          </article>

          <aside className="aside" aria-label="Book this treatment">
            <div className="asideCard">
              <h2 style={{ fontSize: '1.6rem', margin: '0 0 8px' }}>Book {s.name.toLowerCase()}</h2>
              <p>Consult {clinic.doctor.name}, {clinic.doctor.qualification}, at {clinic.name}.</p>
              <Link className="btn white" href={`/appointment?service=${s.slug}`} data-track="appointment_cta_click" data-loc="service_page" data-service={s.slug}>
                <Calendar size={18} /> Book an Appointment
              </Link>
              <a className="btn ghostLight" href={whatsappHref()} target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="service_page" data-service={s.slug}>
                <WhatsApp size={18} /> Chat on WhatsApp
              </a>
              <a className="btn ghostLight" href={clinic.telHref} data-track="phone_click" data-loc="service_page" data-service={s.slug}>
                <Phone size={18} /> {clinic.phoneDisplay}
              </a>
            </div>
            <div className="panel">
              <h3 style={{ display: 'flex', gap: 8, alignItems: 'center' }}><MapPin size={18} /> Clinic location</h3>
              <p style={{ fontSize: '.95rem' }}>{clinic.fullAddress}</p>
              <p style={{ fontSize: '.95rem', display: 'flex', gap: 8, alignItems: 'center', marginTop: 8 }}><Clock size={16} /> {clinic.hours.display}</p>
              <a className="link" href={maps.directions} target="_blank" rel="noopener" data-track="directions_click" data-loc="service_page" style={{ display: 'inline-flex', gap: 6, alignItems: 'center', marginTop: 10 }}>
                <Navigation size={16} /> Get directions
              </a>
            </div>
            <div>
              <h3>Related services</h3>
              <div className="relatedList">
                {related.map((r) => (
                  <Link key={r.slug} href={`/treatments/${r.slug}`}>{r.name} <Arrow size={18} /></Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <FaqList items={s.faqs} title={<>{s.name}: <em>questions</em></>} id="service-faq" />
      <CtaBand />
    </>
  )
}
