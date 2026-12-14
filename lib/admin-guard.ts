import { cookies } from 'next/headers'
import { SESSION_COOKIE, sessionSecret, verifySession } from './session'

/** Server-side session check for admin pages and APIs (defence in depth beyond proxy.ts). */
export async function requireAdmin() {
  const jar = await cookies()
  return verifySession(jar.get(SESSION_COOKIE)?.value, sessionSecret())
}

/** Rejects cross-site state-changing requests (CSRF) — SameSite=Strict cookies plus an Origin check. */
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get('origin')
  const host = req.headers.get('x-forwarded-host') || req.headers.get('host')
  if (!origin || !host) return false
  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}
