/**
 * Signed admin session tokens (HMAC-SHA256 via Web Crypto — works in Node and the proxy).
 * Token format: base64url(JSON payload) + "." + base64url(signature)
 */

export const SESSION_COOKIE = 'regain_admin'
export const SESSION_HOURS = 8

type Payload = { sub: string; role: 'admin'; exp: number }

const enc = new TextEncoder()

const b64url = (buf: ArrayBuffer | Uint8Array) => {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf)
  let s = ''
  for (const b of bytes) s += String.fromCharCode(b)
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}
const fromB64url = (s: string) => {
  const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4))
  return Uint8Array.from(bin, (c) => c.charCodeAt(0))
}

async function key(secret: string) {
  return crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify'])
}

export function sessionSecret(): string | null {
  const s = process.env.SESSION_SECRET
  return s && s.length >= 32 ? s : null
}

export async function signSession(sub: string, secret: string, now = Date.now()): Promise<string> {
  const payload: Payload = { sub, role: 'admin', exp: now + SESSION_HOURS * 3600_000 }
  const body = b64url(enc.encode(JSON.stringify(payload)))
  const sig = await crypto.subtle.sign('HMAC', await key(secret), enc.encode(body))
  return `${body}.${b64url(sig)}`
}

export async function verifySession(token: string | undefined, secret: string | null, now = Date.now()): Promise<Payload | null> {
  if (!token || !secret) return null
  const [body, sig] = token.split('.')
  if (!body || !sig) return null
  try {
    const ok = await crypto.subtle.verify('HMAC', await key(secret), fromB64url(sig), enc.encode(body))
    if (!ok) return null
    const payload = JSON.parse(new TextDecoder().decode(fromB64url(body))) as Payload
    if (payload.role !== 'admin' || typeof payload.exp !== 'number' || payload.exp < now) return null
    return payload
  } catch {
    return null
  }
}

/** SHA-256 of IP + secret: lets us rate-limit without storing raw IP addresses. */
export async function hashIp(ip: string): Promise<string> {
  const salt = process.env.SESSION_SECRET || 'regain-dev-salt'
  const digest = await crypto.subtle.digest('SHA-256', enc.encode(`${salt}:${ip}`))
  return b64url(digest).slice(0, 32)
}

export function clientIp(headers: Headers): string {
  return headers.get('x-real-ip') || headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
}
