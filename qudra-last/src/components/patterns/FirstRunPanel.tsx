/**
 * FirstRunPanel — حالة البداية لمستخدم جديد بلا بيانات (UIUX، VISITOR_WALKTHROUGH.md).
 *
 * مكوّن عرض فقط: يقرر مطوّر الفرونت متى يظهره (مثلاً: users/me/capabilities أعادت قائمة فارغة).
 * يعرض: عنواناً، سطر شرح، وخطوات بداية مرتبة (الأولى بارزة)، كل خطوة رابط.
 *
 * إعدادات جاهزة: TALENT_FIRST_RUN و COMPANY_FIRST_RUN في firstRunPresets.ts.
 */
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import styles from './FirstRunPanel.module.css'

export interface FirstRunStep {
  icon: LucideIcon
  title: string
  body: string
  to: string
  /** يمثّل أثر الخطوة (مثلاً «40٪ من الدرجة») */
  hint?: string
}

interface FirstRunPanelProps {
  title: string
  description: string
  steps: FirstRunStep[]
}

export function FirstRunPanel({ title, description, steps }: FirstRunPanelProps) {
  const [first, ...rest] = steps
  return (
    <section className={styles.panel} aria-labelledby="first-run-title">
      <div className={styles.intro}>
        <h2 id="first-run-title" className={styles.title}>{title}</h2>
        <p className={styles.desc}>{description}</p>
      </div>

      {first && (
        <Link to={first.to} className={styles.primary}>
          <first.icon size={24} aria-hidden="true" className={styles.icon} />
          <span className={styles.text}>
            <strong>{first.title}</strong>
            <span>{first.body}</span>
          </span>
          {first.hint && <span className={styles.hint}>{first.hint}</span>}
          <ArrowLeft size={20} aria-hidden="true" className={styles.arrow} />
        </Link>
      )}

      {rest.length > 0 && (
        <ul className={styles.rest}>
          {rest.map((s) => (
            <li key={s.title}>
              <Link to={s.to} className={styles.secondary}>
                <s.icon size={20} aria-hidden="true" className={styles.icon} />
                <span className={styles.text}>
                  <strong>{s.title}</strong>
                  <span>{s.body}</span>
                </span>
                {s.hint && <span className={styles.hint}>{s.hint}</span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
