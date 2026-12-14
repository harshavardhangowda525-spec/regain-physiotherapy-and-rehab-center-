import Link from 'next/link'
import { clinic, whatsappHref } from '@/lib/site'
import { Calendar, Phone, WhatsApp } from './Icons'

/** Persistent mobile action bar — hidden on wider screens, hides while typing in forms or when a dialog is open. */
export function ActionBar() {
  return (
    <nav className="actionBar" aria-label="Quick contact">
      <Link className="primary" href="/appointment" data-track="appointment_cta_click" data-loc="mobile_bar">
        <Calendar size={18} /> Book Appointment
      </Link>
      <a className="alt" href={clinic.telHref} data-track="phone_click" data-loc="mobile_bar">
        <Phone size={18} /> Call
      </a>
      <a className="alt wa" href={whatsappHref()} target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="mobile_bar">
        <WhatsApp size={18} /> WhatsApp
      </a>
    </nav>
  )
}
