import { Badge } from '../components/Badge'
import { systemHealth } from '../data/seed'

const statusTone = { healthy: 'ok', degraded: 'warn', down: 'bad' } as const

export function SystemHealth() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        {systemHealth.map((item) => (
          <div key={item.id} className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel)] p-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold">{item.name}</h4>
              <Badge tone={statusTone[item.status]}>{item.status}</Badge>
            </div>
            <p className="mt-1.5 text-xs text-[var(--text-dim)]">{item.detail}</p>
            <p className="mt-2 text-[11px] text-[var(--text-faint)] font-mono-ui">
              Last checked {new Date(item.lastCheck).toLocaleTimeString()} · {item.category}
            </p>
          </div>
        ))}
      </div>
      <p className="text-xs text-[var(--text-dim)]">
        Server and database checks here are demo data. Once connected, this page is designed to poll real health
        endpoints on an interval rather than relying on a person to refresh it.
      </p>
    </div>
  )
}
