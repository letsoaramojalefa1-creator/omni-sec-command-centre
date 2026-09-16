import { DataTable, type Column } from '../components/DataTable'
import { StatCard } from '../components/StatCard'
import { Badge } from '../components/Badge'
import { useAuth } from '../contexts/AuthContext'
import { cashierActivity, employees, departments } from '../data/seed'
import type { CashierActivity } from '../types'

export function Cashiers() {
  const { user, can } = useAuth()

  let scoped: CashierActivity[]
  if (can('view:cashiers:all')) {
    scoped = cashierActivity
  } else if (can('view:cashiers:department')) {
    const deptEmployeeIds = employees.filter((e) => e.departmentId === user?.departmentId).map((e) => e.id)
    scoped = cashierActivity.filter((c) => deptEmployeeIds.includes(c.employeeId))
  } else {
    const myEmployee = employees.find((e) => e.userId === user?.id)
    scoped = cashierActivity.filter((c) => c.employeeId === myEmployee?.id)
  }

  const totalTx = scoped.reduce((s, c) => s + c.transactions, 0)
  const avgTime = Math.round(scoped.reduce((s, c) => s + c.avgTransactionSeconds, 0) / (scoped.length || 1))
  const exceptions = scoped.reduce((s, c) => s + c.exceptions, 0)

  const columns: Column<CashierActivity>[] = [
    {
      key: 'name', header: 'Cashier',
      render: (c) => employees.find((e) => e.id === c.employeeId)?.name ?? '—',
    },
    {
      key: 'department', header: 'Department',
      render: (c) => {
        const emp = employees.find((e) => e.id === c.employeeId)
        return departments.find((d) => d.id === emp?.departmentId)?.name ?? '—'
      },
    },
    { key: 'date', header: 'Date', render: (c) => <span className="font-mono-ui text-xs">{c.date}</span>, sortValue: (c) => c.date },
    { key: 'transactions', header: 'Transactions', render: (c) => <span className="font-mono-ui">{c.transactions}</span>, sortValue: (c) => c.transactions },
    { key: 'avgTime', header: 'Avg. time', render: (c) => <span className="font-mono-ui">{c.avgTransactionSeconds}s</span>, sortValue: (c) => c.avgTransactionSeconds },
    {
      key: 'sales', header: 'Sales vs target',
      render: (c) => <Badge tone={c.salesVsTargetPct >= 0 ? 'ok' : 'bad'}>{c.salesVsTargetPct >= 0 ? '+' : ''}{c.salesVsTargetPct}%</Badge>,
      sortValue: (c) => c.salesVsTargetPct,
    },
    {
      key: 'exceptions', header: 'Exceptions',
      render: (c) => (c.exceptions > 0 ? <Badge tone="warn">{c.exceptions}</Badge> : <span className="text-[var(--text-dim)]">0</span>),
      sortValue: (c) => c.exceptions,
    },
  ]

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        <StatCard label="Transactions" value={totalTx} />
        <StatCard label="Avg. transaction time" value={`${avgTime}s`} />
        <StatCard label="Exceptions logged" value={exceptions} delta={exceptions > 0 ? { text: 'Review recommended', direction: 'down' } : undefined} />
      </div>
      <DataTable
        columns={columns}
        rows={scoped}
        searchPlaceholder="Search by cashier..."
        searchFn={(c, q) => (employees.find((e) => e.id === c.employeeId)?.name ?? '').toLowerCase().includes(q)}
        emptyLabel="No cashier activity in scope."
      />
      <p className="text-xs text-[var(--text-dim)]">
        Sales and transaction figures are intended to come from the existing POS/till system; time-keeping from ZKTeco.
        Both are shown here as demo data until those integrations are connected.
      </p>
    </div>
  )
}
