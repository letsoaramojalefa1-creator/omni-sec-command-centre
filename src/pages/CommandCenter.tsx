import { Link } from 'react-router-dom'
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip, BarChart, Bar, YAxis } from 'recharts'
import { StatCard } from '../components/StatCard'
import { Badge } from '../components/Badge'
import { useAuth } from '../contexts/AuthContext'
import {
  departments, securityAlerts, phishingCampaigns, leaderboard,
  socialPosts, calendarEvents, employees, attendance,
} from '../data/seed'

const phishingTrend = phishingCampaigns
  .filter((c) => c.status === 'completed')
  .map((c) => ({ name: c.name.split(' - ')[0], passRate: Math.round(((c.sent - c.clicked) / c.sent) * 100) }))

export function CommandCenter() {
  const { user, can } = useAuth()
  const isCompanyWide = can('view:departments:all')
  const myDept = departments.find((d) => d.id === user?.departmentId)
  const openAlerts = securityAlerts.filter((a) => a.status !== 'resolved')
  const upcoming = calendarEvents.slice(0, 4)

  const avgScore = Math.round(departments.reduce((s, d) => s + d.securityScore, 0) / departments.length)

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard
          label={isCompanyWide ? 'Average security score' : 'Your department score'}
          value={isCompanyWide ? avgScore : myDept?.securityScore ?? '—'}
          delta={{ text: '4 pts since last month', direction: 'up' }}
        />
        {isCompanyWide ? (
          <StatCard
            label="Active alerts"
            value={openAlerts.length}
            delta={{ text: `${openAlerts.filter((a) => a.severity === 'high' || a.severity === 'critical').length} high severity`, direction: 'flat' }}
          />
        ) : (
          <StatCard label="Alerts affecting you" value={0} delta={{ text: 'All clear', direction: 'up' }} />
        )}
        <StatCard
          label="Phishing pass rate"
          value={`${phishingTrend.at(-1)?.passRate ?? 91}%`}
          delta={{ text: '6 pts this quarter', direction: 'up' }}
        />
        {isCompanyWide ? (
          <StatCard label="Top department" value={leaderboard[0] ? departments.find(d=>d.id===leaderboard[0].departmentId)?.name : '—'} small delta={{ text: `${leaderboard[0]?.trainingCompletion}% training completion`, direction: 'flat' }} />
        ) : (
          <StatCard label="Your attendance streak" value="14 days" delta={{ text: 'On time every day', direction: 'up' }} />
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel)] p-5 lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold">Phishing pass rate by cycle</h3>
            <Link to="/phishing" className="text-xs text-[var(--cyan)]">View campaigns</Link>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={phishingTrend}>
              <defs>
                <linearGradient id="passGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3FC6F1" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#3FC6F1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--text-dim)' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--panel)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
              <Area type="monotone" dataKey="passRate" stroke="#3FC6F1" fill="url(#passGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel)] p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold">Upcoming</h3>
            <Link to="/calendar" className="text-xs text-[var(--cyan)]">Full calendar</Link>
          </div>
          <ul className="space-y-2.5">
            {upcoming.map((ev) => (
              <li key={ev.id} className="flex items-center justify-between text-sm">
                <span className="text-[var(--text)]">{ev.title}</span>
                <span className="text-xs text-[var(--text-dim)] font-mono-ui">{ev.date}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {isCompanyWide && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel)] p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold">Department security score</h3>
              <Link to="/departments" className="text-xs text-[var(--cyan)]">All departments</Link>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={departments} layout="vertical" margin={{ left: 8 }}>
                <YAxis dataKey="name" type="category" width={110} tick={{ fontSize: 11, fill: 'var(--text-dim)' }} axisLine={false} tickLine={false} />
                <XAxis type="number" hide domain={[0, 100]} />
                <Tooltip contentStyle={{ background: 'var(--panel)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="securityScore" fill="#3FC6F1" radius={[0, 4, 4, 0]} barSize={14} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel)] p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold">Today's attendance</h3>
              <Link to="/employees" className="text-xs text-[var(--cyan)]">All employees</Link>
            </div>
            <ul className="space-y-2">
              {attendance.map((a) => {
                const emp = employees.find((e) => e.id === a.employeeId)
                return (
                  <li key={a.id} className="flex items-center justify-between text-sm">
                    <span>{emp?.name}</span>
                    <span className="flex items-center gap-2">
                      <span className="font-mono-ui text-xs text-[var(--text-dim)]">{a.clockIn}</span>
                      <Badge tone={a.status === 'late' ? 'warn' : 'ok'}>{a.status.replace('_', ' ')}</Badge>
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      )}

      {can('view:social') && (
        <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel)] p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold">Social content in flight</h3>
            <Link to="/social" className="text-xs text-[var(--cyan)]">Open Social Media</Link>
          </div>
          <ul className="space-y-2">
            {socialPosts.slice(0, 3).map((p) => (
              <li key={p.id} className="flex items-center justify-between text-sm">
                <span className="max-w-md truncate">{p.caption}</span>
                <Badge tone={p.status === 'published' ? 'ok' : p.status === 'draft' ? 'neutral' : 'info'}>{p.status}</Badge>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
