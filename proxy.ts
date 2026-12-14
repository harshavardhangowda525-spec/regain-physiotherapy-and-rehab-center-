import { NextResponse, type NextRequest } from 'next/server'
import { SESSION_COOKIE, sessionSecret, verifySession } from '@/lib/session'

/** Gate the enquiry management area. Pages and APIs re-check the session server-side too. */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (pathname === '/admin/login' || pathname === '/api/admin/login') return NextResponse.next()
  const session = await verifySession(request.cookies.get(SESSION_COOKIE)?.value, sessionSecret())
  if (session) return NextResponse.next()
  if (pathname.startsWith('/api/')) return NextResponse.json({ ok: false, error: 'Please sign in.' }, { status: 401 })
  const url = request.nextUrl.clone()
  url.pathname = '/admin/login'
  url.search = ''
  return NextResponse.redirect(url)
}

export const config = { matcher: ['/admin/:path*', '/api/admin/:path*'] }
