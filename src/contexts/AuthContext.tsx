import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { AppUser, Permission } from '../types'
import { authService } from '../services/authService'
import { hasPermission } from '../services/rbac'

interface AuthContextValue {
  user: AppUser | null
  loading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  can: (permission: Permission) => boolean
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    authService.getSession()
      .then(setUser)
      .finally(() => setLoading(false))
  }, [])

  async function login(email: string, password: string) {
    setError(null)
    try {
      const loggedIn = await authService.login(email, password)
      setUser(loggedIn)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Login failed')
      throw e
    }
  }

  async function logout() {
    await authService.logout()
    setUser(null)
  }

  function can(permission: Permission) {
    return hasPermission(user?.role, permission)
  }

  return (
    <AuthContext.Provider value={{ user, loading, error, login, logout, can }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
