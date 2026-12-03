/**
 * SideNav: تنقّل المساحة على الشاشات ≥1024 (للشركة والمهندس).
 * أداة عمل: الأقسام عمودياً، والإجراء الأساسي للمساحة في الأعلى.
 * (UIUX: وُحّد هيكل المساحتين؛ كان المهندس بتنقّل علوي مزدحم على 1024-1280.)
 */
import { useLocation, useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { QudraLogo } from '../ui/QudraLogo'
import { useRole } from '../../contexts/useRole'
import { SPACE_HOME, SPACE_LABEL, SPACE_PRIMARY, SPACE_SHORT, activeId, navFor } from './navConfig'
import styles from './SideNav.module.css'

export function SideNav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { role } = useRole()
  const items = navFor(role)
  const primary = SPACE_PRIMARY[role]
  const current = activeId(items, pathname)

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault()
    navigate(path)
  }

  return (
    <aside className={styles.side} aria-label={`تنقّل ${SPACE_LABEL[role]}`}>
      <a href={SPACE_HOME[role]} className={styles.brand} onClick={(e) => go(e, SPACE_HOME[role])} aria-label="قُدرة، الرئيسية">
        <QudraLogo size={28} aria-hidden="true" />
        <span className={styles.nm}>قُدرة</span>
        <span className={styles.space}>{SPACE_SHORT[role]}</span>
      </a>

      {/* على صفحة الإجراء نفسه وعلى لوحة المساحة يصير الزر نغمياً (القرار 021)، حتى يبقى زر الشاشة الرئيسي واحداً */}
      <a
        href={primary.path}
        className={styles.cta}
        data-here={pathname === primary.path || pathname === SPACE_HOME[role] || undefined}
        aria-current={pathname === primary.path ? 'page' : undefined}
        onClick={(e) => go(e, primary.path)}
      >
        <Plus size={18} aria-hidden="true" />
        <span>{primary.label}</span>
      </a>

      <nav className={styles.nav} aria-label={`أقسام ${SPACE_LABEL[role]}`}>
        <ul>
          {items.map(({ id, label, path, icon: Icon }) => (
            <li key={id}>
              <a
                href={path}
                className={styles.link}
                aria-current={current === id ? 'page' : undefined}
                onClick={(e) => go(e, path)}
              >
                <Icon size={18} aria-hidden="true" />
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
