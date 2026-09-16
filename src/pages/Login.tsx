import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { isMockAuth } from '../services/authService'
import { users } from '../data/seed'
import { ROLE_LABELS } from '../types'

export function Login() {
  const { login, error } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const from = (location.state as { from?: string })?.from ?? '/'

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    try {
      await login(email, password)
      navigate(from, { replace: true })
    } catch {
      // error is surfaced from context
    } finally {
      setSubmitting(false)
    }
  }

  async function quickLogin(demoEmail: string) {
    setEmail(demoEmail)
    setSubmitting(true)
    try {
      await login(demoEmail, 'demo')
      navigate(from, { replace: true })
    } catch {
      // no-op, error shown below
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] px-4 text-[var(--text)]">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--cyan)] to-[var(--cyan-strong)]">
            <ShieldCheck size={22} className="text-[#04141C]" />
          </div>
          <div>
            <h1 className="text-xl font-semibold">OmniSec Command Center</h1>
            <p className="text-sm text-[var(--text-dim)]">TFSGROUPFS internal platform</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--panel)] p-6">
          <label className="mb-1.5 block text-xs font-medium text-[var(--text-dim)]">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@tfsgroupfs.co.za"
            className="mb-4 w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--panel-alt)] px-3 py-2 text-sm focus:outline-none"
          />
          <label className="mb-1.5 block text-xs font-medium text-[var(--text-dim)]">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={isMockAuth ? 'Any value works in demo mode' : 'Your password'}
            className="mb-4 w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--panel-alt)] px-3 py-2 text-sm focus:outline-none"
          />

          {error && <p className="mb-4 text-xs text-[var(--red)]">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-[var(--radius-sm)] bg-[var(--cyan)] py-2.5 text-sm font-semibold text-[#04141C] disabled:opacity-60"
          >
            {submitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        {isMockAuth && (
          <div className="mt-5 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel)] p-4">
            <p className="mb-2 text-xs font-medium text-[var(--text-dim)]">
              Demo mode — no real backend is connected yet. Pick any account to explore its role:
            </p>
            <div className="flex flex-col gap-1.5">
              {users.map((u) => (
                <button
                  key={u.id}
                  onClick={() => quickLogin(u.email)}
                  className="flex items-center justify-between rounded-[var(--radius-sm)] px-2.5 py-1.5 text-left text-sm hover:bg-[var(--panel-alt)]"
                >
                  <span>{u.name}</span>
                  <span className="text-xs text-[var(--text-dim)]">{ROLE_LABELS[u.role]}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
