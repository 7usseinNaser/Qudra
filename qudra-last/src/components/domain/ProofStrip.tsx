/**
 * ProofStrip: «شريط الإثبات»، العنصر المميّز لقُدرة داخل التطبيق (UIUX 2026-11-13).
 *
 * شريط واحد يُري تركيبة القدرات: مثبت (فيروزي مصمت)، ومكتوب فقط (مخطط)، وفجوة (كهرماني متقطع).
 * هو فكرة المنتج نفسها في سطر: الادّعاء مقابل الدليل.
 *
 * - كل قطعة رابط أو زر إن أعطيت `href` أو `onSelect`، ولها اسم يقرؤه قارئ الشاشة.
 * - `size`: "lg" لأطروحة الصفحة، و"sm" داخل الصفوف والبطاقات.
 * - الحركة: القطع تنمو بالتتابع عند الظهور، وتتوقف مع prefers-reduced-motion.
 */
import { Link } from 'react-router-dom'
import styles from './ProofStrip.module.css'

export type ProofState = 'proven' | 'claimed' | 'gap'

export interface ProofSegment {
  id: string
  label: string
  state: ProofState
  /** وزن القطعة (العرض النسبي)، الافتراضي 1 */
  weight?: number
  href?: string
}

const STATE_LABEL: Record<ProofState, string> = {
  proven: 'مثبت بدليل',
  claimed: 'مكتوب فقط',
  gap: 'فجوة',
}

interface ProofStripProps {
  segments: ProofSegment[]
  size?: 'lg' | 'sm'
  /** يُظهر مفتاح الألوان مع العدّ */
  legend?: boolean
  /** اسم الشريط لقارئ الشاشة */
  label: string
  onSelect?: (seg: ProofSegment) => void
}

export function ProofStrip({ segments, size = 'lg', legend = false, label, onSelect }: ProofStripProps) {
  const counts = segments.reduce(
    (acc, s) => ({ ...acc, [s.state]: acc[s.state] + 1 }),
    { proven: 0, claimed: 0, gap: 0 } as Record<ProofState, number>,
  )

  return (
    <div className={styles.wrap} data-size={size}>
      <ol className={styles.strip} aria-label={label}>
        {segments.map((s, i) => {
          const name = `${s.label}: ${STATE_LABEL[s.state]}`
          const style = { flexGrow: s.weight ?? 1, '--i': i } as React.CSSProperties
          const body = <span className={styles.fill} aria-hidden="true" />
          return (
            <li key={s.id} className={styles.seg} data-state={s.state} style={style} title={name}>
              {s.href ? (
                <Link to={s.href} className={styles.hit} aria-label={name}>{body}</Link>
              ) : onSelect ? (
                <button type="button" className={styles.hit} aria-label={name} onClick={() => onSelect(s)}>{body}</button>
              ) : (
                <span className={styles.hit} role="img" aria-label={name}>{body}</span>
              )}
            </li>
          )
        })}
      </ol>
      {legend && (
        <ul className={styles.legend}>
          {(Object.keys(STATE_LABEL) as ProofState[])
            .filter((k) => counts[k] > 0)
            .map((k) => (
              <li key={k} data-state={k}>
                <i aria-hidden="true" />
                {STATE_LABEL[k]}
                <b className="num">{counts[k]}</b>
              </li>
            ))}
        </ul>
      )}
    </div>
  )
}
