/**
 * Enquiry storage. Server-only.
 *
 * Production: PostgreSQL via DATABASE_URL (required — without it, submissions are
 * refused with a clear message so a patient is never told an unsaved enquiry succeeded).
 * Local development without a database: an in-memory store, clearly logged.
 */
import postgres from 'postgres'

export const STATUSES = ['pending', 'contacted', 'confirmed', 'completed', 'cancelled'] as const
export type Status = (typeof STATUSES)[number]

export type Enquiry = {
  id: string
  createdAt: string
  patientName: string
  phone: string
  preferredDate: string
  preferredTime: string
  service: string
  message: string
  status: Status
  staffNote: string
}

export type NewEnquiry = Omit<Enquiry, 'createdAt' | 'status' | 'staffNote'> & { ipHash: string; sourcePath: string }

export interface Store {
  kind: 'postgres' | 'memory'
  insert(e: NewEnquiry): Promise<'created' | 'exists'>
  countRecentByIp(ipHash: string, minutes: number): Promise<number>
  findRecentDuplicate(phone: string, date: string, minutes: number, excludeId: string): Promise<boolean>
  list(opts: { status?: Status; limit: number }): Promise<Enquiry[]>
  counts(): Promise<Record<Status, number>>
  update(id: string, patch: { status?: Status; staffNote?: string }): Promise<boolean>
  remove(id: string): Promise<boolean>
  purgeOlderThan(days: number): Promise<number>
  countLoginFailures(ipHash: string, minutes: number): Promise<number>
  recordLoginFailure(ipHash: string): Promise<void>
}

/* ───────────────────────── PostgreSQL ───────────────────────── */

type Row = {
  id: string
  created_at: Date
  patient_name: string
  phone: string
  preferred_date: string
  preferred_time: string
  service: string
  message: string
  status: Status
  staff_note: string
}

const toEnquiry = (r: Row): Enquiry => ({
  id: r.id,
  createdAt: new Date(r.created_at).toISOString(),
  patientName: r.patient_name,
  phone: r.phone,
  preferredDate: String(r.preferred_date).slice(0, 10),
  preferredTime: String(r.preferred_time).slice(0, 5),
  service: r.service,
  message: r.message,
  status: r.status,
  staffNote: r.staff_note,
})

function pgStore(url: string): Store {
  const sql = postgres(url, {
    max: 3,
    idle_timeout: 20,
    connect_timeout: 10,
    prepare: false, // compatible with transaction-mode poolers (Neon/Supabase pgbouncer)
    types: { date: { to: 1082, from: [1082], serialize: (x: string) => x, parse: (x: string) => x } },
    ssl: /localhost|127\.0\.0\.1/.test(url) ? false : 'require',
  })
  return {
    kind: 'postgres',
    async insert(e) {
      const rows = await sql`
        INSERT INTO enquiries (id, patient_name, phone, preferred_date, preferred_time, service, message, consent, ip_hash, source_path)
        VALUES (${e.id}, ${e.patientName}, ${e.phone}, ${e.preferredDate}, ${e.preferredTime}, ${e.service}, ${e.message}, true, ${e.ipHash}, ${e.sourcePath})
        ON CONFLICT (id) DO NOTHING
        RETURNING id`
      return rows.length ? 'created' : 'exists'
    },
    async countRecentByIp(ipHash, minutes) {
      const [r] = await sql`SELECT count(*)::int AS n FROM enquiries WHERE ip_hash = ${ipHash} AND created_at > now() - make_interval(mins => ${minutes})`
      return r.n as number
    },
    async findRecentDuplicate(phone, date, minutes, excludeId) {
      const rows = await sql`SELECT 1 FROM enquiries WHERE phone = ${phone} AND preferred_date = ${date} AND id <> ${excludeId} AND created_at > now() - make_interval(mins => ${minutes}) LIMIT 1`
      return rows.length > 0
    },
    async list({ status, limit }) {
      const rows = status
        ? await sql<Row[]>`SELECT * FROM enquiries WHERE status = ${status} ORDER BY created_at DESC LIMIT ${limit}`
        : await sql<Row[]>`SELECT * FROM enquiries ORDER BY created_at DESC LIMIT ${limit}`
      return rows.map(toEnquiry)
    },
    async counts() {
      const rows = await sql<{ status: Status; n: number }[]>`SELECT status, count(*)::int AS n FROM enquiries GROUP BY status`
      const out = Object.fromEntries(STATUSES.map((s) => [s, 0])) as Record<Status, number>
      for (const r of rows) out[r.status] = r.n
      return out
    },
    async update(id, patch) {
      const rows = await sql`
        UPDATE enquiries SET
          status = COALESCE(${patch.status ?? null}, status),
          staff_note = COALESCE(${patch.staffNote ?? null}, staff_note),
          updated_at = now()
        WHERE id = ${id} RETURNING id`
      return rows.length > 0
    },
    async remove(id) {
      const rows = await sql`DELETE FROM enquiries WHERE id = ${id} RETURNING id`
      return rows.length > 0
    },
    async purgeOlderThan(days) {
      const rows = await sql`DELETE FROM enquiries WHERE created_at < now() - make_interval(days => ${days}) RETURNING id`
      await sql`DELETE FROM admin_login_attempts WHERE created_at < now() - interval '1 day'`
      return rows.length
    },
    async countLoginFailures(ipHash, minutes) {
      const [r] = await sql`SELECT count(*)::int AS n FROM admin_login_attempts WHERE ip_hash = ${ipHash} AND created_at > now() - make_interval(mins => ${minutes})`
      return r.n as number
    },
    async recordLoginFailure(ipHash) {
      await sql`INSERT INTO admin_login_attempts (ip_hash) VALUES (${ipHash})`
    },
  }
}

