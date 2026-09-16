import { useState } from 'react'
import clsx from 'clsx'
import { Badge, severityTone } from '../components/Badge'
import { EmptyState } from '../components/EmptyState'
import { securityAlerts } from '../data/seed'
import type { Severity } from '../types'

const SEVERITIES: (Severity | 'all')[] = ['all', 'critical', 'high', 'medium', 'low', 'informational']

export function Alerts() {
  const [filter, setFilter] = useState<Severity | 'all'>('all')
  const filtered = filter === 'all' ? securityAlerts : securityAlerts.filter((a) => a.severity === filter)

  return (
    <div className="space-y-5">
      <div className="flex gap-1.5">
        {SEVERITIES.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={clsx(
              'rounded-full border px-3 py-1 text-xs font-medium capitalize',
              filter === s ? 'border-[var(--cyan)] text-[var(--cyan)] bg-[var(--cyan-dim)]' : 'border-[var(--border)] text-[var(--text-dim)]'
            )}
          >
            {s}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState message="No alerts at this severity." />
      ) : (
        <div className="space-y-3">
          {filtered.map((a) => (
            <div key={a.id} className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel)] p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-semibold">{a.title}</h4>
                    <Badge tone={severityTone(a.severity)}>{a.severity}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-[var(--text-dim)]">{a.description}</p>
                  <p className="mt-1.5 text-xs text-[var(--text-faint)]">{a.source} · {new Date(a.createdAt).toLocaleString()}</p>
                </div>
                <Badge tone={a.status === 'resolved' ? 'ok' : a.status === 'investigating' ? 'warn' : 'bad'}>{a.status}</Badge>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
