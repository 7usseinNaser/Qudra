/**
 * navConfig — معمارية التنقّل حسب الدور (UIUX_PLAN.md · Phase 2).
 *
 * مصدر واحد لكل قوائم التنقّل: الشريط الجانبي (شركة)، الشريط العلوي (مهندس)،
 * الشريط السفلي (موبايل)، وقائمة الحساب. لا منطق أعمال هنا — مسارات وتسميات فقط.
 */
import type { LucideIcon } from 'lucide-react'
import {
  LayoutDashboard,
  FileQuestion,
  Users,
  KanbanSquare,
  Home,
  ShieldCheck,
  TrendingUp,
  Compass,
  UserPen,
  IdCard,
  Settings,
  Lock,
  Building2,
  Briefcase,
  MessagesSquare,
  UserRound,
} from 'lucide-react'
import type { Role } from '../../contexts/role-context-types'

export interface NavItem {
  id: string
  label: string
  /** تسمية مختصرة للشريط السفلي */
  short?: string
  path: string
  icon: LucideIcon
  /** مسارات إضافية تُعتبر داخل هذا القسم (لتمييز العنصر النشط) */
  match?: string[]
  /** يظهر في الشريط السفلي على الموبايل */
  mobile?: boolean
}

/** مساحة الجهة (v4): شريط جانبي بخمسة أقسام — المشكلة كائن واحد بتبويبات */
export const COMPANY_NAV: NavItem[] = [
  { id: 'home', label: 'الرئيسية', path: '/company', icon: LayoutDashboard, match: ['/company/overview', '/company/details', '/company/results', '/company/find-talent', '/company/jobs'], mobile: true },
  { id: 'problems', label: 'مشاكلي', path: '/problem/m15', icon: FileQuestion, match: ['/problem', '/problems', '/matching', '/company/challenges', '/company/team-builder', '/teams'], mobile: true },
  { id: 'candidates', label: 'المرشحون', path: '/company/candidates', icon: Users, match: ['/company/candidates', '/company/compare', '/company/invite', '/candidates', '/compare', '/re-ranking', '/pipeline'], mobile: true },
  { id: 'projects', label: 'المشاريع', path: '/workspace/m21', icon: KanbanSquare, match: ['/workspace'], mobile: true },
  { id: 'org', label: 'ملف الشركة', short: 'الشركة', path: '/organization', icon: Building2, match: ['/organization'], mobile: true },
]

/** الإجراء الأساسي لمساحة الشركة */
/* القرار 023: أسماء أبسط */
export const COMPANY_PRIMARY = { label: 'مشكلة جديدة', path: '/problem/new' }

/** الإجراء الأساسي لكل مساحة (زر الشريط الجانبي) */
export const SPACE_PRIMARY: Record<Role, { label: string; path: string }> = {
  c: COMPANY_PRIMARY,
  u: { label: 'أضف مشروعاً', path: '/profile/sources' },
}

export const SPACE_SHORT: Record<Role, string> = { c: 'للشركات', u: 'للمهندسين' }

/** مساحة الفرد (v4): شريط علوي بستة أقسام؛ على الموبايل خمسة و«ملفي» من الصورة الرمزية */
export const TALENT_NAV: NavItem[] = [
  { id: 'home', label: 'الرئيسية', path: '/home', icon: Home, match: ['/home'], mobile: true },
  { id: 'profile', label: 'ملفي', path: '/profile/master', icon: ShieldCheck, match: ['/profile', '/passport', '/skill-dna', '/evidence', '/github', '/import', '/projects', '/code-intel'] },
  { id: 'growth', label: 'تعلّم', path: '/next/overview', icon: TrendingUp, match: ['/next', '/learn', '/challenges', '/oral', '/simulation', '/evaluation', '/profile/gaps'], mobile: true },
  { id: 'opportunities', label: 'الفرص', path: '/opportunities/m17', icon: Compass, match: ['/opportunities', '/profile/opportunities'], mobile: true },
  { id: 'work', label: 'مشاريعي', path: '/workspace/m21', icon: Briefcase, match: ['/workspace', '/teams'], mobile: true },
  { id: 'community', label: 'المجتمع', path: '/community/overview', icon: MessagesSquare, match: ['/community'], mobile: true },
]

/** قائمة الحساب — مشتركة */
export const ACCOUNT_NAV: NavItem[] = [
  { id: 'mine', label: 'ملفي', path: '/profile/master', icon: UserRound },
  { id: 'edit', label: 'تعديل الملف الشخصي', path: '/profile/edit', icon: UserPen },
  { id: 'passport', label: 'جواز القدرات', path: '/passport', icon: IdCard },
  { id: 'privacy', label: 'الخصوصية والمشاركة', path: '/privacy/m25', icon: Lock },
  { id: 'settings', label: 'الإعدادات', path: '/settings/overview', icon: Settings },
]

export const SPACE_HOME: Record<Role, string> = {
  c: '/company',
  u: '/home',
}

export const SPACE_LABEL: Record<Role, string> = {
  c: 'مساحة الشركة',
  u: 'مساحة المهندس',
}

export function navFor(role: Role): NavItem[] {
  return role === 'c' ? COMPANY_NAV : TALENT_NAV
}

export function isActive(item: NavItem, pathname: string): boolean {
  if (pathname === item.path) return true
  const prefixes = item.match ?? [item.path]
  return prefixes.some((p) => pathname === p || pathname.startsWith(p + '/'))
}

/** يختار العنصر الأطول تطابقاً لتجنّب تفعيل عنصرين معاً */
export function activeId(items: NavItem[], pathname: string): string | undefined {
  let best: { id: string; len: number } | undefined
  for (const item of items) {
    const prefixes = [item.path, ...(item.match ?? [])]
    for (const p of prefixes) {
      if (pathname === p || pathname.startsWith(p + '/')) {
        if (!best || p.length > best.len) best = { id: item.id, len: p.length }
      }
    }
  }
  return best?.id
}
