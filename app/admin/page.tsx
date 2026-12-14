import Link from 'next/link'
import { redirect } from 'next/navigation'
import { STATUSES, getStore, type Status } from '@/lib/db'
import { requireAdmin } from '@/lib/admin-guard'
import { LogoMark } from '@/components/Logo'
import { EnquiryRow, LogoutButton } from './AdminClient'

export const dynamic = 'force-dynamic'

export default async function AdminPage({ searchParams }: PageProps<'/admin'>) {
  if (!(await requireAdmin())) redirect('/admin/login')
  const sp = await searchParams
  const status = STATUSES.includes(sp.status as Status) ? (sp.status as Status) : undefined
  const store = getStore()

  if (!store) {
    return (
      <main className="wrap" id="main">
        <div className="adminCard loginBox"><h1 style={{ fontSize: '1.6rem' }}>Database not configured</h1><p>Set DATABASE_URL — see docs/DEPLOYMENT.md.</p></div>
      </main>
    )
  }

  // Data-retention control: remove enquiries older than the configured period.
  await store.purgeOlderThan(Number(process.env.ENQUIRY_RETENTION_DAYS) || 365)
  const [rows, counts] = await Promise.all([store.list({ status, limit: 300 }), store.counts()])
  const total = Object.values(counts).reduce((a, b) => a + b, 0)

  return (
    <main className="wrap" id="main" style={{ paddingBottom: 60 }}>
      <div className="adminBar">
        <div style={{ color: 'var(--sea)', display: 'flex', alignItems: 'center', gap: 10, fontWeight: 800, fontSize: '1.3rem' }}>
          <LogoMark size={34} /> Appointment enquiries
        </div>
        <LogoutButton />
      </div>
      {store.kind === 'memory' && <div className="formAlert info">Development mode: enquiries are held in memory and will be lost on restart.</div>}
      <nav className="adminTabs" aria-label="Filter by status">
        <Link href="/admin" aria-current={!status ? 'page' : undefined}>All ({total})</Link>
        {STATUSES.map((s) => (
          <Link key={s} href={`/admin?status=${s}`} aria-current={status === s ? 'page' : undefined} style={{ textTransform: 'capitalize' }}>
            {s} ({counts[s]})
          </Link>
        ))}
      </nav>
      <div className="adminCard" style={{ overflowX: 'auto' }}>
        {rows.length === 0 ? (
          <p style={{ padding: 24 }}>No enquiries {status ? `with status “${status}”` : 'yet'}.</p>
        ) : (
          <table className="adminTable">
            <thead>
              <tr><th>Received</th><th>Patient</th><th>Preferred</th><th>Service &amp; message</th><th>Status</th><th>Staff note</th><th /></tr>
            </thead>
            <tbody>
              {rows.map((r) => <EnquiryRow key={r.id} e={r} />)}
            </tbody>
          </table>
        )}
      </div>
      <p className="note" style={{ marginTop: 14 }}>Enquiries older than {Number(process.env.ENQUIRY_RETENTION_DAYS) || 365} days are deleted automatically. Patient details are confidential — do not export or share outside the clinic.</p>
    </main>
  )
}
