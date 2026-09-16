import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { ThemeProvider } from './contexts/ThemeContext'
import { RequireAuth } from './components/RequireAuth'
import { RequirePermission } from './components/RequirePermission'
import { AppLayout } from './layouts/AppLayout'

import { Login } from './pages/Login'
import { CommandCenter } from './pages/CommandCenter'
import { SecurityOverview } from './pages/security/SecurityOverview'
import { Awareness } from './pages/Awareness'
import { Phishing } from './pages/Phishing'
import { Employees } from './pages/Employees'
import { Departments } from './pages/Departments'
import { Cashiers } from './pages/Cashiers'
import { Social } from './pages/social/Social'
import { ContentCalendar } from './pages/ContentCalendar'
import { Reports } from './pages/Reports'
import { Alerts } from './pages/Alerts'
import { AuditLogs } from './pages/AuditLogs'
import { SystemHealth } from './pages/SystemHealth'
import { Backups } from './pages/Backups'
import { Users } from './pages/Users'
import { Settings } from './pages/Settings'
import { NotFound } from './pages/NotFound'

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route
              element={
                <RequireAuth>
                  <AppLayout />
                </RequireAuth>
              }
            >
              <Route index path="/" element={<CommandCenter />} />

              <Route path="/security" element={
                <RequirePermission anyOf={['view:security']}><SecurityOverview /></RequirePermission>
              } />
              <Route path="/awareness" element={
                <RequirePermission anyOf={['view:awareness']}><Awareness /></RequirePermission>
              } />
              <Route path="/phishing" element={
                <RequirePermission anyOf={['view:phishing']}><Phishing /></RequirePermission>
              } />
              <Route path="/employees" element={
                <RequirePermission anyOf={['view:employees:all', 'view:employees:department', 'view:employees:self']}><Employees /></RequirePermission>
              } />
              <Route path="/departments" element={
                <RequirePermission anyOf={['view:departments:all', 'view:departments:own']}><Departments /></RequirePermission>
              } />
              <Route path="/cashiers" element={
                <RequirePermission anyOf={['view:cashiers:all', 'view:cashiers:department', 'view:cashiers:self']}><Cashiers /></RequirePermission>
              } />
              <Route path="/social" element={
                <RequirePermission anyOf={['view:social']}><Social /></RequirePermission>
              } />
              <Route path="/calendar" element={
                <RequirePermission anyOf={['view:calendar']}><ContentCalendar /></RequirePermission>
              } />
              <Route path="/reports" element={
                <RequirePermission anyOf={['view:reports', 'view:reports:department']}><Reports /></RequirePermission>
              } />
              <Route path="/alerts" element={
                <RequirePermission anyOf={['view:alerts']}><Alerts /></RequirePermission>
              } />
              <Route path="/audit-logs" element={
                <RequirePermission anyOf={['view:audit_logs']}><AuditLogs /></RequirePermission>
              } />
              <Route path="/system-health" element={
                <RequirePermission anyOf={['view:system_health']}><SystemHealth /></RequirePermission>
              } />
              <Route path="/backups" element={
                <RequirePermission anyOf={['view:backups']}><Backups /></RequirePermission>
              } />
              <Route path="/users" element={
                <RequirePermission anyOf={['manage:users']}><Users /></RequirePermission>
              } />
              <Route path="/settings" element={
                <RequirePermission anyOf={['manage:settings']}><Settings /></RequirePermission>
              } />

              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}
