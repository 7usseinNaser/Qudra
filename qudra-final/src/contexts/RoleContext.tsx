import { useCallback, useEffect, useState, type ReactNode } from 'react'
import {
  type Role,
  type UserInfo,
  RoleContext,
} from './role-context-types'
import { useAuth } from './useAuth'

const DEFAULT_USER: UserInfo = {
  name: '',
  email: '',
  avatar: '؟',
  isAuthenticated: false,
  isEmailVerified: false,
}

export function RoleProvider({ children }: { children: ReactNode }) {
  const { user: authenticatedUser } = useAuth()
  const [role, setRole] = useState<Role>('c')
  const [user, setUser] = useState<UserInfo>(DEFAULT_USER)

  useEffect(() => {
    if (!authenticatedUser) {
      setUser(DEFAULT_USER)
      return
    }
    const name = authenticatedUser.fullName.trim()
    setUser({
      name: name || DEFAULT_USER.name,
      email: authenticatedUser.email,
      avatar: name.charAt(0) || DEFAULT_USER.avatar,
      isAuthenticated: true,
      isEmailVerified: authenticatedUser.isEmailVerified,
    })
  }, [authenticatedUser])

  const switchRole = useCallback((r: Role) => {
    setRole(r)
  }, [])

  const signup = useCallback((name: string, email: string) => {
    const trimmed = name.trim()
    const av = trimmed.charAt(0) || 'أ'
    setUser({
      name: trimmed || 'مستخدم جديد',
      email: email.trim(),
      avatar: av,
      // Registration is pending email verification; only backend login creates a session.
      isAuthenticated: false,
      isEmailVerified: false,
    })
  }, [])

  const login = useCallback((name: string, email: string, isEmailVerified: boolean) => {
    const trimmedName = name.trim()
    setUser((prev) => ({
      ...prev,
      name: trimmedName || prev.name,
      avatar: trimmedName.charAt(0) || prev.avatar,
      email: email.trim(),
      isAuthenticated: true,
      isEmailVerified,
    }))
  }, [])

  return (
    <RoleContext.Provider value={{ role, switchRole, user, signup, login }}>
      {children}
    </RoleContext.Provider>
  )
}
