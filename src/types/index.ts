// ---------------------------------------------------------------------------
// Roles & permissions
// ---------------------------------------------------------------------------

export type Role =
  | 'ADMIN'
  | 'SECURITY_ADMIN'
  | 'MANAGER'
  | 'MARKETING_LEAD'
  | 'CONTENT_CREATOR'
  | 'PUBLISHER'
  | 'CASHIER'
  | 'USER'

export type Permission =
  | 'view:command_center'
  | 'view:security'
  | 'manage:security'
  | 'view:awareness'
  | 'manage:awareness'
  | 'view:phishing'
  | 'manage:phishing'
  | 'view:employees:all'
  | 'view:employees:department'
  | 'view:employees:self'
  | 'view:departments:all'
  | 'view:departments:own'
  | 'view:cashiers:all'
  | 'view:cashiers:department'
  | 'view:cashiers:self'
  | 'view:social'
  | 'manage:social:create'
  | 'manage:social:approve'
  | 'manage:social:publish'
  | 'manage:social:settings'
  | 'view:calendar'
  | 'view:reports'
  | 'view:reports:department'
  | 'view:alerts'
  | 'view:audit_logs'
  | 'view:system_health'
  | 'view:backups'
  | 'manage:users'
  | 'manage:settings'

export const ROLE_LABELS: Record<Role, string> = {
  ADMIN: 'Administrator',
  SECURITY_ADMIN: 'Security Administrator',
  MANAGER: 'Manager',
  MARKETING_LEAD: 'Marketing Lead',
  CONTENT_CREATOR: 'Content Creator',
  PUBLISHER: 'Publisher',
  CASHIER: 'Cashier',
  USER: 'User',
}

// ---------------------------------------------------------------------------
// People & departments
// ---------------------------------------------------------------------------

export interface AppUser {
  id: string
  name: string
  email: string
  role: Role
  departmentId: string | null
  status: 'active' | 'disabled'
  lastLogin: string | null
  avatarInitials: string
  mfaEnabled: boolean
}

export interface Department {
  id: string
  name: string
  managerId: string | null
  employeeCount: number
  securityScore: number
  trainingCompletion: number
  phishingPassRate: number
}

export interface Employee {
  id: string
  userId: string
  name: string
  departmentId: string
  role: string
  performanceScore: number
  attendanceRate: number
  lastActive: string
}

export interface AttendanceRecord {
  id: string
  employeeId: string
  date: string
  clockIn: string | null
  clockOut: string | null
  status: 'on_time' | 'late' | 'absent' | 'on_site'
}

export interface CashierActivity {
  id: string
  employeeId: string
  date: string
  transactions: number
  avgTransactionSeconds: number
  salesVsTargetPct: number
  exceptions: number
}

// ---------------------------------------------------------------------------
// Security
// ---------------------------------------------------------------------------

export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'informational'

export interface SecurityAlert {
  id: string
  title: string
  description: string
  severity: Severity
  source: string
  createdAt: string
  status: 'open' | 'investigating' | 'resolved'
}

export interface SecurityPosture {
  mfaAdoptionPct: number
  conditionalAccessBlocks7d: number
  patchComplianceOverdue: number
  openIncidents: number
  vulnerabilitiesHigh: number
}

export interface TrainingModule {
  id: string
  title: string
  category: string
  durationMinutes: number
}

export interface TrainingProgress {
  id: string
  userId: string
  moduleId: string
  status: 'not_started' | 'in_progress' | 'completed'
  score: number | null
  completedAt: string | null
}

export interface PhishingCampaign {
  id: string
  name: string
  template: string
  launchedAt: string
  status: 'draft' | 'running' | 'completed'
  sent: number
  opened: number
  clicked: number
  dataSubmitted: number
  reported: number
  targetDepartmentId: string | null
}

export interface LeaderboardEntry {
  departmentId: string
  points: number
  phishingPassRate: number
  trainingCompletion: number
}

// ---------------------------------------------------------------------------
// Social media
// ---------------------------------------------------------------------------

export type SocialPlatform = 'facebook' | 'instagram' | 'tiktok' | 'whatsapp'

export type IntegrationStatus =
  | 'connected'
  | 'pending'
  | 'not_connected'
  | 'api_required'
  | 'manual_publishing'

export interface SocialAccount {
  platform: SocialPlatform
  label: string
  url: string
  followers: number
  integrationStatus: IntegrationStatus
}

export type ContentStatus =
  | 'draft'
  | 'review'
  | 'approved'
  | 'scheduled'
  | 'published'

export interface SocialPost {
  id: string
  caption: string
  platforms: SocialPlatform[]
  status: ContentStatus
  createdBy: string
  approvedBy: string | null
  publishedAt: string | null
  scheduledFor: string | null
  campaignTag: string | null
  metrics: { reach: number; engagement: number } | null
}

// ---------------------------------------------------------------------------
// Calendar
// ---------------------------------------------------------------------------

export type CalendarCategory =
  | 'social'
  | 'security_awareness'
  | 'phishing'
  | 'backup'
  | 'maintenance'
  | 'meeting'
  | 'department'

export interface CalendarEvent {
  id: string
  title: string
  date: string
  category: CalendarCategory
  departmentId: string | null
}

// ---------------------------------------------------------------------------
// Ops: alerts, audit, system health, backups
// ---------------------------------------------------------------------------

export interface AuditLogEntry {
  id: string
  timestamp: string
  userId: string
  action: string
  resource: string
  ip: string
  result: 'success' | 'failure'
  severity: Severity
}

export interface SystemHealthItem {
  id: string
  name: string
  category: 'server' | 'database' | 'api' | 'integration'
  status: 'healthy' | 'degraded' | 'down'
  detail: string
  lastCheck: string
}

export interface BackupRecord {
  id: string
  target: string
  startedAt: string
  status: 'success' | 'failed' | 'running'
  sizeGb: number
  destination: string
}

export interface Report {
  id: string
  name: string
  category: string
  generatedAt: string
  range: string
}
