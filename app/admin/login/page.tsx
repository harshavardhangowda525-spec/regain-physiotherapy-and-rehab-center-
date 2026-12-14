import { LoginForm } from './LoginForm'
import { LogoMark } from '@/components/Logo'

export default function LoginPage() {
  return (
    <main className="wrap" id="main">
      <div className="adminCard loginBox">
        <div style={{ color: 'var(--sea)', display: 'flex', alignItems: 'center', gap: 10, fontWeight: 800, fontSize: '1.4rem' }}>
          <LogoMark size={36} /> Regain admin
        </div>
        <h1 style={{ fontSize: '1.8rem', margin: '18px 0 6px' }}>Sign in</h1>
        <p className="note">Appointment enquiry management for authorised clinic staff.</p>
        <LoginForm />
      </div>
    </main>
  )
}
