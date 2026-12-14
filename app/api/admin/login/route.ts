import { NextResponse } from 'next/server'
import { getStore } from '@/lib/db'
import { sameOrigin } from '@/lib/admin-guard'
import { safeEqual, verifyPassword } from '@/lib/password'
import { SESSION_COOKIE, SESSION_HOURS, clientIp, hashIp, sessionSecret, signSession } from '@/lib/session'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const MAX_FAILURES = 5
const WINDOW_MIN = 15

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ ok: false, error: 'Request not allowed.' }, { status: 403 })
  const secret = sessionSecret()
  const username = process.env.ADMIN_USERNAME
  const hash = process.env.ADMIN_PASSWORD_HASH
  const store = getStore()
  if (!secret || !username || !hash || !store)
    return NextResponse.json({ ok: false, error: 'Admin access is not configured yet. See docs/DEPLOYMENT.md.' }, { status: 503 })

  const ipHash = await hashIp(clientIp(req.headers))
  if ((await store.countLoginFailures(ipHash, WINDOW_MIN)) >= MAX_FAILURES)
    return NextResponse.json({ ok: false, error: `Too many attempts. Try again in ${WINDOW_MIN} minutes.` }, { status: 429 })

  let body: { username?: unknown; password?: unknown } = {}
  try {
    body = await req.json()
  } catch {}
  const u = typeof body.username === 'string' ? body.username.slice(0, 100) : ''
  const p = typeof body.password === 'string' ? body.password.slice(0, 200) : ''
  const ok = safeEqual(u, username) && verifyPassword(p, hash)
  if (!ok) {
    await store.recordLoginFailure(ipHash)
    return NextResponse.json({ ok: false, error: 'Incorrect username or password.' }, { status: 401 })
  }

  const res = NextResponse.json({ ok: true })
  res.cookies.set(SESSION_COOKIE, await signSession(u, secret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: SESSION_HOURS * 3600,
  })
  return res
}
