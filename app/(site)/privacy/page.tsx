import type { Metadata } from 'next'
import { clinic } from '@/lib/site'
import { PageBanner } from '@/components/Sections'

export const metadata: Metadata = {
  title: 'Privacy Policy | Regain Physiotherapy & Rehab',
  description: `How ${clinic.name} collects, uses and protects information submitted through this website.`,
  alternates: { canonical: '/privacy' },
  openGraph: { url: '/privacy', title: 'Privacy Policy | Regain Physiotherapy & Rehab' },
}

export default function PrivacyPage() {
  return (
    <>
      <PageBanner kicker="Your information" title={<>Privacy <em>policy</em></>} crumbs={[{ name: 'Privacy', path: '/privacy' }]} />
      <section className="blockpad">
        <div className="wrap prosePage">
          <p className="lead">This policy explains how {clinic.name} (“the clinic”) handles information submitted through this website. Last updated: December 2026.</p>

          <h3>Appointment requests</h3>
          <p>The appointment form on this website does not store or send your details anywhere by itself. When you press “Continue on WhatsApp”, your browser opens WhatsApp with a message containing the details you typed (name, mobile number, preferred date and time, service and optional message). Nothing is sent until you press send in WhatsApp, and the message goes directly to the clinic’s WhatsApp number. Please do not include medical records or detailed health information in the message.</p>

          <h3>Why the clinic uses it</h3>
          <p>Only to reply to you about your appointment and to arrange your visit. The clinic does not sell your information or use it for advertising.</p>

          <h3 id="analytics">Analytics and cookies</h3>
          <p>If you choose “Accept” on the analytics banner, the website uses Google Analytics 4 to measure anonymous usage — for example, which pages are visited and whether the appointment form was used. Your name, phone number, message, appointment details and any health information are never sent to Google Analytics. If you decline, analytics is not loaded. You can change your choice at any time with “Cookie preferences” at the bottom of each page.</p>

          <h3>Maps, WhatsApp and phone</h3>
          <p>The map loads from Google only when you choose “Show map”. WhatsApp and phone links open those services on your device; messages sent through them are handled under their own privacy terms.</p>

          <h3>Hosting</h3>
          <p>The website is hosted on Vercel, which may process technical connection information (such as IP address) to deliver and secure the site.</p>

          <h3>Your choices</h3>
          <p>You can ask the clinic to delete your WhatsApp conversation or any details it holds about you by calling <a className="link" href={clinic.telHref}>{clinic.phoneDisplay}</a> or visiting us at {clinic.fullAddress}.</p>
        </div>
      </section>
    </>
  )
}
