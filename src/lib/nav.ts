import type { Permission } from '../types'
import {
  LayoutGrid, ShieldCheck, GraduationCap, Fish, Users, Building2,
  ShoppingCart, Share2, CalendarDays, FileBarChart, Bell, ScrollText,
  HeartPulse, DatabaseBackup, UserCog, Settings,
} from 'lucide-react'

export interface NavItem {
  label: string
  path: string
  icon: typeof LayoutGrid
  permissions: Permission[]
  description: string
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Command Center', path: '/', icon: LayoutGrid, permissions: ['view:command_center'], description: 'Everything OmniSec is watching, in one place' },
  { label: 'Security', path: '/security', icon: ShieldCheck, permissions: ['view:security'], description: 'Posture, alerts, incidents and identity signals' },
  { label: 'Awareness', path: '/awareness', icon: GraduationCap, permissions: ['view:awareness'], description: 'The CIA triad, training and the department leaderboard' },
  { label: 'Phishing', path: '/phishing', icon: Fish, permissions: ['view:phishing'], description: 'Simulation campaigns, results and GoPhish integration' },
  { label: 'Employees', path: '/employees', icon: Users, permissions: ['view:employees:all', 'view:employees:department', 'view:employees:self'], description: 'Performance, attendance and activity' },
  { label: 'Departments', path: '/departments', icon: Building2, permissions: ['view:departments:all', 'view:departments:own'], description: 'Department-level performance and training' },
  { label: 'Cashiers', path: '/cashiers', icon: ShoppingCart, permissions: ['view:cashiers:all', 'view:cashiers:department', 'view:cashiers:self'], description: 'Transactions, timestamps and exceptions' },
  { label: 'Social Media', path: '/social', icon: Share2, permissions: ['view:social'], description: 'Content workflow across every official channel' },
  { label: 'Calendar', path: '/calendar', icon: CalendarDays, permissions: ['view:calendar'], description: 'Posts, training, backups and maintenance in one view' },
  { label: 'Reports', path: '/reports', icon: FileBarChart, permissions: ['view:reports', 'view:reports:department'], description: 'Generate and export reports across every module' },
  { label: 'Alerts', path: '/alerts', icon: Bell, permissions: ['view:alerts'], description: 'Everything that currently needs attention' },
  { label: 'Audit Logs', path: '/audit-logs', icon: ScrollText, permissions: ['view:audit_logs'], description: 'Who did what, when, and from where' },
  { label: 'System Health', path: '/system-health', icon: HeartPulse, permissions: ['view:system_health'], description: 'Servers, database, API and integration status' },
  { label: 'Backups', path: '/backups', icon: DatabaseBackup, permissions: ['view:backups'], description: 'Backup history, status and retention' },
  { label: 'Users & Roles', path: '/users', icon: UserCog, permissions: ['manage:users'], description: 'Manage accounts, roles and department assignment' },
  { label: 'Settings', path: '/settings', icon: Settings, permissions: ['manage:settings'], description: 'Integrations, environment and account preferences' },
]
