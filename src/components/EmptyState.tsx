import { Inbox, AlertTriangle, Loader2, ShieldOff, WifiOff } from 'lucide-react'

export function EmptyState({ message = 'Nothing to show yet' }: { message?: string }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-[var(--radius-md)] border border-dashed border-[var(--border)] py-10 text-center text-[var(--text-dim)]">
      <Inbox size={22} className="text-[var(--text-faint)]" />
      <p className="text-sm">{message}</p>
    </div>
  )
}

export function LoadingState({ message = 'Loading...' }: { message?: string }) {
  return (
    <div className="flex flex-col items-center gap-2 py-10 text-[var(--text-dim)]">
      <Loader2 size={20} className="animate-spin text-[var(--cyan)]" />
      <p className="text-sm">{message}</p>
    </div>
  )
}

export function ErrorState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--red-bg)] py-8 text-center">
      <AlertTriangle size={20} className="text-[var(--red)]" />
      <p className="text-sm text-[var(--text)]">{message}</p>
    </div>
  )
}

export function UnauthorizedState() {
  return (
    <div className="flex flex-col items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border)] py-10 text-center">
      <ShieldOff size={22} className="text-[var(--text-faint)]" />
      <p className="text-sm text-[var(--text)]">You don't have permission to view this page.</p>
      <p className="text-xs text-[var(--text-dim)]">If this seems wrong, ask an administrator to check your role.</p>
    </div>
  )
}

export function IntegrationOfflineState({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel-alt)] px-4 py-3 text-sm text-[var(--text-dim)]">
      <WifiOff size={16} className="text-[var(--amber)]" />
      <span>{name} isn't connected yet. Showing demo data until it's configured in Settings.</span>
    </div>
  )
}
