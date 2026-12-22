import Link from 'next/link'
import type { Metadata } from 'next'
import { clinic, maps, whatsappHref } from '@/lib/site'
import { services } from '@/lib/services'
import { faqs } from '@/lib/faqs'
import { gallery } from '@/lib/gallery'
import { BookingCard } from '@/components/BookingCard'
import { ServiceGrid } from '@/components/ServiceGrid'
import { Gallery } from '@/components/Gallery'
import { CtaBand, FaqList, LocationSection, ProfileSection, ReviewsSection } from '@/components/Sections'
import { Arrow, Award, Calendar, Chat, Clock, Gift, MapPin, Navigation, Phone, WhatsApp } from '@/components/Icons'

export const metadata: Metadata = {
  title: 'Physiotherapy in Parappana Agrahara | Regain Physiotherapy & Rehab',
  alternates: { canonical: '/' },
}

const STEPS = [
  { icon: Calendar, title: 'Choose a time', text: 'Pick a treatment, a day and a time within clinic hours (open 7 days).' },
  { icon: WhatsApp, title: 'Send on WhatsApp', text: 'Your request opens in WhatsApp, already written. Just press send.' },
  { icon: Chat, title: 'The clinic confirms', text: 'Regain replies to confirm your appointment time. Then you simply come in.' },
]

export default function HomePage() {
  const ribbon = [...services.map((s) => s.name), 'Personalised rehabilitation', 'Open 7 days a week']
  return (
    <>
      {/* Hero: local headline + the booking card as the centre of the page */}
      <section className="hero" aria-labelledby="hero-title">
        <i className="aurora a1" aria-hidden />
        <i className="aurora a2" aria-hidden />
        <i className="dots" aria-hidden />
        <svg className="flowsvg" viewBox="0 0 1440 500" preserveAspectRatio="none" aria-hidden>
          <defs>
            <linearGradient id="heroFlow" x1="0" x2="1">
              <stop offset="0" stopColor="#52c3a5" stopOpacity="0" />
              <stop offset=".5" stopColor="#00786c" />
              <stop offset="1" stopColor="#52c3a5" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 380C240 300 420 460 720 360S1200 220 1440 300" />
          <path d="M0 410C260 330 460 480 740 390S1220 250 1440 330" />
          <path d="M0 440C280 360 500 500 760 420S1240 280 1440 360" />
        </svg>

        <div className="wrap heroGrid">
          <div className="heroText">
            <div className="heroPills">
              <a className="pill offer" href="#book" data-track="appointment_cta_click" data-loc="hero_offer">
                <i aria-hidden><Gift size={14} /></i> {clinic.offer}
              </a>
              <a className="pill" href={maps.directions} target="_blank" rel="noopener" data-track="directions_click" data-loc="hero_pill">
                <i aria-hidden><MapPin size={14} /></i> Physiotherapy clinic in {clinic.locality}
              </a>
            </div>
            <h1 id="hero-title">
              <span className="line"><span>Expert Physiotherapy </span></span>
              <span className="line">
                <span>
                  in{' '}
                  <em>
                    Parappana Agrahara,
                    <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden><path d="M3 14C80 4 200 2 297 10" /></svg>
                  </em>{' '}
                </span>
              </span>
              <span className="line"><span>Bangalore</span></span>
            </h1>
            <p className="lead heroLead">
              Personalised physiotherapy and rehabilitation care to help you manage pain, improve mobility and support your recovery. Consult {clinic.doctor.name} at {clinic.name}.
            </p>
            <div className="quick">
              <a className="btn glass" href={clinic.telHref} data-track="phone_click" data-loc="hero"><Phone size={19} /> Call Clinic</a>
              <a className="btn glass" href={whatsappHref()} target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="hero"><WhatsApp size={19} className="waIc" /> WhatsApp</a>
              <a className="btn glass" href={maps.directions} target="_blank" rel="noopener" data-track="directions_click" data-loc="hero"><Navigation size={19} /> Directions</a>
            </div>
            <ul className="facts" aria-label="Clinic information">
              <li className="fact"><span className="ic"><Award size={19} /></span><div><b>{clinic.doctor.name}, {clinic.doctor.qualification}</b><span>{clinic.doctor.title} · {clinic.doctor.experienceYears} yrs experience</span></div></li>
              <li className="fact"><span className="ic"><Clock size={19} /></span><div><b>Open 7 days</b><span>Mon–Fri 8–10 AM &amp; 2–10 PM · Sat–Sun 9 AM–10 PM</span></div></li>
              <li className="fact addr">
                <a href={maps.directions} target="_blank" rel="noopener" data-track="directions_click" data-loc="hero_fact">
                  <span className="ic"><MapPin size={19} /></span>
                  <div><b>Clinic address</b><span>{clinic.fullAddress}</span></div>
                  <Navigation size={17} className="go" />
                </a>
              </li>
            </ul>
          </div>

          <div className="bookWrap" id="book">
            <BookingCard location="home_hero" />
          </div>
        </div>
      </section>

      <div className="ribbon" aria-hidden>
        <div className="ribbonTrack">
          {[0, 1].map((k) => (
            <span key={k}>
              {ribbon.map((r) => (
                <span key={r + k}>{r}</span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* How booking works */}
      <section className="how blockpad center" aria-labelledby="how-title">
        <div className="wrap">
          <div className="sectionHead" data-reveal>
            <div className="kicker">Booking made simple</div>
            <h2 id="how-title">From search to <em>session</em> in three steps</h2>
          </div>
          <ol className="howGrid">
            {STEPS.map((s, i) => (
              <li className="howCard" key={s.title} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}>
                <span className="num"><s.icon size={32} /><b>{i + 1}</b></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Treatments */}
      <section id="treatments" className="services blockpad" aria-labelledby="services-title">
        <div className="wrap">
          <div className="splitHead">
            <div data-reveal>
              <div className="kicker">Treatments</div>
              <h2 id="services-title">Physiotherapy <em>services</em></h2>
            </div>
            <p className="lead" data-reveal>Every plan starts with an assessment and is built around what you want to do again — walking, working, playing or simply reaching a high shelf.</p>
          </div>
          <ServiceGrid
            services={services}
            cta={
              <div className="svc dark ctaCard" data-reveal>
                <div>
                  <h3>Not sure which treatment you need?</h3>
                  <p>Choose “Not sure / general” when you book. {clinic.doctor.name} will listen, assess how you move and suggest a plan.</p>
                </div>
                <div className="btnRow">
                  <Link className="btn light" href="/appointment" data-track="appointment_cta_click" data-loc="services_general"><Calendar size={18} /> Book an assessment</Link>
                  <Link className="btn ghost" href="/treatments">All treatments <Arrow size={17} /></Link>
                </div>
              </div>
            }
          />
        </div>
      </section>

      {/* Physiotherapist */}
      <ProfileSection />

      {/* Clinic photographs — shown only once genuine photos are supplied */}
      {gallery.length > 0 && (
        <section className="gallerySec blockpad" id="clinic" aria-labelledby="gallery-title">
          <div className="wrap">
            <div className="splitHead" data-reveal>
              <div>
                <div className="kicker">Inside the clinic</div>
                <h2 id="gallery-title">A calm space to <em>recover</em></h2>
              </div>
              <p className="lead">Have a look around before your first visit.</p>
            </div>
            <Gallery photos={gallery} />
          </div>
        </section>
      )}

      {/* Google reviews */}
      <ReviewsSection />

      {/* Address, phone, live timings and map */}
      <LocationSection />

      <FaqList items={faqs.slice(0, 6)} />

      <CtaBand />
    </>
  )
}
