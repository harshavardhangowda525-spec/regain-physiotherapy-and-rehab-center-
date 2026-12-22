import type { Metadata } from 'next'
import { clinic, maps, whatsappHref } from '@/lib/site'
import { BookingCard } from '@/components/BookingCard'
import { PageBanner } from '@/components/Sections'
import { Clock, MapPin, Navigation, Phone, WhatsApp } from '@/components/Icons'

export const metadata: Metadata = {
  title: 'Book a Physiotherapy Appointment | Regain, Parappana Agrahara',
  description: `${clinic.offer}. Request a physiotherapy appointment with ${clinic.doctor.name} at ${clinic.name}, Parappana Agrahara, Bangalore. Choose a day and time and send it on WhatsApp — the clinic will reply to confirm.`,
  alternates: { canonical: '/appointment' },
  openGraph: { url: '/appointment', title: 'Book a Physiotherapy Appointment | Regain Physiotherapy & Rehab' },
}

export default function AppointmentPage() {
  return (
    <>
      <PageBanner kicker="Appointments" title={<>Book an <em>appointment</em></>} lead={`${clinic.offer} at ${clinic.name}. Pick a treatment, day and time — WhatsApp opens with your request ready to send, and the clinic replies to confirm.`} crumbs={[{ name: 'Book an appointment', path: '/appointment' }]} />
      <section className="booking blockpad" style={{ paddingTop: 40 }}>
        <div className="wrap bookingGrid">
          <div className="bookWrap" id="book">
            <BookingCard location="appointment_page" />
          </div>
          <div className="bookingSide">
            <div className="kicker">{clinic.locality}</div>
            <h2 style={{ fontSize: 'clamp(1.8rem,2.6vw,2.4rem)' }}>Prefer to <em>talk?</em></h2>
            <p>Call or WhatsApp the clinic and we’ll help you find a suitable time.</p>
            <div className="contactList">
              <a className="contactRow" href={clinic.telHref} data-track="phone_click" data-loc="appointment_page"><Phone /><span>{clinic.phoneDisplay}<small>Call the clinic</small></span></a>
              <a className="contactRow" href={whatsappHref()} target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="appointment_page"><WhatsApp size={22} /><span>Chat on WhatsApp<small>{clinic.phoneDisplay}</small></span></a>
              <a className="contactRow" href={maps.directions} target="_blank" rel="noopener" data-track="directions_click" data-loc="appointment_page"><Navigation /><span>Get directions<small>Opens Google Maps</small></span></a>
              <div className="contactRow"><MapPin /><span>{clinic.fullAddress}</span></div>
              <div className="contactRow"><Clock /><span>{clinic.hours.rows.map((r) => <span key={r.days} style={{ display: 'block' }}>{r.days}: {r.time}</span>)}<small>Clinic timings · open 7 days</small></span></div>
            </div>
            <p className="note" style={{ marginTop: 18 }}>Your appointment is confirmed only when the clinic replies to you.</p>
          </div>
        </div>
      </section>
    </>
  )
}
