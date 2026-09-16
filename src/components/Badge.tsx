import type { ReactNode } from 'react'
import clsx from 'clsx'

type Tone = 'ok' | 'warn' | 'bad' | 'neutral' | 'info'

const toneStyles: Record<Tone, string> = {
  ok: 'text-[var(--green)] bg-[var(--green-bg)]',
  warn: 'text-[var(--amber)] bg-[var(--amber-bg)]',
  bad: 'text-[var(--red)] bg-[var(--red-bg)]',
  info: 'text-[var(--cyan)] bg-[var(--cyan-dim)]',
  neutral: 'text-[var(--text-dim)] bg-[var(--panel-alt)]',
}

export function Badge({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap',
        toneStyles[tone]
      )}
    >
      {children}
    </span>
  )
}

export function severityTone(severity: string): Tone {
  if (severity === 'critical' || severity === 'high') return 'bad'
  if (severity === 'medium') return 'warn'
  if (severity === 'low') return 'info'
  return 'neutral'
}
