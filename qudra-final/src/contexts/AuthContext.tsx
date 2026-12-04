/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useState, type ReactNode } from 'react'
import type { User } from '../services/types'
import { AuthService } from '../services/auth.service'
<<<<<<< HEAD
=======
import { QudraStore } from '../services/store'
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8

export interface AuthContextValue {
  user: User | null
  token: string | null
  loading: boolean
<<<<<<< HEAD
  refreshSession: () => Promise<User | null>
=======
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
  signOut: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue>({
  user: null,
  token: null,
  loading: false,
<<<<<<< HEAD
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
=======
  signOut: async () => {},
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => QudraStore.getUser())
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('qudra_auth_token'))
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Sync with remote FastAPI backend if user token exists
    let active = true
    AuthService.getCurrentUser().then((u) => {
      if (active) setUser(u)
    }).catch(() => {})
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8

    return () => {
      active = false
    }
<<<<<<< HEAD
  }, [token])
=======
  }, [])
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8

  const handleSignOut = async () => {
    setLoading(true)
    await AuthService.logout()
    localStorage.removeItem('qudra_auth_token')
    setToken(null)
<<<<<<< HEAD
    setUser(null)
=======
    setUser(QudraStore.getUser())
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
    setLoading(false)
  }

  return (
<<<<<<< HEAD
    <AuthContext.Provider value={{ user, token, loading, refreshSession, signOut: handleSignOut }}>
=======
    <AuthContext.Provider value={{ user, token, loading, signOut: handleSignOut }}>
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
      {children}
    </AuthContext.Provider>
  )
}

export { useAuth } from './useAuth'
