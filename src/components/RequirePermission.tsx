import type { ReactNode } from 'react'
import type { Permission } from '../types'
import { useAuth } from '../contexts/AuthContext'
import { UnauthorizedState } from './EmptyState'

interface RequirePermissionProps {
  anyOf: Permission[]
  children: ReactNode
}

/**
 * Wrap any route's content in this. It re-checks the permission on every
 * render against the current user's role, so it can't be bypassed by
 * navigating directly to a URL — the same check that hides a sidebar link
 * also blocks the page underneath it.
 */
export function RequirePermission({ anyOf, children }: RequirePermissionProps) {
  const { can } = useAuth()
  const allowed = anyOf.some((p) => can(p))
  if (!allowed) return <UnauthorizedState />
  return <>{children}</>
}
