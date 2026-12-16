'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { clinic, nav } from '@/lib/site'
import { Logo } from './Logo'
import { Calendar, Close, Menu, Phone } from './Icons'

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  // Close the mobile menu on navigation and on Escape.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const isCurrent = (href: string) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/'))

  return (
    <header className="siteHeader">
      <div className="wrap">
        <Logo />
        <nav id="main-nav" className={`mainNav${open ? ' open' : ''}`} aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={isCurrent(n.href) ? 'page' : undefined} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="headerActions">
          <a className="headerCall" href={clinic.telHref} data-track="phone_click" data-loc="header" aria-label={`Call the clinic on ${clinic.phoneDisplay}`}>
            <Phone size={18} />
            <span>{clinic.phoneDisplay}</span>
          </a>
          <Link className="btn primary magnetic" href={pathname === '/' ? '#book' : '/appointment'} data-track="appointment_cta_click" data-loc="header">
            <Calendar size={18} />
            Book Appointment
          </Link>
          <button className="menuBtn" aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>
      <div className="progress" aria-hidden />
    </header>
  )
}
