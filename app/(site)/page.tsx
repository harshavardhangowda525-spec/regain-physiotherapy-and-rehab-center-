import Link from 'next/link'
import type { Metadata } from 'next'
import { clinic, maps, whatsappHref } from '@/lib/site'
import { services } from '@/lib/services'
import { faqs } from '@/lib/faqs'
import { gallery } from '@/lib/gallery'
import { MotionArt } from '@/components/MotionArt'
import { ServiceGrid } from '@/components/ServiceGrid'
import { AppointmentForm } from '@/components/AppointmentForm'
import { Gallery } from '@/components/Gallery'
import { CtaBand, FaqList, LocationSection, ProfileSection, ReviewsSection, WhySection } from '@/components/Sections'
import { Award, Calendar, Clock, Heart, MapPin, Navigation, Phone, Shield, WhatsApp } from '@/components/Icons'

export const metadata: Metadata = {
  title: 'Physiotherapy in Parappana Agrahara | Regain Physiotherapy & Rehab',
  alternates: { canonical: '/' },
}

export default function HomePage() {
  const ribbon = [...services.map((s) => s.name), 'Personalised rehabilitation', `Open ${clinic.hours.display}`]
  return (
    <>
      {/* 1–2 · Appointment-focused hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap heroGrid">
          <div>
            <a className="place" href={maps.directions} target="_blank" rel="noopener" data-track="directions_click" data-loc="hero_pill">
              <span className="dot" aria-hidden /> {clinic.locality}, {clinic.cityAlt}
            </a>
            <h1 id="hero-title" className="heroTitle">
              <span>Expert Physiotherapy </span>
              <span>in <em className="gradText">Parappana Agrahara</em>, </span>
              <span>Bangalore</span>
            </h1>
            <p className="heroLead">
              Personalised physiotherapy and rehabilitation care to help you manage pain, improve mobility and support your recovery. Consult {clinic.doctor.name} at {clinic.name}.
            </p>
            <div className="heroCtas">
              <Link className="btn primary magnetic" href="/appointment" data-track="appointment_cta_click" data-loc="hero">
                <Calendar size={20} /> Book an Appointment
              </Link>
            </div>
            <div className="quickRow">
              <a className="quick" href={clinic.telHref} data-track="phone_click" data-loc="hero"><Phone size={18} /> Call the Clinic</a>
              <a className="quick wa" href={whatsappHref()} target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="hero"><WhatsApp size={18} /> Chat on WhatsApp</a>
              <a className="quick" href={maps.directions} target="_blank" rel="noopener" data-track="directions_click" data-loc="hero"><Navigation size={18} /> Get Directions</a>
            </div>
            <ul className="facts" aria-label="Clinic information">
              <li className="fact"><MapPin /><div><b>Sai Sree Layout</b><span>{clinic.locality}, {clinic.city}</span></div></li>
              <li className="fact"><Clock /><div><b>{clinic.hours.display}</b><span>Clinic timings</span></div></li>
              <li className="fact"><Calendar /><div><b>By appointment</b><span>Enquire online, call or WhatsApp</span></div></li>
            </ul>
          </div>

          <div className="stage">
            <div className="halo" aria-hidden />
            <div className="canvas" aria-hidden>
              <MotionArt />
            </div>
            <div className="chip doctor" aria-hidden>
              <span className="mono">A</span>
              <span>{clinic.doctor.name}<small>{clinic.doctor.qualification} · Physiotherapist</small></span>
            </div>
            <div className="chip hours" aria-hidden>
              <span className="live" />
              <span>{clinic.hours.display}<small>Clinic timings</small></span>
            </div>
            <Link className="chip book" href="/appointment" data-track="appointment_cta_click" data-loc="hero_card">
              <span className="ico"><Calendar size={20} /></span>
              <span>Appointment enquiry<small>Choose your preferred time</small></span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3 · Clinic information & trust indicators */}
      <section className="strip" aria-label="Clinic highlights">
        <div className="wrap stripGrid">
          <div className="stripItem"><Award /><div><b>Qualified physiotherapist</b><span>{clinic.doctor.name}, {clinic.doctor.qualification}</span></div></div>
          <div className="stripItem"><Heart /><div><b>Personalised care</b><span>Plans built around your goals</span></div></div>
          <div className="stripItem"><MapPin /><div><b>Easy to reach</b><span><a href={maps.directions} target="_blank" rel="noopener" data-track="directions_click" data-loc="strip">1st Main Road, Sai Sree Layout</a></span></div></div>
          <div className="stripItem"><Shield /><div><b>Privacy respected</b><span>Requests go straight to the clinic</span></div></div>
        </div>
      </section>

      <div className="ribbon" aria-hidden>
        <div className="ribbonTrack">
          {[0, 1].map((k) => (
            <span key={k}>
              {ribbon.map((r) => (
                <span key={r + k}>
                  <em>{r}</em>
                  <i />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* 4 · Services */}
      <section id="treatments" className="collection blockpad center" aria-labelledby="services-title">
        <div className="wrap">
          <div className="sectionHead" data-reveal>
            <div className="kicker">Physiotherapy &amp; rehab</div>
            <h2 id="services-title">Physiotherapy <em>services</em></h2>
            <p className="lead" style={{ marginInline: 'auto' }}>Select a treatment for a quick overview, or open the full guide. Every plan is personalised after an assessment.</p>
          </div>
          <ServiceGrid services={services} />
          <Link className="btn secondary" href="/treatments" style={{ marginTop: 40 }}>View all treatments</Link>
        </div>
      </section>

      {/* 5 · Physiotherapist profile */}
      <ProfileSection />

      {/* 6 · Why choose Regain */}
      <WhySection />

      {/* 7 · Clinic photographs — shown only once genuine photos are supplied */}
      {gallery.length > 0 && (
        <section className="blockpad collection center" aria-labelledby="gallery-title">
          <div className="wrap">
            <div className="sectionHead" data-reveal>
              <div className="kicker">Inside Regain</div>
              <h2 id="gallery-title">Our <em>clinic</em></h2>
            </div>
            <Gallery photos={gallery} />
          </div>
        </section>
      )}

      {/* 8 · Google reviews */}
      <ReviewsSection />

      {/* 9 · Appointment booking */}
      <section className="booking blockpad" id="book" aria-labelledby="book-title">
        <div className="wrap bookingGrid">
          <div data-reveal>
            <div className="kicker">Appointments</div>
            <h2 id="book-title">Book your <em>visit</em></h2>
            <p className="lead">Fill in a few details and send them to the clinic on WhatsApp in under a minute. The clinic will reply to confirm your appointment time.</p>
            <div className="contactList">
              <a className="contactRow" href={clinic.telHref} data-track="phone_click" data-loc="booking"><Phone /><span>{clinic.phoneDisplay}<small>Prefer to call? Tap to ring the clinic</small></span></a>
              <a className="contactRow" href={whatsappHref()} target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="booking"><WhatsApp size={22} /><span>Chat on WhatsApp<small>Quick questions welcome</small></span></a>
              <div className="contactRow"><Clock /><span>{clinic.hours.display}<small>Clinic timings</small></span></div>
            </div>
          </div>
          <AppointmentForm location="home_booking" />
        </div>
      </section>

      {/* 10 · FAQs */}
      <FaqList items={faqs.slice(0, 6)} />

      {/* 11 · Map & contact */}
      <LocationSection />

      <CtaBand />
    </>
  )
}
