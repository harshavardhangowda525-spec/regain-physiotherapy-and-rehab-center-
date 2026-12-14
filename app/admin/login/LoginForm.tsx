'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

export function LoginForm() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    const fd = new FormData(e.currentTarget)
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: fd.get('username'), password: fd.get('password') }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.ok) { router.replace('/admin'); router.refresh() }
      else setError(data.error || 'Sign-in failed.')
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <form onSubmit={submit} style={{ marginTop: 10 }}>
      <label className="field"><span>Username</span><input className="input" name="username" autoComplete="username" required /></label>
      <label className="field"><span>Password</span><input className="input" name="password" type="password" autoComplete="current-password" required /></label>
      {error && <div className="formAlert error" role="alert">{error}</div>}
      <button className="btn primary block" style={{ marginTop: 20 }} disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
    </form>
  )
}
