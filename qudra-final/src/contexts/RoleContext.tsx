<<<<<<< HEAD
import { useCallback, useEffect, useState, type ReactNode } from 'react'
=======
import { useCallback, useState, type ReactNode } from 'react'
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
import {
  type Role,
  type UserInfo,
  RoleContext,
} from './role-context-types'
<<<<<<< HEAD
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

=======

const DEFAULT_USER: UserInfo = {
  name: 'أحمد السعيد',
  email: 'ahmed@example.com',
  avatar: 'أ',
  isAuthenticated: false,
}

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>('c')
  const [user, setUser] = useState<UserInfo>(DEFAULT_USER)

>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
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
<<<<<<< HEAD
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
=======
<<<<<<< HEAD
      // Registration is pending email verification; only backend login creates a session.
      isAuthenticated: false,
=======
      isAuthenticated: true,
>>>>>>> 66e35f0773688226e2c1600a4e3aec4150aa1a84
    })
  }, [])

  const login = useCallback((email: string) => {
    setUser((prev) => ({
      ...prev,
      email: email.trim(),
      isAuthenticated: true,
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
    }))
  }, [])

  return (
    <RoleContext.Provider value={{ role, switchRole, user, signup, login }}>
      {children}
    </RoleContext.Provider>
  )
}
