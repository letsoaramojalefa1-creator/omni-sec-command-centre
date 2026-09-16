import { useState } from 'react'
import { UserPlus, X } from 'lucide-react'
import { Badge } from '../components/Badge'
import { DataTable, type Column } from '../components/DataTable'
import { users as seedUsers, departments } from '../data/seed'
import { ROLE_LABELS, type AppUser, type Role } from '../types'

const ROLES = Object.keys(ROLE_LABELS) as Role[]

export function Users() {
  const [users, setUsers] = useState<AppUser[]>(seedUsers)
  const [editing, setEditing] = useState<AppUser | null>(null)
  const [creating, setCreating] = useState(false)

  function updateUser(updated: AppUser) {
    setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)))
    setEditing(null)
  }

  function toggleStatus(user: AppUser) {
    updateUser({ ...user, status: user.status === 'active' ? 'disabled' : 'active' })
  }

  function createUser(data: { name: string; email: string; role: Role; departmentId: string | null }) {
    const newUser: AppUser = {
      id: `usr-${Date.now()}`,
      name: data.name,
      email: data.email,
      role: data.role,
      departmentId: data.departmentId,
      status: 'active',
      lastLogin: null,
      avatarInitials: data.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase(),
      mfaEnabled: false,
    }
    setUsers((prev) => [newUser, ...prev])
    setCreating(false)
  }

  const columns: Column<AppUser>[] = [
    {
      key: 'name', header: 'Name',
      render: (u) => (
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--panel-alt)] text-xs font-semibold text-[var(--cyan)]">{u.avatarInitials}</span>
          <div>
            <div className="font-medium leading-tight">{u.name}</div>
            <div className="text-xs text-[var(--text-dim)] leading-tight">{u.email}</div>
          </div>
        </div>
      ),
      sortValue: (u) => u.name,
    },
    { key: 'role', header: 'Role', render: (u) => ROLE_LABELS[u.role], sortValue: (u) => u.role },
    { key: 'department', header: 'Department', render: (u) => departments.find((d) => d.id === u.departmentId)?.name ?? '—' },
    { key: 'mfa', header: 'MFA', render: (u) => <Badge tone={u.mfaEnabled ? 'ok' : 'bad'}>{u.mfaEnabled ? 'Enabled' : 'Off'}</Badge> },
    { key: 'status', header: 'Status', render: (u) => <Badge tone={u.status === 'active' ? 'ok' : 'neutral'}>{u.status}</Badge> },
    {
      key: 'actions', header: '',
      render: (u) => (
        <div className="flex gap-2">
          <button onClick={() => setEditing(u)} className="rounded-[var(--radius-sm)] border border-[var(--border)] px-2.5 py-1 text-xs hover:border-[var(--cyan)]">Edit</button>
          <button onClick={() => toggleStatus(u)} className="rounded-[var(--radius-sm)] border border-[var(--border)] px-2.5 py-1 text-xs hover:border-[var(--red)]">
            {u.status === 'active' ? 'Disable' : 'Enable'}
          </button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-5">
      <button
        onClick={() => setCreating(true)}
        className="flex items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--cyan)] px-3.5 py-2 text-sm font-semibold text-[#04141C]"
      >
        <UserPlus size={14} /> New user
      </button>

      <DataTable
        columns={columns}
        rows={users}
        searchPlaceholder="Search users..."
        searchFn={(u, q) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)}
        pageSize={10}
      />

      {(editing || creating) && (
        <UserFormModal
          user={editing}
          onClose={() => { setEditing(null); setCreating(false) }}
          onSaveEdit={updateUser}
          onSaveCreate={createUser}
        />
      )}
    </div>
  )
}

function UserFormModal({
  user, onClose, onSaveEdit, onSaveCreate,
}: {
  user: AppUser | null
  onClose: () => void
  onSaveEdit: (data: AppUser) => void
  onSaveCreate: (data: { name: string; email: string; role: Role; departmentId: string | null }) => void
}) {
  const [name, setName] = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [role, setRole] = useState<Role>(user?.role ?? 'USER')
  const [departmentId, setDepartmentId] = useState<string | null>(user?.departmentId ?? null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (user) {
      onSaveEdit({ ...user, name, email, role, departmentId })
    } else {
      onSaveCreate({ name, email, role, departmentId })
    }
  }

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-md rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--panel)] p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold">{user ? 'Edit user' : 'New user'}</h3>
          <button onClick={onClose} className="text-[var(--text-dim)] hover:text-[var(--text)]"><X size={16} /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="mb-1 block text-xs text-[var(--text-dim)]">Name</label>
            <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--panel-alt)] px-3 py-1.5 text-sm" />
          </div>
          <div>
            <label className="mb-1 block text-xs text-[var(--text-dim)]">Email</label>
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--panel-alt)] px-3 py-1.5 text-sm" />
          </div>
          <div>
            <label className="mb-1 block text-xs text-[var(--text-dim)]">Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value as Role)} className="w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--panel-alt)] px-3 py-1.5 text-sm">
              {ROLES.map((r) => <option key={r} value={r}>{ROLE_LABELS[r]}</option>)}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs text-[var(--text-dim)]">Department</label>
            <select value={departmentId ?? ''} onChange={(e) => setDepartmentId(e.target.value || null)} className="w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--panel-alt)] px-3 py-1.5 text-sm">
              <option value="">None</option>
              {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </div>
          <button type="submit" className="w-full rounded-[var(--radius-sm)] bg-[var(--cyan)] py-2 text-sm font-semibold text-[#04141C]">
            Save
          </button>
        </form>
      </div>
    </div>
  )
}
