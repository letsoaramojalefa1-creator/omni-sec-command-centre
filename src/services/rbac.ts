import type { Permission, Role } from '../types'

/**
 * The single source of truth for what each role can do.
 *
 * This matrix is checked in two places, deliberately:
 *  1. In the sidebar (services/rbac.ts -> hasPermission), so people don't
 *     see links to places they can't go.
 *  2. In <RequirePermission> route guards (components/RequirePermission.tsx),
 *     so typing a URL directly doesn't bypass anything either.
 *
 * If a real backend (e.g. Supabase) is wired in later, this same matrix
 * should be mirrored as Row Level Security policies there — the frontend
 * check is a UX convenience, not the security boundary. See
 * supabase/schema.sql for the matching RLS starting point.
 */
export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  ADMIN: [
    'view:command_center',
    'view:security', 'manage:security',
    'view:awareness', 'manage:awareness',
    'view:phishing', 'manage:phishing',
    'view:employees:all',
    'view:departments:all',
    'view:cashiers:all',
    'view:social', 'manage:social:create', 'manage:social:approve', 'manage:social:publish', 'manage:social:settings',
    'view:calendar',
    'view:reports',
    'view:alerts',
    'view:audit_logs',
    'view:system_health',
    'view:backups',
    'manage:users',
    'manage:settings',
  ],
  SECURITY_ADMIN: [
    'view:command_center',
    'view:security', 'manage:security',
    'view:awareness', 'manage:awareness',
    'view:phishing', 'manage:phishing',
    'view:calendar',
    'view:reports',
    'view:alerts',
    'view:audit_logs',
    'view:system_health',
    'view:backups',
  ],
  MANAGER: [
    'view:command_center',
    'view:employees:department',
    'view:departments:own',
    'view:cashiers:department',
    'view:awareness',
    'view:calendar',
    'view:reports:department',
    'view:alerts',
  ],
  MARKETING_LEAD: [
    'view:command_center',
    'view:social', 'manage:social:create', 'manage:social:approve', 'manage:social:publish', 'manage:social:settings',
    'view:calendar',
  ],
  CONTENT_CREATOR: [
    'view:command_center',
    'view:social', 'manage:social:create',
    'view:calendar',
  ],
  PUBLISHER: [
    'view:command_center',
    'view:social', 'manage:social:publish',
    'view:calendar',
  ],
  CASHIER: [
    'view:command_center',
    'view:cashiers:self',
    'view:employees:self',
    'view:awareness',
    'view:calendar',
  ],
  USER: [
    'view:command_center',
    'view:employees:self',
    'view:awareness',
    'view:calendar',
  ],
}

export function hasPermission(role: Role | undefined, permission: Permission): boolean {
  if (!role) return false
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false
}

export function hasAnyPermission(role: Role | undefined, permissions: Permission[]): boolean {
  return permissions.some((p) => hasPermission(role, p))
}

/** True for roles that see company-wide data rather than a scoped slice. */
export function isCompanyWide(role: Role | undefined): boolean {
  return role === 'ADMIN' || role === 'SECURITY_ADMIN'
}