/* ───────────────────── In-memory (development only) ───────────────────── */

function memoryStore(): Store {
  const rows: (Enquiry & { ipHash: string; created: number })[] = []
  const fails: { ipHash: string; at: number }[] = []
  const since = (min: number) => Date.now() - min * 60_000
  return {
    kind: 'memory',
    async insert(e) {
      if (rows.some((r) => r.id === e.id)) return 'exists'
      rows.unshift({ ...e, createdAt: new Date().toISOString(), created: Date.now(), status: 'pending', staffNote: '' })
      return 'created'
    },
    async countRecentByIp(ip, m) {
      return rows.filter((r) => r.ipHash === ip && r.created > since(m)).length
    },
    async findRecentDuplicate(phone, date, m, excludeId) {
      return rows.some((r) => r.phone === phone && r.preferredDate === date && r.id !== excludeId && r.created > since(m))
    },
    async list({ status, limit }) {
      return rows.filter((r) => !status || r.status === status).slice(0, limit)
    },
    async counts() {
      const out = Object.fromEntries(STATUSES.map((s) => [s, 0])) as Record<Status, number>
      for (const r of rows) out[r.status]++
      return out
    },
    async update(id, patch) {
      const r = rows.find((x) => x.id === id)
      if (!r) return false
      if (patch.status) r.status = patch.status
      if (patch.staffNote !== undefined) r.staffNote = patch.staffNote
      return true
    },
    async remove(id) {
      const i = rows.findIndex((x) => x.id === id)
      if (i < 0) return false
      rows.splice(i, 1)
      return true
    },
    async purgeOlderThan(days) {
      const before = rows.length
      for (let i = rows.length - 1; i >= 0; i--) if (rows[i].created < since(days * 1440)) rows.splice(i, 1)
      return before - rows.length
    },
    async countLoginFailures(ip, m) {
      return fails.filter((f) => f.ipHash === ip && f.at > since(m)).length
    },
    async recordLoginFailure(ipHash) {
      fails.push({ ipHash, at: Date.now() })
    },
  }
}

/* ───────────────────────── Resolver ───────────────────────── */

const g = globalThis as unknown as { __regainStore?: Store | null }

/** Returns the configured store, or null when production has no database configured. */
export function getStore(): Store | null {
  if (g.__regainStore !== undefined) return g.__regainStore
  const url = process.env.DATABASE_URL
  if (url) g.__regainStore = pgStore(url)
  else if (process.env.NODE_ENV !== 'production') {
    console.warn('[regain] DATABASE_URL not set — using an in-memory enquiry store (development only).')
    g.__regainStore = memoryStore()
  } else g.__regainStore = null
  return g.__regainStore
}
