import { Badge } from '../components/Badge'
import { backups } from '../data/seed'

const statusTone = { success: 'ok', failed: 'bad', running: 'info' } as const

export function Backups() {
  const lastFailed = backups.find((b) => b.status === 'failed')

  return (
    <div className="space-y-6">
      {lastFailed && (
        <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--red-bg)] p-4 text-sm">
          <strong className="text-[var(--red)]">Attention:</strong> the backup for {lastFailed.target} on{' '}
          {new Date(lastFailed.startedAt).toLocaleDateString()} failed. Investigate before the next scheduled run.
        </div>
      )}

      <div className="rounded-[var(--radius-md)] border border-[var(--border)] overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--panel-alt)] text-left text-xs text-[var(--text-dim)]">
              <th className="px-3 py-2">Target</th>
              <th className="px-3 py-2">Started</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2">Size</th>
              <th className="px-3 py-2">Destination</th>
            </tr>
          </thead>
          <tbody>
            {backups.map((b) => (
              <tr key={b.id} className="border-b border-[var(--border-soft)] last:border-none bg-[var(--panel)]">
                <td className="px-3 py-2.5 font-medium">{b.target}</td>
                <td className="px-3 py-2.5 text-xs text-[var(--text-dim)] font-mono-ui">{new Date(b.startedAt).toLocaleString()}</td>
                <td className="px-3 py-2.5"><Badge tone={statusTone[b.status]}>{b.status}</Badge></td>
                <td className="px-3 py-2.5 font-mono-ui">{b.sizeGb > 0 ? `${b.sizeGb} GB` : '—'}</td>
                <td className="px-3 py-2.5 text-[var(--text-dim)]">{b.destination}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-[var(--text-dim)]">
        Backup status shown here is demo data. Do not treat this page as confirmation that real backups are running
        until it is wired to the actual backup service.
      </p>
    </div>
  )
}
