import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts'
import { Badge } from '../components/Badge'
import { useAuth } from '../contexts/AuthContext'
import { departments } from '../data/seed'

export function Departments() {
  const { user, can } = useAuth()
  const scoped = can('view:departments:all') ? departments : departments.filter((d) => d.id === user?.departmentId)

  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-2">
        {scoped.map((d) => (
          <div key={d.id} className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel)] p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold">{d.name}</h3>
              <Badge tone={d.securityScore >= 90 ? 'ok' : d.securityScore >= 80 ? 'warn' : 'bad'}>Score {d.securityScore}</Badge>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="font-[var(--font-display)] text-xl font-bold">{d.employeeCount}</div>
                <div className="text-xs text-[var(--text-dim)]">People</div>
              </div>
              <div>
                <div className="font-[var(--font-display)] text-xl font-bold">{d.trainingCompletion}%</div>
                <div className="text-xs text-[var(--text-dim)]">Training</div>
              </div>
              <div>
                <div className="font-[var(--font-display)] text-xl font-bold">{d.phishingPassRate}%</div>
                <div className="text-xs text-[var(--text-dim)]">Phishing pass</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {can('view:departments:all') && (
        <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel)] p-5">
          <h3 className="mb-3 text-sm font-semibold">Training completion vs phishing pass rate</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={departments}>
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--text-dim)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--text-dim)' }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip contentStyle={{ background: 'var(--panel)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="trainingCompletion" name="Training %" fill="#3FC6F1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="phishingPassRate" name="Phishing pass %" fill="#35D399" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}
