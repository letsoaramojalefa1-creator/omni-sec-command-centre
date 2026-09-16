import { Lock, FileCheck2, Activity, Trophy } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { Badge } from '../components/Badge'
import { departments, trainingModules, trainingProgress, leaderboard } from '../data/seed'

const triad = [
  {
    title: 'Confidentiality',
    icon: Lock,
    body: "Only the right people see the right data. A shared password breaks this the moment it's written on a sticky note.",
    controls: ['Access control', 'MFA', 'RBAC', 'Data protection'],
  },
  {
    title: 'Integrity',
    icon: FileCheck2,
    body: 'Data stays accurate and untampered. An unexpected change to an invoice or a DNS record should raise a flag.',
    controls: ['Audit logging', 'Change monitoring', 'File integrity', 'Validation'],
  },
  {
    title: 'Availability',
    icon: Activity,
    body: "Systems work when needed. An unpatched server is everyone's problem, not just IT's.",
    controls: ['Backups', 'Redundancy', 'Monitoring', 'Disaster recovery'],
  },
]

export function Awareness() {
  const { user, can } = useAuth()
  const isCompanyWide = can('view:departments:all') || can('view:security')
  const myProgress = trainingProgress.filter((tp) => tp.userId === user?.id)

  return (
    <div className="space-y-8">
      <div>
        <h3 className="mb-3 text-sm font-semibold">The CIA triad</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {triad.map((t, i) => (
            <div
              key={t.title}
              className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel)] p-5"
              style={{ borderTop: `3px solid ${['var(--cyan)', 'var(--amber)', 'var(--green)'][i]}` }}
            >
              <t.icon size={18} className="mb-2 text-[var(--text-dim)]" />
              <h4 className="mb-1.5 text-[15px] font-semibold">{t.title}</h4>
              <p className="mb-3 text-sm text-[var(--text-dim)]">{t.body}</p>
              <div className="flex flex-wrap gap-1.5">
                {t.controls.map((c) => (
                  <Badge key={c} tone="neutral">{c}</Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
          <Trophy size={15} className="text-[var(--amber)]" /> Department leaderboard
        </h3>
        <p className="mb-3 text-xs text-[var(--text-dim)]">
          Ranked by department, not by individual, so it motivates rather than singles anyone out.
        </p>
        <div className="rounded-[var(--radius-md)] border border-[var(--border)] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--panel-alt)] text-left text-xs text-[var(--text-dim)]">
                <th className="px-3 py-2">Rank</th>
                <th className="px-3 py-2">Department</th>
                <th className="px-3 py-2">Phishing pass rate</th>
                <th className="px-3 py-2">Training completion</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((entry, i) => {
                const dep = departments.find((d) => d.id === entry.departmentId)
                return (
                  <tr key={entry.departmentId} className="border-b border-[var(--border-soft)] last:border-none bg-[var(--panel)]">
                    <td className="px-3 py-2.5">
                      <span
                        className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold"
                        style={i === 0 ? { background: 'var(--amber-bg)', color: 'var(--amber)' } : { background: 'var(--panel-alt)', color: 'var(--text-dim)' }}
                      >
                        {i + 1}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 font-medium">{dep?.name}</td>
                    <td className="px-3 py-2.5 font-mono-ui">{entry.phishingPassRate}%</td>
                    <td className="px-3 py-2.5 font-mono-ui">{entry.trainingCompletion}%</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {!isCompanyWide && (
        <div>
          <h3 className="mb-3 text-sm font-semibold">Your training</h3>
          <div className="rounded-[var(--radius-md)] border border-[var(--border)] overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--panel-alt)] text-left text-xs text-[var(--text-dim)]">
                  <th className="px-3 py-2">Module</th>
                  <th className="px-3 py-2">Category</th>
                  <th className="px-3 py-2">Status</th>
                  <th className="px-3 py-2">Score</th>
                </tr>
              </thead>
              <tbody>
                {trainingModules.map((m) => {
                  const p = myProgress.find((tp) => tp.moduleId === m.id)
                  const status = p?.status ?? 'not_started'
                  return (
                    <tr key={m.id} className="border-b border-[var(--border-soft)] last:border-none bg-[var(--panel)]">
                      <td className="px-3 py-2.5 font-medium">{m.title}</td>
                      <td className="px-3 py-2.5 text-[var(--text-dim)]">{m.category}</td>
                      <td className="px-3 py-2.5">
                        <Badge tone={status === 'completed' ? 'ok' : status === 'in_progress' ? 'warn' : 'neutral'}>
                          {status.replace('_', ' ')}
                        </Badge>
                      </td>
                      <td className="px-3 py-2.5 font-mono-ui">{p?.score ?? '—'}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
