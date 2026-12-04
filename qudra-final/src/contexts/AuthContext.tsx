/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useState, type ReactNode } from 'react'
import type { User } from '../services/types'
import { AuthService } from '../services/auth.service'

export interface AuthContextValue {
  user: User | null
  token: string | null
  loading: boolean
  refreshSession: () => Promise<User | null>
  signOut: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue>({
  user: null,
  token: null,
  loading: false,
  refreshSession: async () => null,
  signOut: async () => {},
})

function readStoredToken(): string | null {
  try {
    return localStorage.getItem('qudra_auth_token')
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(readStoredToken)
  const [loading, setLoading] = useState(Boolean(readStoredToken()))

  const refreshSession = async () => {
    const storedToken = readStoredToken()
    setToken(storedToken)
    if (!storedToken) {
      setUser(null)
      setLoading(false)
      return null
    }

    setLoading(true)
    try {
      const currentUser = await AuthService.getCurrentUser()
      setUser(currentUser)
      return currentUser
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!token) {
      setUser(null)
      setLoading(false)
      return
    }

    let active = true
    setLoading(true)
    AuthService.getCurrentUser().then((u) => {
      if (active) setUser(u)
    }).catch(() => {
      if (active) setUser(null)
    }).finally(() => {
      if (active) setLoading(false)
    })

    return () => {
      active = false
    }
  }, [token])

  const handleSignOut = async () => {
    setLoading(true)
    await AuthService.logout()
    localStorage.removeItem('qudra_auth_token')
    setToken(null)
    setUser(null)
    setLoading(false)
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, refreshSession, signOut: handleSignOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export { useAuth } from './useAuth'
