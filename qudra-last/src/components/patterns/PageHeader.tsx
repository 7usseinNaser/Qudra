/**
 * PageHeader: رأس صفحة موحّد: (رجوع) + (أيقونة/هوية) + H1 + وصف + إجراءات.
 * يضمن H1 واحداً لكل صفحة وتسلسلاً بصرياً ثابتاً (SCREEN_REDESIGN_PROMPT §5 و§6).
 */
import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import styles from './PageHeader.module.css'

interface PageHeaderProps {
  title: ReactNode
  description?: ReactNode
  /** سطر صغير أعلى العنوان (سياق/مسار) */
  eyebrow?: ReactNode
  /** عنصر بصري بجانب العنوان (شعار، أفاتار) */
  leading?: ReactNode
  actions?: ReactNode
  /** رجوع إلى المستوى الأعلى (للصفحات العميقة) */
  back?: { label: string; onClick: () => void }
}

export function PageHeader({ title, description, eyebrow, leading, actions, back }: PageHeaderProps) {
  return (
    <header className={styles.head}>
      <div className={styles.lead}>
        {leading && <div className={styles.leading}>{leading}</div>}
        <div className={styles.text}>
          {back && (
            <button type="button" className={styles.back} onClick={back.onClick}>
              <ArrowRight size={15} aria-hidden="true" />
              {back.label}
            </button>
          )}
          {eyebrow && <div className={styles.eyebrow}>{eyebrow}</div>}
          <h1 className={styles.title}>{title}</h1>
          {description && <p className={styles.desc}>{description}</p>}
        </div>
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </header>
  )
}
