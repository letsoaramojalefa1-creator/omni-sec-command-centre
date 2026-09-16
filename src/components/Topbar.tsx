import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Sun, Moon, Bell, LogOut, ChevronDown } from 'lucide-react'
import { NAV_ITEMS } from '../lib/nav'
import { useAuth } from '../contexts/AuthContext'
import { useTheme } from '../contexts/ThemeContext'
import { ROLE_LABELS } from '../types'
import { securityAlerts } from '../data/seed'
import { severityTone, Badge } from './Badge'

export function Topbar() {
  const location = useLocation()
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const [notifOpen, setNotifOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  const current =
    NAV_ITEMS.find((n) => n.path !== '/' && location.pathname.startsWith(n.path)) ??
    NAV_ITEMS[0]

  const openAlerts = securityAlerts.filter((a) => a.status !== 'resolved')

  return (
    <header className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-raised)] px-6 py-3.5">
      <div>
        <h2 className="text-lg font-semibold">{current.label}</h2>
        <p className="text-xs text-[var(--text-dim)] mt-0.5">{current.description}</p>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="rounded-[var(--radius-sm)] border border-[var(--border)] p-2 text-[var(--text-dim)] hover:text-[var(--text)] hover:border-[var(--cyan)]"
        >
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        <div className="relative">
          <button
            onClick={() => setNotifOpen((v) => !v)}
            aria-label="Notifications"
            className="relative rounded-[var(--radius-sm)] border border-[var(--border)] p-2 text-[var(--text-dim)] hover:text-[var(--text)] hover:border-[var(--cyan)]"
          >
            <Bell size={15} />
            {openAlerts.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--red)] text-[10px] font-bold text-white">
                {openAlerts.length}
              </span>
            )}
          </button>
          {notifOpen && (
            <div className="absolute right-0 top-11 z-20 w-80 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel)] p-2 shadow-xl">
              <p className="px-2 py-1 text-xs font-semibold text-[var(--text-dim)]">Open alerts</p>
              {openAlerts.length === 0 && <p className="px-2 py-3 text-sm text-[var(--text-dim)]">All clear.</p>}
              {openAlerts.map((a) => (
                <div key={a.id} className="rounded-[var(--radius-sm)] px-2 py-2 hover:bg-[var(--panel-alt)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium">{a.title}</span>
                    <Badge tone={severityTone(a.severity)}>{a.severity}</Badge>
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--text-dim)]">{a.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="relative">
          <button
            onClick={() => setUserMenuOpen((v) => !v)}
            className="flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border)] py-1.5 pl-1.5 pr-2.5 hover:border-[var(--cyan)]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--panel-alt)] text-xs font-semibold text-[var(--cyan)]">
              {user?.avatarInitials}
            </span>
            <span className="text-left leading-tight">
              <span className="block text-xs font-medium">{user?.name}</span>
              <span className="block text-[10px] text-[var(--text-dim)]">{user && ROLE_LABELS[user.role]}</span>
            </span>
            <ChevronDown size={13} className="text-[var(--text-dim)]" />
          </button>
          {userMenuOpen && (
            <div className="absolute right-0 top-11 z-20 w-48 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel)] p-1.5 shadow-xl">
              <button
                onClick={logout}
                className="flex w-full items-center gap-2 rounded-[var(--radius-sm)] px-2.5 py-2 text-sm text-[var(--text)] hover:bg-[var(--panel-alt)]"
              >
                <LogOut size={14} /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
