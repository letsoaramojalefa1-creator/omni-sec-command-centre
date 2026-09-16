import { DataTable, type Column } from '../components/DataTable'
import { StatCard } from '../components/StatCard'
import { Badge } from '../components/Badge'
import { useAuth } from '../contexts/AuthContext'
import { employees, departments, attendance } from '../data/seed'
import type { Employee } from '../types'

export function Employees() {
  const { user, can } = useAuth()

  let scoped: Employee[]
  let scopeLabel: string
  if (can('view:employees:all')) {
    scoped = employees
    scopeLabel = 'Company-wide'
  } else if (can('view:employees:department')) {
    scoped = employees.filter((e) => e.departmentId === user?.departmentId)
    scopeLabel = departments.find((d) => d.id === user?.departmentId)?.name ?? 'Your department'
  } else {
    scoped = employees.filter((e) => e.userId === user?.id)
    scopeLabel = 'Your record only'
  }

  const columns: Column<Employee>[] = [
    { key: 'name', header: 'Employee', render: (e) => <span className="font-medium">{e.name}</span>, sortValue: (e) => e.name },
    { key: 'role', header: 'Role', render: (e) => e.role },
    {
      key: 'department', header: 'Department',
      render: (e) => departments.find((d) => d.id === e.departmentId)?.name ?? '—',
    },
    {
      key: 'performance', header: 'Performance',
      render: (e) => (
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-20 rounded-full bg-[var(--border-soft)]">
            <div className="h-full rounded-full bg-[var(--cyan)]" style={{ width: `${e.performanceScore}%` }} />
          </div>
          <span className="font-mono-ui text-xs">{e.performanceScore}</span>
        </div>
      ),
      sortValue: (e) => e.performanceScore,
    },
    {
      key: 'attendance', header: 'Attendance',
      render: (e) => <Badge tone={e.attendanceRate >= 95 ? 'ok' : e.attendanceRate >= 90 ? 'warn' : 'bad'}>{e.attendanceRate}%</Badge>,
      sortValue: (e) => e.attendanceRate,
    },
    {
      key: 'lastActive', header: 'Last active',
      render: (e) => <span className="text-xs text-[var(--text-dim)]">{new Date(e.lastActive).toLocaleString()}</span>,
      sortValue: (e) => e.lastActive,
    },
  ]

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        <StatCard label="Scope" value={scopeLabel} small />
        <StatCard label="People visible to you" value={scoped.length} />
        <StatCard
          label="Average performance"
          value={Math.round(scoped.reduce((s, e) => s + e.performanceScore, 0) / (scoped.length || 1))}
        />
      </div>

      <DataTable
        columns={columns}
        rows={scoped}
        searchPlaceholder="Search employees..."
        searchFn={(e, q) => e.name.toLowerCase().includes(q) || e.role.toLowerCase().includes(q)}
        emptyLabel="No employees in scope."
      />

      {!can('view:employees:all') && (
        <div>
          <h3 className="mb-3 text-sm font-semibold">Attendance</h3>
          <div className="rounded-[var(--radius-md)] border border-[var(--border)] overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--panel-alt)] text-left text-xs text-[var(--text-dim)]">
                  <th className="px-3 py-2">Date</th>
                  <th className="px-3 py-2">Clock-in</th>
                  <th className="px-3 py-2">Clock-out</th>
                  <th className="px-3 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {attendance
                  .filter((a) => scoped.some((e) => e.id === a.employeeId))
                  .map((a) => (
                    <tr key={a.id} className="border-b border-[var(--border-soft)] last:border-none bg-[var(--panel)]">
                      <td className="px-3 py-2.5 font-mono-ui text-xs">{a.date}</td>
                      <td className="px-3 py-2.5 font-mono-ui">{a.clockIn ?? '—'}</td>
                      <td className="px-3 py-2.5 font-mono-ui">{a.clockOut ?? '—'}</td>
                      <td className="px-3 py-2.5"><Badge tone={a.status === 'late' ? 'warn' : 'ok'}>{a.status.replace('_', ' ')}</Badge></td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
