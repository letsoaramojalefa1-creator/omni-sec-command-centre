import type { ReactNode } from 'react'
import clsx from 'clsx'

interface StatCardProps {
  label: string
  value: ReactNode
  delta?: { text: string; direction: 'up' | 'down' | 'flat' }
  small?: boolean
}

export function StatCard({ label, value, delta, small }: StatCardProps) {
  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel)] p-4">
      <h3 className="text-xs font-medium text-[var(--text-dim)] mb-2">{label}</h3>
      <div className={clsx('font-[var(--font-display)] font-bold', small ? 'text-xl' : 'text-3xl')}>{value}</div>
      {delta && (
        <div
          className={clsx('text-xs mt-1', {
            'text-[var(--green)]': delta.direction === 'up',
            'text-[var(--red)]': delta.direction === 'down',
            'text-[var(--text-dim)]': delta.direction === 'flat',
          })}
        >
          {delta.direction === 'up' && '▲ '}
          {delta.direction === 'down' && '▼ '}
          {delta.text}
        </div>
      )}
    </div>
  )
}
