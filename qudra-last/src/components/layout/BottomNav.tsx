/**
 * BottomNav — تنقّل الموبايل والتابلت (<1024) حسب الدور (UIUX_PLAN.md · 4.1).
 * كان يعرض خطوات المطابقة في كل الصفحات؛ الآن يعرض أقسام المساحة نفسها.
 */
import { useLocation, useNavigate } from 'react-router-dom'
import { useRole } from '../../contexts/useRole'
import { activeId, navFor } from './navConfig'
import styles from './BottomNav.module.css'

export function BottomNav() {
  const { role } = useRole()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const items = navFor(role)
  const mobileItems = items.filter((i) => i.mobile)
  const current = activeId(items, pathname)

  return (
    <nav className={styles.bottomNav} aria-label="التنقّل السفلي">
      <ul className={styles.navInner}>
        {mobileItems.map(({ id, label, short, path, icon: Icon }) => (
          <li key={id}>
            <a
              href={path}
              className={styles.navBtn}
              aria-current={current === id ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault()
                navigate(path)
              }}
            >
              <Icon size={22} strokeWidth={current === id ? 2.2 : 1.7} aria-hidden="true" />
              <span className={styles.navLabel}>{short ?? label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
