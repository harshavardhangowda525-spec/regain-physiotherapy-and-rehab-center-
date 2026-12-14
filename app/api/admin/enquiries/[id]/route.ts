import { NextResponse } from 'next/server'
import { STATUSES, getStore, type Status } from '@/lib/db'
import { requireAdmin, sameOrigin } from '@/lib/admin-guard'
import { cleanText } from '@/lib/validation'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const UUID = /^[0-9a-f-]{36}$/i

async function guard(req: Request, id: string) {
  if (!sameOrigin(req)) return NextResponse.json({ ok: false, error: 'Request not allowed.' }, { status: 403 })
  if (!(await requireAdmin())) return NextResponse.json({ ok: false, error: 'Please sign in again.' }, { status: 401 })
  if (!UUID.test(id)) return NextResponse.json({ ok: false, error: 'Not found.' }, { status: 404 })
  if (!getStore()) return NextResponse.json({ ok: false, error: 'Database not configured.' }, { status: 503 })
  return null
}

export async function PATCH(req: Request, ctx: RouteContext<'/api/admin/enquiries/[id]'>) {
  const { id } = await ctx.params
  const blocked = await guard(req, id)
  if (blocked) return blocked
  let body: { status?: unknown; staffNote?: unknown } = {}
  try {
    body = await req.json()
  } catch {}
  const patch: { status?: Status; staffNote?: string } = {}
  if (body.status !== undefined) {
    if (!STATUSES.includes(body.status as Status)) return NextResponse.json({ ok: false, error: 'Invalid status.' }, { status: 422 })
    patch.status = body.status as Status
  }
  if (body.staffNote !== undefined) patch.staffNote = cleanText(body.staffNote, 1000, true)
  const ok = await getStore()!.update(id, patch)
  return NextResponse.json({ ok }, { status: ok ? 200 : 404 })
}

export async function DELETE(req: Request, ctx: RouteContext<'/api/admin/enquiries/[id]'>) {
  const { id } = await ctx.params
  const blocked = await guard(req, id)
  if (blocked) return blocked
  const ok = await getStore()!.remove(id)
  return NextResponse.json({ ok }, { status: ok ? 200 : 404 })
}
