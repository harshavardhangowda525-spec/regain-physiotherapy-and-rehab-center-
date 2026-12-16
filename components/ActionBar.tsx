'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { clinic, whatsappHref } from '@/lib/site'
import { Calendar, Phone, WhatsApp } from './Icons'

/** Floating mobile action bar — hidden on wider screens and while typing or when a dialog is open. */
export function ActionBar() {
  const home = usePathname() === '/'
  return (
    <nav className="actionBar" aria-label="Quick contact">
      <Link className="p" href={home ? '#book' : '/appointment'} data-track="appointment_cta_click" data-loc="mobile_bar">
        <Calendar size={18} /> Book Visit
      </Link>
      <a href={clinic.telHref} data-track="phone_click" data-loc="mobile_bar">
        <Phone size={20} /> Call
      </a>
      <a className="w" href={whatsappHref()} target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="mobile_bar">
        <WhatsApp size={20} /> WhatsApp
      </a>
    </nav>
  )
}
