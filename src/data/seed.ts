import type {
  AppUser, Department, Employee, AttendanceRecord, CashierActivity,
  SecurityAlert, SecurityPosture, TrainingModule, TrainingProgress,
  PhishingCampaign, LeaderboardEntry, SocialAccount, SocialPost,
  CalendarEvent, AuditLogEntry, SystemHealthItem, BackupRecord, Report,
} from '../types'

// All data in this file is illustrative demo data seeded for this build.
// Nothing here is read from a live system yet. Swap the functions in
// services/*.ts for real API/Supabase calls when those are connected —
// the page components don't need to change, they just consume the
// service layer.

export const departments: Department[] = [
  { id: 'dep-sales', name: 'Sales floor', managerId: 'usr-thabang', employeeCount: 6, securityScore: 81, trainingCompletion: 78, phishingPassRate: 82 },
  { id: 'dep-warehouse', name: 'Warehouse', managerId: 'usr-palesa', employeeCount: 4, securityScore: 89, trainingCompletion: 96, phishingPassRate: 96 },
  { id: 'dep-admin', name: 'Admin & Finance', managerId: 'usr-sipho', employeeCount: 3, securityScore: 85, trainingCompletion: 85, phishingPassRate: 89 },
  { id: 'dep-it', name: 'IT & Security', managerId: 'usr-jeff', employeeCount: 2, securityScore: 94, trainingCompletion: 100, phishingPassRate: 94 },
  { id: 'dep-marketing', name: 'Marketing', managerId: 'usr-lerato', employeeCount: 2, securityScore: 83, trainingCompletion: 80, phishingPassRate: 85 },
]

export const users: AppUser[] = [
  { id: 'usr-jeff', name: 'Jeff Letsoara', email: 'jeff@tfsgroupfs.co.za', role: 'ADMIN', departmentId: 'dep-it', status: 'active', lastLogin: '2026-09-16T07:58:00Z', avatarInitials: 'JL', mfaEnabled: true },
  { id: 'usr-security', name: 'Naledi Khumalo', email: 'naledi@tfsgroupfs.co.za', role: 'SECURITY_ADMIN', departmentId: 'dep-it', status: 'active', lastLogin: '2026-09-16T08:10:00Z', avatarInitials: 'NK', mfaEnabled: true },
  { id: 'usr-thabang', name: 'Thabang Mokoena', email: 'thabang@tfsgroupfs.co.za', role: 'MANAGER', departmentId: 'dep-sales', status: 'active', lastLogin: '2026-09-16T07:52:00Z', avatarInitials: 'TM', mfaEnabled: true },
  { id: 'usr-lerato', name: 'Lerato Dube', email: 'lerato@tfsgroupfs.co.za', role: 'MARKETING_LEAD', departmentId: 'dep-marketing', status: 'active', lastLogin: '2026-09-15T16:20:00Z', avatarInitials: 'LD', mfaEnabled: true },
  { id: 'usr-content', name: 'Katlego Sithole', email: 'katlego@tfsgroupfs.co.za', role: 'CONTENT_CREATOR', departmentId: 'dep-marketing', status: 'active', lastLogin: '2026-09-15T14:05:00Z', avatarInitials: 'KS', mfaEnabled: false },
  { id: 'usr-publisher', name: 'Boitumelo Nkosi', email: 'boitumelo@tfsgroupfs.co.za', role: 'PUBLISHER', departmentId: 'dep-marketing', status: 'active', lastLogin: '2026-09-15T13:40:00Z', avatarInitials: 'BN', mfaEnabled: true },
  { id: 'usr-palesa', name: 'Palesa Nthai', email: 'palesa@tfsgroupfs.co.za', role: 'CASHIER', departmentId: 'dep-warehouse', status: 'active', lastLogin: '2026-09-16T07:49:00Z', avatarInitials: 'PN', mfaEnabled: true },
  { id: 'usr-sipho', name: 'Sipho Khoza', email: 'sipho@tfsgroupfs.co.za', role: 'USER', departmentId: 'dep-admin', status: 'active', lastLogin: '2026-09-16T08:10:00Z', avatarInitials: 'SK', mfaEnabled: false },
]

