import type { ReactNode } from 'react'
import { Check } from 'lucide-react'
import styles from './AssessmentStepper.module.css'

export interface StepInfo {
  number: number
  title: string
  shortLabel: string
}

export const ASSESSMENT_STEPS: StepInfo[] = [
  { number: 1, title: 'وصف المشكلة', shortLabel: 'المشكلة' },
  { number: 2, title: 'القدرات المطلوبة', shortLabel: 'القدرات' },
  { number: 3, title: 'محاكاة التحدي', shortLabel: 'المحاكاة' },
  { number: 4, title: 'تقييم الإجابات', shortLabel: 'التقييم' },
  { number: 5, title: 'سِجلّ القدرات', shortLabel: 'بصمة القدرات' },
  { number: 6, title: 'خريطة النتيجة', shortLabel: 'النتيجة' },
]

interface AssessmentStepperProps {
  currentStep: number
  subtitle?: ReactNode
}

export function AssessmentStepper({ currentStep, subtitle }: AssessmentStepperProps) {
  const currentStepInfo = ASSESSMENT_STEPS.find((s) => s.number === currentStep) ?? ASSESSMENT_STEPS[0]
  const progressPercent = Math.round((currentStep / ASSESSMENT_STEPS.length) * 100)

  return (
    <nav className={styles.stepperNav} aria-label="مراحل مسار التقييم">
      <div className={styles.stepperHead}>
        <div className={styles.metaRow}>
          <span className={styles.kicker}>مسار التقييم والاعتماد</span>
          <span className={styles.counter}>
            الخطوة <span className="num">{currentStep}</span> من <span className="num">6</span>: <b>{currentStepInfo.title}</b>
          </span>
        </div>
        {subtitle && <div className={styles.subtitle}>{subtitle}</div>}
        <div className={styles.progressBar} role="progressbar" aria-valuenow={currentStep} aria-valuemin={1} aria-valuemax={6} aria-label="تقدّم التقييم">
          <div className={styles.progressFill} style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      <ol className={styles.stepsList}>
        {ASSESSMENT_STEPS.map((step) => {
          const isDone = step.number < currentStep
          const isCurrent = step.number === currentStep

          let stateClass = styles.upcoming
          if (isDone) stateClass = styles.done
          if (isCurrent) stateClass = styles.current

          return (
            <li key={step.number} className={`${styles.stepItem} ${stateClass}`} aria-current={isCurrent ? 'step' : undefined}>
              <span className={styles.stepIndicator} aria-hidden="true">
                {isDone ? <Check size={14} strokeWidth={2.5} /> : <span className="num">{step.number}</span>}
              </span>
              <div className={styles.stepTexts}>
                <span className={styles.stepNumberLabel}>خطوة <span className="num">{step.number}</span></span>
                <span className={styles.stepTitle}>{step.title}</span>
              </div>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
