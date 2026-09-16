import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import clsx from 'clsx'
import { calendarEvents } from '../data/seed'
import type { CalendarCategory } from '../types'

const CATEGORY_COLOR: Record<CalendarCategory, string> = {
  social: 'var(--cyan)',
  security_awareness: 'var(--green)',
  phishing: 'var(--red)',
  backup: 'var(--amber)',
  maintenance: 'var(--text-dim)',
  meeting: '#B98CE0',
  department: '#5AA9E6',
}

const CATEGORY_LABEL: Record<CalendarCategory, string> = {
  social: 'Social',
  security_awareness: 'Awareness',
  phishing: 'Phishing',
  backup: 'Backup',
  maintenance: 'Maintenance',
  meeting: 'Meeting',
  department: 'Department',
}

export function ContentCalendar() {
  const [cursor, setCursor] = useState(new Date(2026, 8, 1)) // September 2026
  const [activeCategories, setActiveCategories] = useState<Set<CalendarCategory>>(
    new Set(Object.keys(CATEGORY_LABEL) as CalendarCategory[])
  )

  const year = cursor.getFullYear()
  const month = cursor.getMonth()
  const monthLabel = cursor.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })

  const firstDay = new Date(year, month, 1)
  const startOffset = (firstDay.getDay() + 6) % 7 // Monday-first
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const cells = useMemo(() => {
    const arr: (number | null)[] = Array(startOffset).fill(null)
    for (let d = 1; d <= daysInMonth; d++) arr.push(d)
    return arr
  }, [startOffset, daysInMonth])

  function eventsFor(day: number) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return calendarEvents.filter((e) => e.date === dateStr && activeCategories.has(e.category))
  }

  function toggleCategory(cat: CalendarCategory) {
    setActiveCategories((prev) => {
      const next = new Set(prev)
      if (next.has(cat)) next.delete(cat)
      else next.add(cat)
      return next
    })
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => setCursor(new Date(year, month - 1, 1))} className="rounded-[var(--radius-sm)] border border-[var(--border)] p-1.5 hover:border-[var(--cyan)]">
            <ChevronLeft size={14} />
          </button>
          <h3 className="w-40 text-center text-sm font-semibold">{monthLabel}</h3>
          <button onClick={() => setCursor(new Date(year, month + 1, 1))} className="rounded-[var(--radius-sm)] border border-[var(--border)] p-1.5 hover:border-[var(--cyan)]">
            <ChevronRight size={14} />
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(CATEGORY_LABEL) as CalendarCategory[]).map((cat) => (
            <button
              key={cat}
              onClick={() => toggleCategory(cat)}
              className={clsx(
                'flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs',
                activeCategories.has(cat) ? 'border-[var(--border)] text-[var(--text)]' : 'border-[var(--border-soft)] text-[var(--text-faint)]'
              )}
            >
              <span className="h-2 w-2 rounded-full" style={{ background: CATEGORY_COLOR[cat] }} />
              {CATEGORY_LABEL[cat]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-7 gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--border)]">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
          <div key={d} className="bg-[var(--panel-alt)] px-2 py-1.5 text-center text-[11px] font-medium text-[var(--text-dim)]">{d}</div>
        ))}
        {cells.map((day, i) => (
          <div key={i} className="min-h-24 bg-[var(--panel)] p-1.5">
            {day && (
              <>
                <div className="mb-1 text-[11px] text-[var(--text-faint)] font-mono-ui">{day}</div>
                <div className="space-y-1">
                  {eventsFor(day).map((ev) => (
                    <div
                      key={ev.id}
                      className="truncate rounded px-1.5 py-0.5 text-[10px] font-medium"
                      style={{ background: `color-mix(in srgb, ${CATEGORY_COLOR[ev.category]} 18%, transparent)`, color: CATEGORY_COLOR[ev.category] }}
                      title={ev.title}
                    >
                      {ev.title}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
