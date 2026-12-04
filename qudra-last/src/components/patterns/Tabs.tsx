/**
 * Tabs: تبويبات أفقية موحّدة (SCREEN_REDESIGN_PROMPT §3 قالب B و§6).
 *
 * نمطان:
 * - داخل الصفحة: مرّر `value` و`onChange`، ويرسم role="tablist" مع لوحات تتحكم بها أنت
 *   (استعمل `tabPanelProps(id)` من tabPanelProps.ts على اللوحة).
 * - بين مسارات: مرّر `href` لكل تبويب، فيصير شريط روابط بـaria-current (لكائن مثل المشكلة).
 *
 * لوحة المفاتيح (النمط الأول): الأسهم تتنقّل حسب اتجاه RTL، وHome/End للطرفين.
 * التمييز: نص 15/600 ومؤشر سفلي بلون --accent-selected يتمدد. بلا أيقونات (قاعدة §6).
 */
import { useRef } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import styles from './Tabs.module.css'

export interface TabItem {
  id: string
  label: ReactNode
  /** عدد اختياري بجانب التسمية */
  count?: number
  /** نمط المسارات: مسار التبويب */
  href?: string
  disabled?: boolean
}

interface TabsProps {
  items: TabItem[]
  /** التبويب النشط */
  value: string
  onChange?: (id: string) => void
  /** اسم يُقرأ لقارئ الشاشة */
  label: string
  /** يلتصق أسفل الهيدر عند التمرير */
  sticky?: boolean
  /** بادئة معرّفات اللوحات (النمط الأول) */
  idPrefix?: string
  trailing?: ReactNode
}

export function Tabs({ items, value, onChange, label, sticky, idPrefix = 'tab', trailing }: TabsProps) {
  const listRef = useRef<HTMLDivElement>(null)
  const routeMode = items.every((t) => t.href)

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const enabled = items.filter((t) => !t.disabled)
    const i = enabled.findIndex((t) => t.id === value)
    let next: TabItem | undefined
    // RTL: السهم الأيسر هو «التالي»
    if (e.key === 'ArrowLeft') next = enabled[(i + 1) % enabled.length]
    else if (e.key === 'ArrowRight') next = enabled[(i - 1 + enabled.length) % enabled.length]
    else if (e.key === 'Home') next = enabled[0]
    else if (e.key === 'End') next = enabled[enabled.length - 1]
    if (!next) return
    e.preventDefault()
    onChange?.(next.id)
    listRef.current?.querySelector<HTMLButtonElement>(`#${idPrefix}-${next.id}`)?.focus()
  }

  const inner = (t: TabItem) => (
    <>
      <span>{t.label}</span>
      {t.count !== undefined && <span className={`${styles.count} num`}>{t.count}</span>}
    </>
  )

  return (
    <div className={styles.bar} data-sticky={sticky ? '' : undefined}>
      {routeMode ? (
        <nav className={styles.list} aria-label={label} ref={listRef}>
          {items.map((t) => (
            <Link
              key={t.id}
              to={t.href!}
              className={styles.tab}
              aria-current={t.id === value ? 'page' : undefined}
              aria-disabled={t.disabled || undefined}
              tabIndex={t.disabled ? -1 : undefined}
            >
              {inner(t)}
            </Link>
          ))}
        </nav>
      ) : (
        <div className={styles.list} role="tablist" aria-label={label} ref={listRef}>
          {items.map((t) => {
            const selected = t.id === value
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`${idPrefix}-${t.id}`}
                aria-selected={selected}
                aria-controls={`${idPrefix}-panel-${t.id}`}
                tabIndex={selected ? 0 : -1}
                disabled={t.disabled}
                className={styles.tab}
                onClick={() => onChange?.(t.id)}
                onKeyDown={onKey}
              >
                {inner(t)}
              </button>
            )
          })}
        </div>
      )}
      {trailing && <div className={styles.trailing}>{trailing}</div>}
    </div>
  )
}
