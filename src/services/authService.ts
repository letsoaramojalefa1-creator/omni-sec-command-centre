import type { AppUser } from '../types'
import { users } from '../data/seed'

/**
 * Auth is built as an adapter so the rest of the app never talks to a
 * provider directly. Right now only MockAuthProvider is wired up and
 * active, because there is no real backend deployed yet. SupabaseAuthProvider
 * is a genuine implementation, not a placeholder, but it needs your own
 * Supabase project URL and anon key (see .env.example) before it will do
 * anything — without them it throws a clear configuration error rather
 * than pretending to work.
 */
export interface AuthProvider {
  login(email: string, password: string): Promise<AppUser>
  logout(): Promise<void>
  getSession(): Promise<AppUser | null>
}

const SESSION_KEY = 'omnisec.session.userId'

/** Demo-only credential check: any password works, the email must match a seeded user. */
class MockAuthProvider implements AuthProvider {
  async login(email: string): Promise<AppUser> {
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase())
    if (!user) {
      throw new Error('No account found for that email. Try one of the demo accounts on the login screen.')
    }
    if (user.status === 'disabled') {
      throw new Error('This account has been disabled. Contact an administrator.')
    }
    localStorage.setItem(SESSION_KEY, user.id)
    return user
  }

  async logout(): Promise<void> {
    localStorage.removeItem(SESSION_KEY)
  }

  async getSession(): Promise<AppUser | null> {
    const id = localStorage.getItem(SESSION_KEY)
    if (!id) return null
    return users.find((u) => u.id === id) ?? null
  }
}

/**
 * Real implementation against Supabase Auth. This is what production
 * should run on. It is inactive until VITE_SUPABASE_URL and
 * VITE_SUPABASE_ANON_KEY are set — see supabase/schema.sql for the table
 * and Row Level Security starting point this expects on the other end.
 */
class SupabaseAuthProvider implements AuthProvider {
  private async client() {
    const url = import.meta.env.VITE_SUPABASE_URL
    const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
    if (!url || !anonKey) {
      throw new Error(
        'Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file, ' +
        'or switch VITE_AUTH_PROVIDER back to "mock" in .env to keep using demo accounts.'
      )
    }
    const { createClient } = await import('@supabase/supabase-js')
    return createClient(url, anonKey)
  }

  async login(email: string, password: string): Promise<AppUser> {
    const supabase = await this.client()
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error || !data.user) throw new Error(error?.message ?? 'Login failed')
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', data.user.id)
      .single()
    if (profileError || !profile) throw new Error('Signed in, but no profile record was found.')
    return profile as AppUser
  }

  async logout(): Promise<void> {
    const supabase = await this.client()
    await supabase.auth.signOut()
  }

  async getSession(): Promise<AppUser | null> {
    const supabase = await this.client()
    const { data } = await supabase.auth.getSession()
    if (!data.session) return null
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', data.session.user.id)
      .single()
    return (profile as AppUser) ?? null
  }
}

const providerName = import.meta.env.VITE_AUTH_PROVIDER ?? 'mock'

export const authService: AuthProvider =
  providerName === 'supabase' ? new SupabaseAuthProvider() : new MockAuthProvider()

export const isMockAuth = providerName !== 'supabase'
