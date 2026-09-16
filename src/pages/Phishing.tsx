import { Link } from 'react-router-dom'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts'
import { StatCard } from '../components/StatCard'
import { Badge } from '../components/Badge'
import { IntegrationOfflineState } from '../components/EmptyState'
import { phishingCampaigns } from '../data/seed'
import { getGoPhishSettings } from '../services/gophishService'

export function Phishing() {
  const { apiUrl } = getGoPhishSettings()
  const connected = Boolean(apiUrl)

  const completed = phishingCampaigns.filter((c) => c.status === 'completed')
  const totals = completed.reduce(
    (acc, c) => ({
      sent: acc.sent + c.sent,
      opened: acc.opened + c.opened,
      clicked: acc.clicked + c.clicked,
      reported: acc.reported + c.reported,
    }),
    { sent: 0, opened: 0, clicked: 0, reported: 0 }
  )

  const chartData = completed.map((c) => ({
    name: c.name.split(' - ')[0],
    Opened: c.opened,
    Clicked: c.clicked,
    Reported: c.reported,
  }))

  return (
    <div className="space-y-8">
      {!connected && <IntegrationOfflineState name="GoPhish" />}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Emails sent" value={totals.sent} />
        <StatCard label="Opened" value={totals.opened} delta={{ text: `${Math.round((totals.opened / totals.sent) * 100)}%`, direction: 'flat' }} />
        <StatCard label="Clicked a link" value={totals.clicked} delta={{ text: `${Math.round((totals.clicked / totals.sent) * 100)}%`, direction: 'down' }} />
        <StatCard label="Reported" value={totals.reported} delta={{ text: `${Math.round((totals.reported / totals.sent) * 100)}%`, direction: 'up' }} />
      </div>

      <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel)] p-5">
        <h3 className="mb-3 text-sm font-semibold">Results by cycle</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData}>
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--text-dim)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: 'var(--text-dim)' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: 'var(--panel)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="Opened" fill="#F0A73B" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Clicked" fill="#F1585C" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Reported" fill="#35D399" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold">Campaigns</h3>
          <Link to="/settings" className="text-xs text-[var(--cyan)]">Configure GoPhish →</Link>
        </div>
        <div className="rounded-[var(--radius-md)] border border-[var(--border)] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--panel-alt)] text-left text-xs text-[var(--text-dim)]">
                <th className="px-3 py-2">Campaign</th>
                <th className="px-3 py-2">Template</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2">Sent</th>
                <th className="px-3 py-2">Click rate</th>
                <th className="px-3 py-2">Launched</th>
              </tr>
            </thead>
            <tbody>
              {phishingCampaigns.map((c) => (
                <tr key={c.id} className="border-b border-[var(--border-soft)] last:border-none bg-[var(--panel)]">
                  <td className="px-3 py-2.5 font-medium">{c.name}</td>
                  <td className="px-3 py-2.5 text-[var(--text-dim)]">{c.template}</td>
                  <td className="px-3 py-2.5">
                    <Badge tone={c.status === 'completed' ? 'ok' : c.status === 'running' ? 'info' : 'neutral'}>{c.status}</Badge>
                  </td>
                  <td className="px-3 py-2.5 font-mono-ui">{c.sent || '—'}</td>
                  <td className="px-3 py-2.5 font-mono-ui">{c.sent ? `${Math.round((c.clicked / c.sent) * 100)}%` : '—'}</td>
                  <td className="px-3 py-2.5 text-xs text-[var(--text-dim)]">{new Date(c.launchedAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
