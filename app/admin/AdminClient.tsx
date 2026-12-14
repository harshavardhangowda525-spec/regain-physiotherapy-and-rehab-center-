'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import type { Enquiry, Status } from '@/lib/db'

const STATUSES: Status[] = ['pending', 'contacted', 'confirmed', 'completed', 'cancelled']

export function LogoutButton() {
  const router = useRouter()
  return (
    <button className="btn secondary sm" onClick={async () => { await fetch('/api/admin/logout', { method: 'POST' }); router.replace('/admin/login'); router.refresh() }}>
      Sign out
    </button>
  )
}

const fmtTime = (t: string) => {
  const [h, m] = t.split(':').map(Number)
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
}

export function EnquiryRow({ e }: { e: Enquiry }) {
  const router = useRouter()
  const [status, setStatus] = useState<Status>(e.status)
  const [note, setNote] = useState(e.staffNote)
  const [msg, setMsg] = useState('')
  const [gone, setGone] = useState(false)

  async function patch(body: Record<string, string>) {
    setMsg('Saving…')
    const res = await fetch(`/api/admin/enquiries/${e.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    if (res.status === 401) return router.replace('/admin/login')
    setMsg(res.ok ? 'Saved' : 'Could not save')
    setTimeout(() => setMsg(''), 1800)
  }
  async function remove() {
    if (!confirm('Delete this enquiry permanently?')) return
    const res = await fetch(`/api/admin/enquiries/${e.id}`, { method: 'DELETE' })
    if (res.ok) setGone(true)
    else setMsg('Could not delete')
  }
  if (gone) return null
  const received = new Date(e.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })
  return (
    <tr>
      <td>{received}</td>
      <td>
        <b>{e.patientName}</b>
        <br />
        <a className="link" href={`tel:+91${e.phone}`}>+91 {e.phone.slice(0, 5)} {e.phone.slice(5)}</a>
        {' · '}
        <a className="link" href={`https://wa.me/91${e.phone}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </td>
      <td>
        {new Date(`${e.preferredDate}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}
        <br />
        {fmtTime(e.preferredTime)}
      </td>
      <td style={{ maxWidth: 280 }}>
        {e.service}
        {e.message && <p className="note" style={{ whiteSpace: 'pre-wrap', marginTop: 4 }}>{e.message}</p>}
      </td>
      <td>
        <span className={`status ${status}`}>{status}</span>
        <select aria-label="Change status" value={status} style={{ marginTop: 6 }} onChange={(ev) => { const s = ev.target.value as Status; setStatus(s); patch({ status: s }) }}>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </td>
      <td style={{ minWidth: 180 }}>
        <textarea aria-label="Staff note" rows={2} maxLength={1000} value={note} onChange={(ev) => setNote(ev.target.value)} onBlur={() => note !== e.staffNote && patch({ staffNote: note })} />
        <span className="note" aria-live="polite">{msg}</span>
      </td>
      <td><button className="link" onClick={remove} style={{ color: '#a0231b' }}>Delete</button></td>
    </tr>
  )
}
