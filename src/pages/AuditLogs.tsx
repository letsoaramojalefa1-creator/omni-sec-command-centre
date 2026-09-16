import { DataTable, type Column } from '../components/DataTable'
import { Badge, severityTone } from '../components/Badge'
import { auditLogs, users } from '../data/seed'
import type { AuditLogEntry } from '../types'

const columns: Column<AuditLogEntry>[] = [
  { key: 'timestamp', header: 'Timestamp', render: (a) => <span className="font-mono-ui text-xs">{new Date(a.timestamp).toLocaleString()}</span>, sortValue: (a) => a.timestamp },
  { key: 'user', header: 'User', render: (a) => users.find((u) => u.id === a.userId)?.name ?? a.userId },
  { key: 'action', header: 'Action', render: (a) => a.action, sortValue: (a) => a.action },
  { key: 'resource', header: 'Resource', render: (a) => <span className="font-mono-ui text-xs text-[var(--text-dim)]">{a.resource}</span> },
  { key: 'ip', header: 'IP', render: (a) => <span className="font-mono-ui text-xs text-[var(--text-dim)]">{a.ip}</span> },
  { key: 'result', header: 'Result', render: (a) => <Badge tone={a.result === 'success' ? 'ok' : 'bad'}>{a.result}</Badge> },
  { key: 'severity', header: 'Severity', render: (a) => <Badge tone={severityTone(a.severity)}>{a.severity}</Badge>, sortValue: (a) => a.severity },
]

export function AuditLogs() {
  return (
    <div className="space-y-4">
      <p className="text-xs text-[var(--text-dim)]">
        Audit entries are append-only and cannot be edited or deleted from this interface, by design.
      </p>
      <DataTable
        columns={columns}
        rows={auditLogs}
        searchPlaceholder="Search by action or resource..."
        searchFn={(a, q) => a.action.toLowerCase().includes(q) || a.resource.toLowerCase().includes(q)}
        pageSize={10}
      />
    </div>
  )
}
