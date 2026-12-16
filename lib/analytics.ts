'use client'
/**
 * Privacy-safe GA4 event helper.
 * - Nothing is sent unless the visitor has accepted analytics.
 * - Only whitelisted, non-identifying parameters are forwarded — never names,
 *   phone numbers, messages, dates of appointments or health details.
 */

export type EventName =
  | 'generate_lead'
  | 'appointment_cta_click'
  | 'whatsapp_click'
  | 'phone_click'
  | 'directions_click'
  | 'service_view'
  | 'appointment_form_start'
  | 'review_click'

const ALLOWED = new Set(['location', 'service', 'view_type', 'form_location'])

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
}

export const CONSENT_KEY = 'regain-analytics-consent'
export const consentGranted = () => {
  try {
    return localStorage.getItem(CONSENT_KEY) === 'granted'
  } catch {
    return false
  }
}

export function track(name: EventName, params: Record<string, string | undefined> = {}) {
  if (typeof window === 'undefined' || !window.gtag || !consentGranted()) return
  const safe: Record<string, string> = {}
  for (const [k, v] of Object.entries(params)) {
    if (!ALLOWED.has(k) || typeof v !== 'string') continue
    // Defensive: drop anything that looks like a phone number or is overly long.
    if (/\d{6,}/.test(v) || v.length > 60) continue
    safe[k] = v
  }
  window.gtag('event', name, safe)
}

/** Fires generate_lead (WhatsApp hand-off) at most once per distinct request, so repeat taps are not double-counted. */
export function trackLeadOnce(requestKey: string, params: Record<string, string>) {
  try {
    const key = `regain-lead-${requestKey}`
    if (sessionStorage.getItem(key)) return
    sessionStorage.setItem(key, '1')
  } catch {}
  track('generate_lead', params)
}
