import type { Metadata } from 'next'
import { clinic } from '@/lib/site'
import { PageBanner } from '@/components/Sections'

export const metadata: Metadata = {
  title: 'Privacy Policy | Regain Physiotherapy & Rehab',
  description: `How ${clinic.name} collects, uses and protects information submitted through this website.`,
  alternates: { canonical: '/privacy' },
  openGraph: { url: '/privacy', title: 'Privacy Policy | Regain Physiotherapy & Rehab' },
}

const retention = Number(process.env.ENQUIRY_RETENTION_DAYS) || 365

export default function PrivacyPage() {
  return (
    <>
      <PageBanner kicker="Your information" title={<>Privacy <em>policy</em></>} crumbs={[{ name: 'Privacy', path: '/privacy' }]} />
      <section className="blockpad">
        <div className="wrap prosePage">
          <p className="lead">This policy explains how {clinic.name} (“the clinic”) handles information submitted through this website. Last updated: December 2026.</p>

          <h3>What we collect</h3>
          <p>When you send an appointment enquiry we collect: the patient’s name, a mobile number, your preferred date and time, the service you selected, an optional message and your consent to be contacted. Please do not include medical records or detailed health information in the message.</p>

          <h3>Why we use it</h3>
          <p>Only to contact you about your appointment enquiry and to arrange your visit. We do not sell your information or use it for advertising.</p>

          <h3>How it is stored</h3>
          <ul>
            <li>Enquiries are sent over an encrypted (HTTPS) connection and stored in a secured database that is not publicly accessible.</li>
            <li>Only authorised clinic staff can view enquiries, through a password-protected administration area.</li>
            <li>To prevent spam we keep a one-way, non-reversible fingerprint of the connection used to submit the form — not your IP address itself.</li>
            <li>Enquiries are deleted automatically after {retention} days, or sooner on request.</li>
          </ul>

          <h3 id="analytics">Analytics and cookies</h3>
          <p>If you choose “Accept” on the analytics banner, the website uses Google Analytics 4 to measure anonymous usage — for example, which pages are visited and whether an enquiry was sent. Your name, phone number, message, appointment details and any health information are never sent to Google Analytics. If you decline, analytics is not loaded. You can change your choice at any time with “Cookie preferences” at the bottom of each page.</p>

          <h3>Maps, WhatsApp and phone</h3>
          <p>The map loads from Google only when you choose “Show map”. WhatsApp and phone links open those services on your device; messages sent through them are handled under their own privacy terms.</p>

          <h3>Hosting</h3>
          <p>The website is hosted on Vercel, which may process technical connection information (such as IP address) to deliver and secure the site.</p>

          <h3>Your choices</h3>
          <p>You can ask the clinic to access, correct or delete your enquiry by calling <a className="link" href={clinic.telHref}>{clinic.phoneDisplay}</a> or visiting us at {clinic.fullAddress}.</p>
        </div>
      </section>
    </>
  )
}
