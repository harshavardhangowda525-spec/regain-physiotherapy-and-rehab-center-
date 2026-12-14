import { NextResponse } from 'next/server'
import { getStore } from '@/lib/db'
import { clientIp, hashIp } from '@/lib/session'
import { normalisePhone, parseEnquiry, validateEnquiry } from '@/lib/validation'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const MAX_BODY_BYTES = 4_096
const MIN_FILL_MS = 2_500 // humans take longer than this to fill the form
const HOURLY_LIMIT_PER_IP = 5
const DUPLICATE_WINDOW_MIN = 30
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

/* Per-instance burst limiter (first line of defence; the database check is authoritative). */
const burst = new Map<string, number[]>()
function burstLimited(key: string) {
  const now = Date.now()
  const hits = (burst.get(key) || []).filter((t) => now - t < 60_000)
  hits.push(now)
  burst.set(key, hits)
  if (burst.size > 5_000) burst.clear()
  return hits.length > 4
}

const fail = (status: number, error: string, fields?: Record<string, string>) =>
  NextResponse.json({ ok: false, error, ...(fields ? { fields } : {}) }, { status })

export async function POST(req: Request) {
  // Same-origin only: blocks cross-site form posting.
  const origin = req.headers.get('origin')
  const host = req.headers.get('x-forwarded-host') || req.headers.get('host')
  if (origin && host && new URL(origin).host !== host) return fail(403, 'Request not allowed.')
  if (!req.headers.get('content-type')?.includes('application/json')) return fail(415, 'Unsupported request.')

  const raw = await req.text()
  if (raw.length > MAX_BODY_BYTES) return fail(413, 'Request too large.')
  let body: Record<string, unknown>
  try {
    body = JSON.parse(raw)
  } catch {
    return fail(400, 'Invalid request.')
  }
  if (!body || typeof body !== 'object') return fail(400, 'Invalid request.')

  // Spam protection: honeypot + minimum completion time.
  if (typeof body.website === 'string' && body.website.trim() !== '') return fail(400, 'Unable to submit this enquiry.')
  if (typeof body.elapsedMs !== 'number' || body.elapsedMs < MIN_FILL_MS) return fail(400, 'Please take a moment to review your details, then submit again.')

  const requestId = typeof body.requestId === 'string' && UUID.test(body.requestId) ? body.requestId : null
  if (!requestId) return fail(400, 'Invalid request. Please refresh the page and try again.')

  const input = parseEnquiry(body)
  const errors = validateEnquiry(input)
  if (Object.keys(errors).length) return fail(422, 'Please correct the highlighted fields.', errors as Record<string, string>)

  const store = getStore()
  if (!store) {
    console.error('[enquiries] DATABASE_URL is not configured; enquiry refused.')
    return fail(503, 'Online enquiries are temporarily unavailable. Please call or WhatsApp the clinic.')
  }

  const ipHash = await hashIp(clientIp(req.headers))
  if (burstLimited(ipHash)) return fail(429, 'Too many attempts. Please wait a minute and try again, or call the clinic.')

  const phone = normalisePhone(input.phone)!
  try {
    if ((await store.countRecentByIp(ipHash, 60)) >= HOURLY_LIMIT_PER_IP)
      return fail(429, 'We have received several enquiries from this connection. Please call or WhatsApp the clinic.')

    // A different submission for the same mobile number and date moments ago: don't store twice.
    if (await store.findRecentDuplicate(phone, input.date, DUPLICATE_WINDOW_MIN, requestId))
      return fail(409, 'We have already received an enquiry for this mobile number and date. The clinic will contact you shortly — or call us if it is urgent.')
    const result = await store.insert({
      id: requestId,
      patientName: input.name,
      phone,
      preferredDate: input.date,
      preferredTime: input.time,
      service: input.service,
      message: input.message,
      ipHash,
      sourcePath: typeof body.sourcePath === 'string' ? body.sourcePath.slice(0, 120).replace(/[^\w\-/]/g, '') : '',
    })

    // Same request re-sent (double tap / retry): it was already accepted — idempotent success.
    if (result === 'exists') return NextResponse.json({ ok: true, id: requestId, duplicate: true }, { status: 200 })
    return NextResponse.json({ ok: true, id: requestId }, { status: 201 })
  } catch (e) {
    // Never log patient details — only the error class.
    console.error('[enquiries] storage error:', e instanceof Error ? e.name + ': ' + e.message.slice(0, 120) : 'unknown')
    return fail(500, 'We could not save your enquiry. Please try again, or call or WhatsApp the clinic.')
  }
}

export async function GET() {
  return fail(405, 'Method not allowed.')
}