export const employees: Employee[] = [
  { id: 'emp-1', userId: 'usr-thabang', name: 'Thabang Mokoena', departmentId: 'dep-sales', role: 'Sales floor manager', performanceScore: 88, attendanceRate: 97, lastActive: '2026-09-16T07:52:00Z' },
  { id: 'emp-2', userId: 'usr-palesa', name: 'Palesa Nthai', departmentId: 'dep-warehouse', role: 'Cashier', performanceScore: 91, attendanceRate: 98, lastActive: '2026-09-16T07:49:00Z' },
  { id: 'emp-3', userId: 'usr-sipho', name: 'Sipho Khoza', departmentId: 'dep-admin', role: 'Finance clerk', performanceScore: 79, attendanceRate: 91, lastActive: '2026-09-16T08:10:00Z' },
  { id: 'emp-4', userId: 'usr-lerato', name: 'Lerato Dube', departmentId: 'dep-marketing', role: 'Marketing lead', performanceScore: 86, attendanceRate: 95, lastActive: '2026-09-15T16:20:00Z' },
  { id: 'emp-5', userId: 'usr-jeff', name: 'Jeff Letsoara', departmentId: 'dep-it', role: 'IT Support Technician', performanceScore: 93, attendanceRate: 99, lastActive: '2026-09-16T07:58:00Z' },
]

export const attendance: AttendanceRecord[] = [
  { id: 'att-1', employeeId: 'emp-1', date: '2026-09-16', clockIn: '07:52', clockOut: null, status: 'on_site' },
  { id: 'att-2', employeeId: 'emp-2', date: '2026-09-16', clockIn: '07:49', clockOut: null, status: 'on_site' },
  { id: 'att-3', employeeId: 'emp-3', date: '2026-09-16', clockIn: '08:10', clockOut: null, status: 'late' },
  { id: 'att-4', employeeId: 'emp-5', date: '2026-09-16', clockIn: '07:58', clockOut: null, status: 'on_time' },
]

export const cashierActivity: CashierActivity[] = [
  { id: 'ca-1', employeeId: 'emp-2', date: '2026-09-16', transactions: 74, avgTransactionSeconds: 102, salesVsTargetPct: 8, exceptions: 0 },
  { id: 'ca-2', employeeId: 'emp-2', date: '2026-09-15', transactions: 68, avgTransactionSeconds: 96, salesVsTargetPct: 3, exceptions: 1 },
  { id: 'ca-3', employeeId: 'emp-1', date: '2026-09-16', transactions: 51, avgTransactionSeconds: 88, salesVsTargetPct: 5, exceptions: 0 },
]

export const securityPosture: SecurityPosture = {
  mfaAdoptionPct: 92,
  conditionalAccessBlocks7d: 5,
  patchComplianceOverdue: 2,
  openIncidents: 1,
  vulnerabilitiesHigh: 3,
}

export const securityAlerts: SecurityAlert[] = [
  { id: 'alrt-1', title: 'Login anomaly', description: 'Sign-in from an unfamiliar device, flagged by Conditional Access.', severity: 'high', source: 'Entra ID', createdAt: '2026-09-16T06:40:00Z', status: 'investigating' },
  { id: 'alrt-2', title: 'Disk usage warning', description: 'Log Analytics VM disk usage above 70% for 3 days.', severity: 'medium', source: 'System Health', createdAt: '2026-09-15T22:00:00Z', status: 'open' },
  { id: 'alrt-3', title: 'Phishing simulation anomaly', description: 'Sales floor click-through rate rose 12% this cycle.', severity: 'low', source: 'GoPhish', createdAt: '2026-09-14T09:00:00Z', status: 'resolved' },
]

export const trainingModules: TrainingModule[] = [
  { id: 'tm-1', title: 'Password security', category: 'Confidentiality', durationMinutes: 8 },
  { id: 'tm-2', title: 'Multi-factor authentication', category: 'Confidentiality', durationMinutes: 6 },
  { id: 'tm-3', title: 'Spotting phishing emails', category: 'Confidentiality', durationMinutes: 10 },
  { id: 'tm-4', title: 'Social engineering', category: 'Confidentiality', durationMinutes: 9 },
  { id: 'tm-5', title: 'Spotting a fake invoice', category: 'Integrity', durationMinutes: 7 },
  { id: 'tm-6', title: 'Safe browsing', category: 'Availability', durationMinutes: 6 },
  { id: 'tm-7', title: 'Physical security & badge sharing', category: 'Confidentiality', durationMinutes: 5 },
  { id: 'tm-8', title: 'Incident reporting', category: 'Availability', durationMinutes: 6 },
]

