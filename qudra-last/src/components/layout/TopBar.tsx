/**
 * TopBar — الهيدر الموحّد (UIUX_PLAN.md · 4.1).
 *
 * - القرار 020: التنقّل في SideNav للمساحتين على ≥1024؛ الهيدر للبحث والحساب.
 * - شريط خطوات التقييم يظهر داخل مسار المحاكاة لأي دور (كان مربوطاً خطأً بدور الشركة).
 */
import { useLocation, useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { ROUTES } from '../../constants/routes'
import { useRole } from '../../contexts/useRole'
import { QudraLogo } from '../ui/QudraLogo'
import { AccountMenu } from './AccountMenu'
import { SPACE_HOME } from './navConfig'
import styles from './TopBar.module.css'

const STEPS = [
  { path: ROUTES.PROBLEM, label: 'المشكلة' },
  { path: ROUTES.CAPABILITIES, label: 'القدرات' },
  { path: ROUTES.SIMULATION, label: 'المحاكاة' },
  { path: ROUTES.EVALUATION, label: 'التقييم' },
  { path: ROUTES.SKILL_DNA, label: 'بصمة المهارة' },
  { path: ROUTES.RESULT, label: 'النتيجة' },
]

interface TopBarProps {
  onOpenSearch: () => void
}

export function TopBar({ onOpenSearch }: TopBarProps) {
  const { role } = useRole()
  const location = useLocation()
  const navigate = useNavigate()
  const pathname = location.pathname
  const currentStepIndex = STEPS.findIndex((s) => s.path === pathname)
  const isCompany = role === 'c'

  return (
    <header className={styles.topbar} data-space={isCompany ? 'company' : 'talent'}>
      <div className={styles.in}>
        <a
          href={SPACE_HOME[role]}
          className={styles.brand}
          onClick={(e) => {
            e.preventDefault()
            navigate(SPACE_HOME[role])
          }}
          aria-label="قُدرة — الرئيسية"
        >
          <QudraLogo size={28} aria-hidden="true" />
          <span className={styles.nm}>قُدرة</span>
        </a>

        <div className={styles.end}>
          <button type="button" className={styles.search} onClick={onOpenSearch} aria-label="بحث سريع (Ctrl+K)">
            <Search size={17} aria-hidden="true" />
            <span className={styles.searchLabel}>بحث سريع</span>
            <kbd className={styles.kbd}>Ctrl K</kbd>
          </button>
          <AccountMenu />
        </div>
      </div>

      {currentStepIndex !== -1 && (
        <div className={styles.stepper}>
          <nav className={styles.stepNav} aria-label="خطوات التقييم">
            <ol>
              {STEPS.map((s, idx) => {
                const isCurrent = idx === currentStepIndex
                const isDone = idx < currentStepIndex
                return (
                  <li key={s.path}>
                    <a
                      href={s.path}
                      className={styles.stepBtn}
                      data-state={isCurrent ? 'current' : isDone ? 'done' : 'todo'}
                      aria-current={isCurrent ? 'step' : undefined}
                      onClick={(e) => {
                        e.preventDefault()
                        navigate(s.path)
                      }}
                    >
                      <span className={styles.n}>{idx + 1}</span>
                      <span className={styles.stepLabel}>{s.label}</span>
                    </a>
                  </li>
                )
              })}
            </ol>
          </nav>
        </div>
      )}
    </header>
  )
}
