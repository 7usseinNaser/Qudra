import { createContext } from 'react'

export type Role = 'c' | 'u'

export interface UserInfo {
  name: string
  email: string
  avatar: string
  isAuthenticated: boolean
<<<<<<< HEAD
  isEmailVerified: boolean
=======
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
}

export interface RoleContextValue {
  role: Role
  switchRole: (r: Role) => void
  user: UserInfo
  signup: (name: string, email: string) => void
<<<<<<< HEAD
  login: (name: string, email: string, isEmailVerified: boolean) => void
=======
  login: (email: string) => void
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
}

export const RoleContext = createContext<RoleContextValue | undefined>(undefined)
