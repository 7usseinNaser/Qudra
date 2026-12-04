/**
 * Ledger — مكونات «سجلّ الأدلة» (UIUX_PLAN.md · Phase 2).
 *
 * - LedgerSection: قسم بعنوان وإجراء جانبي، بلا بطاقة ثقيلة.
 * - LedgerList / LedgerRow: سطور بفواصل رفيعة بدل بطاقات متكررة.
 * - StatStrip: شريط أرقام واحد بفواصل بدل شبكة بطاقات أرقام.
 */
import type { ReactNode } from 'react'
import styles from './Ledger.module.css'

interface LedgerSectionProps {
  title: ReactNode
  /** رقم بجانب العنوان */
  count?: number
  action?: ReactNode
  children: ReactNode
  className?: string
}

export function LedgerSection({ title, count, action, children, className }: LedgerSectionProps) {
  return (
    <section className={`${styles.section} ${className ?? ''}`}>
      <div className={styles.sectionHead}>
        <h2 className={styles.sectionTitle}>
          {title}
          {typeof count === 'number' && <span className={`${styles.count} num`}>{count}</span>}
        </h2>
        {action}
      </div>
      {children}
    </section>
  )
}

export function LedgerList({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <ul className={styles.list} aria-label={label}>
      {children}
    </ul>
  )
}

interface LedgerRowProps {
  /** العنوان الأساسي للسطر */
  primary: ReactNode
  secondary?: ReactNode
  leading?: ReactNode
  /** أعمدة القيم في الطرف (حالة، رقم...) */
  trailing?: ReactNode
  /** يجعل السطر كله قابلاً للنقر */
  onSelect?: () => void
  selectLabel?: string
}

export function LedgerRow({ primary, secondary, leading, trailing, onSelect, selectLabel }: LedgerRowProps) {
  const body = (
    <>
      {leading && <span className={styles.leading}>{leading}</span>}
      <span className={styles.main}>
        <span className={styles.primary}>{primary}</span>
        {secondary && <span className={styles.secondary}>{secondary}</span>}
      </span>
      {trailing && <span className={styles.trailing}>{trailing}</span>}
    </>
  )

  return (
    <li className={styles.item}>
      {onSelect ? (
        <button type="button" className={`${styles.row} ${styles.interactive}`} onClick={onSelect} aria-label={selectLabel}>
          {body}
        </button>
      ) : (
        <div className={styles.row}>{body}</div>
      )}
    </li>
  )
}

export interface Stat {
  label: string
  value: ReactNode
  /** سياق قصير يشرح الرقم (مثلاً «من 5 مشكلات») */
  hint?: string
  /** تمييز الرقم الأهم */
  emphasis?: boolean
}

export function StatStrip({ stats, label }: { stats: Stat[]; label?: string }) {
  return (
    <dl className={styles.stats} aria-label={label}>
      {stats.map((s) => (
        <div key={s.label} className={styles.stat} data-emphasis={s.emphasis || undefined}>
          <dt className={styles.statLabel}>{s.label}</dt>
          <dd className={styles.statData}>
            <span className={`${styles.statValue} num`}>{s.value}</span>
            {s.hint && <span className={styles.statHint}>{s.hint}</span>}
          </dd>
        </div>
      ))}
    </dl>
  )
}