export const trainingProgress: TrainingProgress[] = [
  { id: 'tp-1', userId: 'usr-palesa', moduleId: 'tm-1', status: 'completed', score: 100, completedAt: '2026-09-01T10:00:00Z' },
  { id: 'tp-2', userId: 'usr-palesa', moduleId: 'tm-3', status: 'completed', score: 90, completedAt: '2026-09-05T10:00:00Z' },
  { id: 'tp-3', userId: 'usr-palesa', moduleId: 'tm-5', status: 'in_progress', score: null, completedAt: null },
  { id: 'tp-4', userId: 'usr-sipho', moduleId: 'tm-1', status: 'completed', score: 80, completedAt: '2026-08-20T10:00:00Z' },
  { id: 'tp-5', userId: 'usr-sipho', moduleId: 'tm-3', status: 'not_started', score: null, completedAt: null },
]

export const phishingCampaigns: PhishingCampaign[] = [
  { id: 'pc-1', name: 'Q3 baseline - invoice lure', template: 'Fake supplier invoice', launchedAt: '2026-08-10T09:00:00Z', status: 'completed', sent: 22, opened: 14, clicked: 4, dataSubmitted: 1, reported: 9, targetDepartmentId: null },
  { id: 'pc-2', name: 'September cycle - courier notice', template: 'Fake courier delivery', launchedAt: '2026-09-10T09:00:00Z', status: 'completed', sent: 22, opened: 11, clicked: 2, dataSubmitted: 0, reported: 13, targetDepartmentId: null },
  { id: 'pc-3', name: 'October cycle - payroll update', template: 'Fake HR payroll link', launchedAt: '2026-10-05T09:00:00Z', status: 'draft', sent: 0, opened: 0, clicked: 0, dataSubmitted: 0, reported: 0, targetDepartmentId: null },
]

export const leaderboard: LeaderboardEntry[] = [
  { departmentId: 'dep-warehouse', points: 96, phishingPassRate: 96, trainingCompletion: 96 },
  { departmentId: 'dep-it', points: 94, phishingPassRate: 94, trainingCompletion: 100 },
  { departmentId: 'dep-admin', points: 87, phishingPassRate: 89, trainingCompletion: 85 },
  { departmentId: 'dep-marketing', points: 84, phishingPassRate: 85, trainingCompletion: 80 },
  { departmentId: 'dep-sales', points: 80, phishingPassRate: 82, trainingCompletion: 78 },
]

