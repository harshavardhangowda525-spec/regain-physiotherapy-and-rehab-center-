import Link from 'next/link'
import { clinic, maps, whatsappHref } from '@/lib/site'
import { services } from '@/lib/services'
import { LogoMark } from './Logo'
import { ConsentReopen } from './Consent'

export function Footer() {
  return (
    <footer className="siteFooter">
      <div className="wrap">
        <div className="footGrid">
          <div>
            <Link href="/" className="logo" aria-label="Regain Physiotherapy & Rehab — home">
              <LogoMark size={46} priority={false} />
              <span>
                Regain<small>Physiotherapy &amp; Rehab</small>
              </span>
            </Link>
            <p style={{ marginTop: 18, maxWidth: 340 }}>
              Personalised physiotherapy and rehabilitation in {clinic.locality}, {clinic.cityAlt}. Consult {clinic.doctor.name}, {clinic.doctor.qualification}.
            </p>
          </div>
          <div>
            <h2>Treatments</h2>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/treatments/${s.slug}`}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Clinic</h2>
            <ul>
              <li><Link href="/about">About Regain</Link></li>
              <li><Link href="/dr-anandharaj">{clinic.doctor.name}</Link></li>
              <li><Link href="/first-visit">Your first visit</Link></li>
              <li><Link href="/faqs">FAQs</Link></li>
              <li><Link href="/appointment">Book an appointment</Link></li>
              <li><Link href="/privacy">Privacy policy</Link></li>
            </ul>
          </div>
          <div>
            <h2>Visit us</h2>
            <address style={{ fontStyle: 'normal' }}>
              <p>{clinic.fullAddress}</p>
              <ul style={{ marginTop: 14 }}>
                <li><a href={clinic.telHref} data-track="phone_click" data-loc="footer">{clinic.phoneDisplay}</a></li>
                <li><a href={whatsappHref()} target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="footer">WhatsApp the clinic</a></li>
                <li><a href={maps.directions} target="_blank" rel="noopener" data-track="directions_click" data-loc="footer">Get directions</a></li>
                {clinic.hours.rows.map((r) => <li key={r.days}>{r.days}: {r.time}</li>)}
              </ul>
            </address>
          </div>
        </div>
        <div className="footBottom">
          <span>© {new Date().getFullYear()} {clinic.name}. All rights reserved.</span>
          <span>
            <ConsentReopen /> · Website by {clinic.agency.name}
          </span>
        </div>
      </div>
    </footer>
  )
}
