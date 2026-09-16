import { StatCard } from '../../components/StatCard'
import { Badge, severityTone } from '../../components/Badge'
import { DataTable, type Column } from '../../components/DataTable'
import { securityPosture, securityAlerts, departments } from '../../data/seed'
import type { SecurityAlert } from '../../types'

const columns: Column<SecurityAlert>[] = [
  { key: 'title', header: 'Alert', render: (a) => <span className="font-medium">{a.title}</span>, sortValue: (a) => a.title },
  { key: 'source', header: 'Source', render: (a) => a.source, sortValue: (a) => a.source },
  { key: 'severity', header: 'Severity', render: (a) => <Badge tone={severityTone(a.severity)}>{a.severity}</Badge>, sortValue: (a) => a.severity },
  { key: 'status', header: 'Status', render: (a) => <Badge tone={a.status === 'resolved' ? 'ok' : a.status === 'investigating' ? 'warn' : 'bad'}>{a.status}</Badge> },
  { key: 'created', header: 'Raised', render: (a) => <span className="font-mono-ui text-xs text-[var(--text-dim)]">{new Date(a.createdAt).toLocaleString()}</span>, sortValue: (a) => a.createdAt },
]

export function SecurityOverview() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        <StatCard label="MFA adoption" value={`${securityPosture.mfaAdoptionPct}%`} delta={{ text: '3 pts this month', direction: 'up' }} />
        <StatCard label="Conditional Access blocks (7d)" value={securityPosture.conditionalAccessBlocks7d} />
        <StatCard label="Overdue patches" value={securityPosture.patchComplianceOverdue} delta={{ text: 'Needs attention', direction: 'down' }} />
        <StatCard label="Open incidents" value={securityPosture.openIncidents} />
        <StatCard label="High vulnerabilities" value={securityPosture.vulnerabilitiesHigh} delta={{ text: 'Needs attention', direction: 'down' }} />
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold">Security score by department</h3>
        <div className="rounded-[var(--radius-md)] border border-[var(--border)] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--panel-alt)] text-left text-xs text-[var(--text-dim)]">
                <th className="px-3 py-2">Department</th>
                <th className="px-3 py-2">Security score</th>
                <th className="px-3 py-2">MFA adoption</th>
                <th className="px-3 py-2">Phishing pass rate</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((d) => (
                <tr key={d.id} className="border-b border-[var(--border-soft)] last:border-none bg-[var(--panel)]">
                  <td className="px-3 py-2.5 font-medium">{d.name}</td>
                  <td className="px-3 py-2.5 font-mono-ui">{d.securityScore}</td>
                  <td className="px-3 py-2.5">
                    <div className="h-1.5 w-24 rounded-full bg-[var(--border-soft)]">
                      <div className="h-full rounded-full bg-[var(--cyan)]" style={{ width: `${d.trainingCompletion}%` }} />
                    </div>
                  </td>
                  <td className="px-3 py-2.5 font-mono-ui">{d.phishingPassRate}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold">Security alerts</h3>
        <DataTable
          columns={columns}
          rows={securityAlerts}
          searchPlaceholder="Search alerts..."
          searchFn={(a, q) => a.title.toLowerCase().includes(q) || a.source.toLowerCase().includes(q)}
        />
      </div>
    </div>
  )
}
