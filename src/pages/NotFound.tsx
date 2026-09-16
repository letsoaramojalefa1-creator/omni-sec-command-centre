import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <div className="flex flex-col items-center gap-2 py-20 text-center">
      <h2 className="text-lg font-semibold">Page not found</h2>
      <p className="text-sm text-[var(--text-dim)]">That page doesn't exist, or has moved.</p>
      <Link to="/" className="mt-2 text-sm text-[var(--cyan)]">Back to Command Center</Link>
    </div>
  )
}
