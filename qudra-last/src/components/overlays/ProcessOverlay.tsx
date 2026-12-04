/**
 * ProcessOverlay: شاشة «جارٍ العمل» للعمليات التي تستغرق وقتاً (UIUX 2026-11-09).
 *
 * لماذا: الضغط على «حلّل المشكلة» كان ينقل فوراً، فلا يشعر المستخدم أن شيئاً حدث.
 * هنا يرى ما يجري خطوة بخطوة، وفي الأعلى نص المشكلة الذي يُقرأ.
 *
 * للفرونت عند الربط:
 * - مرّر `pending={true}` ما دام الطلب لم يرجع. الشاشة تتقدم بالمؤقت حتى الخطوة الأخيرة
 *   وتنتظر عندها، ثم تستدعي `onComplete` بعد أن يصير `pending` خطأ.
 * - بدون ربط (الآن) تكتمل بعد `steps.length * stepMs`.
 * - مع prefers-reduced-motion تبقى الخطوات، لكن بلا حركة.
 */
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check } from 'lucide-react'
import { useFocusTrap } from '../../hooks'
import styles from './ProcessOverlay.module.css'

export interface ProcessStep {
  label: string
  /** سطر صغير يظهر حين تكتمل الخطوة */
  result?: string
}

interface ProcessOverlayProps {
  open: boolean
  title: string
  lead?: string
  /** نص يُعرض كأنه يُقرأ (مثل وصف المشكلة) */
  quote?: string
  steps: ProcessStep[]
  stepMs?: number
  /** ما دام true تنتظر الشاشة عند الخطوة الأخيرة */
  pending?: boolean
  onComplete: () => void
}

export function ProcessOverlay({ open, title, lead, quote, steps, stepMs = 850, pending = false, onComplete }: ProcessOverlayProps) {
  const [done, setDone] = useState(0)
  const ref = useFocusTrap<HTMLDivElement>({ active: open })

  useEffect(() => {
    if (!open) return
    if (done < steps.length - 1) {
      const t = setTimeout(() => setDone((d) => d + 1), stepMs)
      return () => clearTimeout(t)
    }
    if (done === steps.length - 1 && !pending) {
      const t = setTimeout(() => setDone(steps.length), stepMs)
      return () => clearTimeout(t)
    }
    if (done === steps.length) {
      const t = setTimeout(onComplete, 450)
      return () => clearTimeout(t)
    }
  }, [open, done, pending, steps.length, stepMs, onComplete])

  if (!open) return null
  const progress = Math.round((done / steps.length) * 100)

  // Portal إلى body: أي أب فيه transform (مثل انتقال الصفحة) كان يحبس position: fixed
  return createPortal(
    <div className={styles.backdrop} dir="rtl">
      <div ref={ref} className={styles.card} role="dialog" aria-modal="true" aria-labelledby="process-title" tabIndex={-1}>
        <div className={styles.head}>
          <span className={styles.orb} aria-hidden="true" data-done={done === steps.length ? '' : undefined}>
            {done === steps.length ? <Check size={22} /> : null}
          </span>
          <div>
            <h2 id="process-title" className={styles.title}>{done === steps.length ? 'اكتمل التحليل' : title}</h2>
            {lead && <p className={styles.lead}>{lead}</p>}
          </div>
        </div>

        {quote && <blockquote className={styles.quote}>{quote}</blockquote>}

        <div className={styles.track} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label="تقدّم التحليل">
          <span style={{ width: `${progress}%` }} />
        </div>

        <ol className={styles.steps} aria-live="polite">
          {steps.map((s, i) => {
            const state = i < done ? 'done' : i === done ? 'active' : 'todo'
            return (
              <li key={s.label} data-state={state}>
                <span className={styles.mark} aria-hidden="true">
                  {state === 'done' ? <Check size={14} /> : null}
                </span>
                <span className={styles.label}>
                  {s.label}
                  {state === 'done' && s.result && <span className={styles.result}>{s.result}</span>}
                </span>
              </li>
            )
          })}
        </ol>
      </div>
    </div>,
    document.body,
  )
}
