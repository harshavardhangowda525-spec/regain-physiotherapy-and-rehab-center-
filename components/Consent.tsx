'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { CONSENT_KEY, track, type EventName } from '@/lib/analytics'

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || ''
const OPEN_EVENT = 'regain:consent-open'

function loadGa() {
  if (!GA_ID || document.getElementById('ga4')) return
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' })
  window.gtag('js', new Date())
  window.gtag('config', GA_ID, { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false })
  const s = document.createElement('script')
  s.id = 'ga4'
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(s)
}

/** Delegated click tracking for [data-track] links plus tel:/wa.me/maps links site-wide. */
function onDocClick(e: MouseEvent) {
  const a = (e.target as Element | null)?.closest?.('a,button') as HTMLElement | null
  if (!a) return
  let name = a.dataset.track as EventName | undefined
  const href = a.getAttribute('href') || ''
  if (!name) {
    if (href.startsWith('tel:')) name = 'phone_click'
    else if (href.includes('wa.me/')) name = 'whatsapp_click'
    else if (href.includes('google.com/maps/dir')) name = 'directions_click'
  }
  if (name) track(name, { location: a.dataset.loc || location.pathname.split('/')[1] || 'home', service: a.dataset.service })
}

export function Consent() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    document.addEventListener('click', onDocClick, { capture: true })
    const reopen = () => setShow(true)
    window.addEventListener(OPEN_EVENT, reopen)
    let choice: string | null = null
    try {
      choice = localStorage.getItem(CONSENT_KEY)
    } catch {}
    if (choice === 'granted') loadGa()
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading a browser-only preference after mount
    else if (!choice && GA_ID) setShow(true)
    return () => {
      document.removeEventListener('click', onDocClick, { capture: true })
      window.removeEventListener(OPEN_EVENT, reopen)
    }
  }, [])

  const decide = (granted: boolean) => {
    try {
      localStorage.setItem(CONSENT_KEY, granted ? 'granted' : 'denied')
    } catch {}
    setShow(false)
    if (granted) loadGa()
    else if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'denied' })
  }

  if (!show || !GA_ID) return null
  return (
    <div className="consentBar" role="dialog" aria-live="polite" aria-label="Analytics preferences">
      <p>
        We use Google Analytics to understand which pages help patients — never your name, number or health details.{' '}
        <Link className="link" href="/privacy#analytics">How we use analytics</Link>
      </p>
      <div className="btns">
        <button className="btn sm secondary" onClick={() => decide(false)}>Decline</button>
        <button className="btn sm primary" onClick={() => decide(true)}>Accept</button>
      </div>
    </div>
  )
}

export function ConsentReopen() {
  if (!GA_ID) return null
  return <button onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>Cookie preferences</button>
}

/** Fires a single event when mounted (e.g. service_view on a service page). */
export function TrackOnMount({ name, params }: { name: EventName; params?: Record<string, string> }) {
  useEffect(() => {
    // Consent may be granted moments later on first visit; a short delay lets gtag initialise.
    const t = setTimeout(() => track(name, params), 600)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return null
}
