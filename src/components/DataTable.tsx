import { useMemo, useState } from 'react'
import { Search, ChevronUp, ChevronDown } from 'lucide-react'
import { EmptyState } from './EmptyState'

export interface Column<T> {
  key: string
  header: string
  render: (row: T) => React.ReactNode
  sortValue?: (row: T) => string | number
  width?: string
}

interface DataTableProps<T> {
  columns: Column<T>[]
  rows: T[]
  searchPlaceholder?: string
  searchFn?: (row: T, query: string) => boolean
  pageSize?: number
  emptyLabel?: string
}

export function DataTable<T>({
  columns,
  rows,
  searchPlaceholder = 'Search...',
  searchFn,
  pageSize = 8,
  emptyLabel = 'Nothing to show yet',
}: DataTableProps<T>) {
  const [query, setQuery] = useState('')
  const [sortKey, setSortKey] = useState<string | null>(null)
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    if (!query || !searchFn) return rows
    return rows.filter((r) => searchFn(r, query.toLowerCase()))
  }, [rows, query, searchFn])

  const sorted = useMemo(() => {
    if (!sortKey) return filtered
    const col = columns.find((c) => c.key === sortKey)
    if (!col?.sortValue) return filtered
    const copy = [...filtered]
    copy.sort((a, b) => {
      const av = col.sortValue!(a)
      const bv = col.sortValue!(b)
      const cmp = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv))
      return sortDir === 'asc' ? cmp : -cmp
    })
    return copy
  }, [filtered, sortKey, sortDir, columns])

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const pageRows = sorted.slice((page - 1) * pageSize, page * pageSize)

  function toggleSort(key: string) {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
    setPage(1)
  }

  return (
    <div>
      {searchFn && (
        <div className="mb-3 relative max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-faint)]" />
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1) }}
            placeholder={searchPlaceholder}
            className="w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--panel-alt)] py-1.5 pl-8 pr-3 text-sm text-[var(--text)] placeholder:text-[var(--text-faint)] focus:outline-none"
          />
        </div>
      )}

      {sorted.length === 0 ? (
        <EmptyState message={emptyLabel} />
      ) : (
        <>
          <div className="overflow-x-auto rounded-[var(--radius-md)] border border-[var(--border)]">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--panel-alt)]">
                  {columns.map((col) => (
                    <th
                      key={col.key}
                      style={{ width: col.width }}
                      onClick={() => col.sortValue && toggleSort(col.key)}
                      className={`px-3 py-2 text-left text-xs font-medium text-[var(--text-dim)] ${col.sortValue ? 'cursor-pointer select-none' : ''}`}
                    >
                      <span className="inline-flex items-center gap-1">
                        {col.header}
                        {sortKey === col.key && (sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />)}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pageRows.map((row, i) => (
                  <tr key={i} className="border-b border-[var(--border-soft)] last:border-none bg-[var(--panel)]">
                    {columns.map((col) => (
                      <td key={col.key} className="px-3 py-2.5">{col.render(row)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="mt-3 flex items-center justify-between text-xs text-[var(--text-dim)]">
              <span>Page {page} of {totalPages} · {sorted.length} results</span>
              <div className="flex gap-2">
                <button
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="rounded-[var(--radius-sm)] border border-[var(--border)] px-2.5 py-1 disabled:opacity-40"
                >
                  Previous
                </button>
                <button
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="rounded-[var(--radius-sm)] border border-[var(--border)] px-2.5 py-1 disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
