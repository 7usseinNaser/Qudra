/**
 * AccountMenu — قائمة الحساب: الهوية، تبديل المساحة، روابط الحساب، المظهر.
 * تحل محل مفتاح «مهندس/شركة» الظاهر في الهيدر (UIUX_PLAN.md · P1-15).
 */
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronDown, Moon, Sun } from 'lucide-react'
import { useRole } from '../../contexts/useRole'
import { useTheme } from '../../contexts/useTheme'
import type { Role } from '../../contexts/role-context-types'
import { ProfileEditorService } from '../../services/profile-editor.service'
import { ACCOUNT_NAV, SPACE_HOME, SPACE_LABEL } from './navConfig'
import styles from './AccountMenu.module.css'

export function AccountMenu() {
  const { role, switchRole } = useRole()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const profile = ProfileEditorService.getProfile()
  const firstName = profile.fullName.split(' ')[0]

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const go = (path: string) => {
    setOpen(false)
    navigate(path)
  }

  const changeSpace = (r: Role) => {
    if (r === role) return
    switchRole(r)
    go(SPACE_HOME[r])
  }

  return (
    <div className={styles.root} ref={rootRef}>
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`حساب ${profile.fullName} — ${SPACE_LABEL[role]}`}
        onClick={() => setOpen((v) => !v)}
      >
        <img src={profile.avatarUrl} alt="" className={styles.avatar} />
        <span className={styles.name}>{firstName}</span>
        <ChevronDown size={16} aria-hidden="true" className={styles.chev} />
      </button>

      {open && (
        <div className={styles.menu} role="menu" aria-label="قائمة الحساب">
          <div className={styles.identity}>
            <img src={profile.avatarUrl} alt="" className={styles.avatarLg} />
            <div className={styles.idText}>
              <span className={styles.fullName}>{profile.fullName}</span>
              <span className={styles.space}>{SPACE_LABEL[role]}</span>
            </div>
          </div>

          <div className={styles.section}>
            <span className={styles.sectionLabel} id="space-switch-label">المساحة</span>
            <div className={styles.segment} role="radiogroup" aria-labelledby="space-switch-label">
              {(['c', 'u'] as Role[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  role="radio"
                  aria-checked={role === r}
                  className={styles.segBtn}
                  onClick={() => changeSpace(r)}
                >
                  {r === 'c' ? 'شركة' : 'مهندس'}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.section}>
            {ACCOUNT_NAV.map(({ id, label, path, icon: Icon }) => (
              <button key={id} type="button" role="menuitem" className={styles.item} onClick={() => go(path)}>
                <Icon size={17} aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className={styles.section}>
            <button type="button" role="menuitem" className={styles.item} onClick={toggleTheme}>
              {theme === 'dark' ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
              <span>{theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
