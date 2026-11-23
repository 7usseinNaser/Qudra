import { useState, useEffect } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { TopBar } from './TopBar'
import { SideNav } from './SideNav'
import { BottomNav } from './BottomNav'
import { RouteTransition } from './RouteTransition'
import { CmdPalette } from '../overlays'
import { ErrorBoundary } from '../patterns/ErrorBoundary'
import { useRole } from '../../contexts/useRole'
import styles from './MainLayout.module.css'

/**
 * MainLayout — AppShell حسب الدور (UIUX_PLAN.md · 4.1).
 * القرار 020: شريط جانبي للمساحتين (≥1024) · الموبايل والتابلت: BottomNav حسب الدور.
 */
export function MainLayout() {
  const [cmdOpen, setCmdOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { role } = useRole()
  const isCompany = role === 'c'

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        setCmdOpen((prev) => !prev)
      }
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <div className={styles.layout} data-space={isCompany ? 'company' : 'talent'} dir="rtl">
      <SideNav />
      <div className={styles.column}>
        <TopBar onOpenSearch={() => setCmdOpen(true)} />
        <main id="mainC" className={styles.main} tabIndex={-1}>
          <ErrorBoundary resetKeys={[location.pathname]}>
            <RouteTransition>
              <Outlet />
            </RouteTransition>
          </ErrorBoundary>
        </main>
      </div>
      <BottomNav />
      <CmdPalette open={cmdOpen} onClose={() => setCmdOpen(false)} onNavigate={navigate} />
    </div>
  )
}
