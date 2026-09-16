import { NavLink } from 'react-router-dom'
import { ChevronsLeft, ChevronsRight } from 'lucide-react'
import clsx from 'clsx'
import { NAV_ITEMS } from '../lib/nav'
import { useAuth } from '../contexts/AuthContext'
import { hasAnyPermission } from '../services/rbac'

export function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const { user } = useAuth()
  const visibleItems = NAV_ITEMS.filter((item) => hasAnyPermission(user?.role, item.permissions))

  return (
    <aside
      className={clsx(
        'flex flex-col border-r border-[var(--border)] bg-[var(--bg-raised)] transition-[width] duration-150 shrink-0',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-4">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--cyan)] to-[var(--cyan-strong)] font-[var(--font-display)] text-sm font-bold text-[#04141C]">
          OS
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <h1 className="text-sm font-semibold leading-tight">OmniSec</h1>
            <span className="text-[11px] text-[var(--text-dim)]">Command Center</span>
          </div>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-2.5 py-3">
        {visibleItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              clsx(
                'mb-0.5 flex items-center gap-3 rounded-[var(--radius-sm)] px-2.5 py-2 text-sm font-medium',
                collapsed && 'justify-center',
                isActive
                  ? 'bg-[var(--cyan-dim)] text-[var(--cyan)]'
                  : 'text-[var(--text-dim)] hover:bg-[var(--panel-alt)] hover:text-[var(--text)]'
              )
            }
          >
            <item.icon size={17} className="shrink-0" />
            {!collapsed && <span className="truncate">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-[var(--border)] p-2.5">
        <button
          onClick={onToggle}
          className="flex w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border)] py-1.5 text-xs text-[var(--text-dim)] hover:text-[var(--text)] hover:border-[var(--cyan)]"
        >
          {collapsed ? <ChevronsRight size={14} /> : <><ChevronsLeft size={14} /> Collapse</>}
        </button>
      </div>
    </aside>
  )
}