export const socialAccounts: SocialAccount[] = [
  { platform: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/tfsgroupfs', followers: 4180, integrationStatus: 'api_required' },
  { platform: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/tfsgroupfs/', followers: 2940, integrationStatus: 'api_required' },
  { platform: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@tfsgroupfs', followers: 1205, integrationStatus: 'not_connected' },
  { platform: 'whatsapp', label: 'WhatsApp Channel', url: 'https://whatsapp.com/channel/0029VbBEKC3HwXb800NXHM3T', followers: 612, integrationStatus: 'manual_publishing' },
]

export const socialPosts: SocialPost[] = [
  { id: 'sp-1', caption: 'Spring hardware sale starts this weekend — up to 20% off power tools.', platforms: ['facebook', 'instagram'], status: 'published', createdBy: 'usr-content', approvedBy: 'usr-lerato', publishedAt: '2026-09-10T10:00:00Z', scheduledFor: null, campaignTag: 'spring-sale', metrics: { reach: 8200, engagement: 410 } },
  { id: 'sp-2', caption: 'New stock alert: cordless drill sets just landed.', platforms: ['instagram', 'tiktok'], status: 'scheduled', createdBy: 'usr-content', approvedBy: 'usr-lerato', publishedAt: null, scheduledFor: '2026-09-18T09:00:00Z', campaignTag: null, metrics: null },
  { id: 'sp-3', caption: 'Behind the counter: how our team preps for the morning rush.', platforms: ['tiktok'], status: 'review', createdBy: 'usr-content', approvedBy: null, publishedAt: null, scheduledFor: null, campaignTag: null, metrics: null },
  { id: 'sp-4', caption: 'Reminder: WhatsApp Channel members get first look at weekend specials.', platforms: ['whatsapp'], status: 'draft', createdBy: 'usr-content', approvedBy: null, publishedAt: null, scheduledFor: null, campaignTag: null, metrics: null },
]

export const calendarEvents: CalendarEvent[] = [
  { id: 'ce-1', title: 'Spring sale post goes live', date: '2026-09-18', category: 'social', departmentId: 'dep-marketing' },
  { id: 'ce-2', title: 'Phishing cycle: payroll update', date: '2026-10-05', category: 'phishing', departmentId: null },
  { id: 'ce-3', title: 'Nightly backup window', date: '2026-09-17', category: 'backup', departmentId: null },
  { id: 'ce-4', title: 'Awareness session: fake invoices', date: '2026-09-19', category: 'security_awareness', departmentId: null },
  { id: 'ce-5', title: 'Warehouse stock count', date: '2026-09-20', category: 'department', departmentId: 'dep-warehouse' },
  { id: 'ce-6', title: 'Server patch maintenance window', date: '2026-09-21', category: 'maintenance', departmentId: null },
]

export const auditLogs: AuditLogEntry[] = [
  { id: 'al-1', timestamp: '2026-09-16T07:58:00Z', userId: 'usr-jeff', action: 'Login', resource: 'Auth', ip: '10.0.4.21', result: 'success', severity: 'informational' },
  { id: 'al-2', timestamp: '2026-09-16T06:40:00Z', userId: 'usr-thabang', action: 'Failed login', resource: 'Auth', ip: '41.13.x.x', result: 'failure', severity: 'medium' },
  { id: 'al-3', timestamp: '2026-09-15T16:22:00Z', userId: 'usr-lerato', action: 'Approved social post', resource: 'sp-1', ip: '10.0.4.30', result: 'success', severity: 'informational' },
  { id: 'al-4', timestamp: '2026-09-15T09:12:00Z', userId: 'usr-security', action: 'Launched phishing campaign', resource: 'pc-2', ip: '10.0.4.10', result: 'success', severity: 'informational' },
  { id: 'al-5', timestamp: '2026-09-14T14:00:00Z', userId: 'usr-jeff', action: 'Changed user role', resource: 'usr-publisher', ip: '10.0.4.21', result: 'success', severity: 'medium' },
]

export const systemHealth: SystemHealthItem[] = [
  { id: 'sh-1', name: 'Core services VM', category: 'server', status: 'healthy', detail: 'CPU 32% · Disk 58%', lastCheck: '2026-09-16T08:00:00Z' },
  { id: 'sh-2', name: 'Log Analytics VM', category: 'server', status: 'degraded', detail: 'Disk 74%, trending up', lastCheck: '2026-09-16T08:00:00Z' },
  { id: 'sh-3', name: 'Primary database', category: 'database', status: 'healthy', detail: 'Latency 12ms avg', lastCheck: '2026-09-16T08:00:00Z' },
  { id: 'sh-4', name: 'GoPhish integration', category: 'integration', status: 'down', detail: 'Not connected — see Settings', lastCheck: '2026-09-16T08:00:00Z' },
  { id: 'sh-5', name: 'Social platform APIs', category: 'integration', status: 'degraded', detail: 'Pending platform approval', lastCheck: '2026-09-16T08:00:00Z' },
]

export const backups: BackupRecord[] = [
  { id: 'bk-1', target: 'Core services VM', startedAt: '2026-09-16T02:00:00Z', status: 'success', sizeGb: 12.4, destination: 'Azure Blob (cool tier)' },
  { id: 'bk-2', target: 'Primary database', startedAt: '2026-09-16T02:15:00Z', status: 'success', sizeGb: 3.1, destination: 'Azure Blob (cool tier)' },
  { id: 'bk-3', target: 'Log Analytics VM', startedAt: '2026-09-15T02:00:00Z', status: 'failed', sizeGb: 0, destination: 'Azure Blob (cool tier)' },
]

export const reports: Report[] = [
  { id: 'rp-1', name: 'Security posture — September', category: 'Cybersecurity', generatedAt: '2026-09-15T10:00:00Z', range: '1–15 Sep 2026' },
  { id: 'rp-2', name: 'Phishing cycle results — September', category: 'Phishing', generatedAt: '2026-09-11T10:00:00Z', range: 'Sep cycle' },
  { id: 'rp-3', name: 'Department performance — August', category: 'Departments', generatedAt: '2026-09-01T10:00:00Z', range: 'Aug 2026' },
]
