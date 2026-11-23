/**
 * EvaluationPage — الشاشة الرابعة في مسار التقييم (تقييم إجابات المحاكاة).
 *
 * إعادة بناء شاملة بلغة PageKit وسِجلّ الأدلة (Evidence Ledger):
 * - دمج مسار الخطوات الموحد AssessmentStepper (الخطوة 4 من 6).
 * - الحفاظ التام على الدائرة المزدوجة SVG Donut وأنيميشن تصاعد الرقم 0 → 85.
 * - تخصيص السطح القوي الوحيد (.strong) لكتلة النتيجة الكلية ونسبة الإنجاز.
 * - عرض تفاصيل المهام الثلاث بنظام LedgerRow بدلاً من البطاقات المتراكبة.
 * - تعريب كافة المصطلحات وعرض درجات المعايير الأربعة بوضوح.
 */

import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Sparkles,
  BarChart3,
  FileCheck,
} from 'lucide-react'
import { ROUTES } from '../../constants/routes'
import { useProblem } from '../../contexts/useProblem'
import { PageHeader } from '../../components/patterns/PageHeader'
import { AssessmentStepper } from '../capabilities/AssessmentStepper'
import styles from './EvaluationPage.module.css'

export interface CriterionItem {
  name: string
  score: number
  description: string
}

const CRITERIA_DATA: CriterionItem[] = [
  { name: 'فهم المشكلة', score: 85, description: 'مدى الربط باحتياج المستفيد الفعلي' },
  { name: 'تجربة المستخدم', score: 90, description: 'سهولة ووضوح المسارات المقترحة' },
  { name: 'بنية الحل والبيانات', score: 75, description: 'كفاءة العلاقات البرمجية وقابلية التوسع' },
  { name: 'المنطق والتبرير', score: 88, description: 'قوة الأسباب المذكورة خلف كل قرار' },
]

const OVERALL_SCORE = 85
const CIRCUMFERENCE = 540.4

const STRENGTHS_DATA = [
  'رتّبت أولويات التطوير حسب القيمة المباشرة للطالب، لا حسب السهولة البرمجية.',
  'ربطت كل عنصر ومكون في الواجهة بسبب عملي مستمد من سياق المشكلة.',
  'حددت نطاقاً واقعياً ومحكماً للنسخة الأولى بدل التشتت في ميزات ثانوية.',
]

const WEAKNESSES_DATA = [
  'لم تتناول إدارتك للبنية حالة انقطاع الاتصال — والطلاب يتنقلون داخل الحرم الجامعي غالباً.',
  'هيكلية البيانات لم توضح بدقة كيفية معالجة التعديلات اللحظية في جداول المواد بعد بدء الفصل.',
]

const TASK_META = [
  {
    skill: 'Product Thinking',
    skillAr: 'تفكير ومنطق المنتج',
    question: 'ما أول شيء ستبنيه، ولماذا؟',
    score: 88,
  },
  {
    skill: 'UI/UX',
    skillAr: 'تجربة وواجهة المستخدم',
    question: 'صف الشاشة الرئيسية للطالب: ماذا تعرض، وبأي ترتيب، ولماذا؟',
    score: 90,
  },
  {
    skill: 'Backend',
    skillAr: 'هندسة الأنظمة وقواعد البيانات',
    question: 'ما البيانات التي ستخزّنها، وكيف تربط الطالب بمواده ومواعيدها؟',
    score: 76,
  },
]

export function EvaluationPage() {
  const { simulationAnswers } = useProblem()
  const navigate = useNavigate()

  // حالة الرسوم المتحركة
  const [animatedScore, setAnimatedScore] = useState<number>(0)
  const [barsLoaded, setBarsLoaded] = useState<boolean>(false)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setAnimatedScore(OVERALL_SCORE)
      setBarsLoaded(true)
      return
    }

    const tBars = setTimeout(() => {
      setBarsLoaded(true)
    }, 60)

    const startTime = performance.now()
    const duration = 900

    let animId: number
    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.round(OVERALL_SCORE * eased)
      setAnimatedScore(current)

      if (progress < 1) {
        animId = requestAnimationFrame(tick)
      }
    }

    animId = requestAnimationFrame(tick)

    return () => {
      clearTimeout(tBars)
      cancelAnimationFrame(animId)
    }
  }, [])

  // حساب إزاحة الدائرة
  const dashOffset = useMemo(() => {
    if (!barsLoaded) return CIRCUMFERENCE
    return (CIRCUMFERENCE - (CIRCUMFERENCE * OVERALL_SCORE) / 100).toFixed(1)
  }, [barsLoaded])

  const handleNextAction = () => {
    navigate(ROUTES.SKILL_DNA)
  }

  return (
    <div className={styles.pageContainer} dir="rtl">
      {/* ═══ شريط مسار التقييم الموحد ═══ */}
      <AssessmentStepper
        currentStep={4}
        subtitle="فحص الإجابات وفق معايير الجودة الأربعة واستخراج نقاط القوة والأدلة التوثيقية"
      />

      {/* ═══ رأس الصفحة الموحد ═══ */}
      <PageHeader
        eyebrow="الخطوة 4 من 6 · مسار التقييم والمطابقة"
        title="تقييم إجاباتك ونتائج التحدي"
        description="لا توجد درجة مجردة بلا سبب — التقييم يعتمد على 4 معايير تفصيلية مع إيضاح نقاط القوة وفرص التطوير."
        back={{
          label: 'رجوع للمحاكاة',
          onClick: () => navigate(ROUTES.SIMULATION),
        }}
      />

      {/* ═══ شبكة التقييم العلوية (السطح القوي للنتيجة + كرت المعايير) ═══ */}
      <div className={styles.topScoreGrid}>
        {/* السطح القوي المظلم الوحيد (.strong) للنتيجة والدائرة */}
        <section className={styles.strongScoreBox} aria-labelledby="overall-score-heading">
          <div className={styles.scoreHead}>
            <span className={styles.scoreKicker}>النتيجة المعتمدة</span>
            <h2 id="overall-score-heading" className={styles.scoreTitle}>
              التقييم الإجمالي
            </h2>
          </div>

          <div className={styles.donutWrapper}>
            <svg
              viewBox="0 0 200 200"
              role="img"
              aria-label={`التقييم العام ${OVERALL_SCORE} من 100`}
              className={styles.donutSvg}
            >
              <circle
                cx="100"
                cy="100"
                r="86"
                fill="none"
                stroke="rgba(255, 255, 255, 0.12)"
                strokeWidth="14"
              />
              <circle
                id="evArc"
                cx="100"
                cy="100"
                r="86"
                fill="none"
                stroke="#22C9C6"
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={dashOffset}
                className={styles.donutFill}
              />
            </svg>
            <div className={styles.donutCenter}>
              <span className={`${styles.bigNum} num`} id="evBig">
                {animatedScore}
              </span>
              <span className={styles.scoreScale}>من 100</span>
            </div>
          </div>

          <div className={styles.scoreFooter}>
            <span className={styles.verifiedStamp}>
              <CheckCircle2 size={14} aria-hidden="true" />
              <span>تقييم آلي موثق</span>
            </span>
            <span className={`${styles.dateBadge} mono`}>2026-08-29</span>
          </div>
        </section>

        {/* كرت المعايير الأربعة بأسلوب Ledger */}
        <section className={styles.criteriaCard} aria-labelledby="criteria-heading">
          <div className={styles.criteriaHead}>
            <div>
              <h2 id="criteria-heading" className={styles.criteriaTitle}>
                معايير التقييم الأربعة
              </h2>
              <p className={styles.criteriaSub}>
                كل معيار يقيس جانباً محدداً من تفكيرك، والدرجات من 100
              </p>
            </div>
            <BarChart3 size={20} className={styles.criteriaIcon} aria-hidden="true" />
          </div>

          <div className={styles.criteriaList} id="criteria">
            {CRITERIA_DATA.map((c) => {
              const isGap = c.score < 80
              const widthVal = barsLoaded ? `${c.score}%` : '0%'
              return (
                <div key={c.name} className={`${styles.criterionRow} ${isGap ? styles.isGap : ''}`}>
                  <div className={styles.criterionMeta}>
                    <div className={styles.criterionNameGroup}>
                      <span className={styles.criterionName}>{c.name}</span>
                      <span className={styles.criterionDesc}>{c.description}</span>
                    </div>
                    <span className={`${styles.criterionScore} num`}>{c.score}%</span>
                  </div>

                  <div className={styles.meterTrack} aria-hidden="true">
                    <div
                      className={`${styles.meterFill} ${isGap ? styles.meterGap : ''}`}
                      style={{ width: widthVal }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </div>

      {/* ═══ نقاط القوة وما يحتاج تقوية ═══ */}
      <div className={styles.splitGrid}>
        <section className={styles.feedbackCard} aria-labelledby="strengths-heading">
          <div className={styles.feedbackHead}>
            <CheckCircle2 size={18} className={styles.strengthsIcon} aria-hidden="true" />
            <h3 id="strengths-heading" className={styles.strengthsTitle}>
              نقاط القوة المثبتة
            </h3>
          </div>
          <ul className={styles.feedbackList} id="strengths">
            {STRENGTHS_DATA.map((item, i) => (
              <li key={i} className={styles.strengthItem}>
                <span className={styles.bulletCheck}>✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.feedbackCard} aria-labelledby="weaknesses-heading">
          <div className={styles.feedbackHead}>
            <AlertCircle size={18} className={styles.weaknessesIcon} aria-hidden="true" />
            <h3 id="weaknesses-heading" className={styles.weaknessesTitle}>
              فرص التطوير والتعزيز
            </h3>
          </div>
          <ul className={styles.feedbackList} id="weaknesses">
            {WEAKNESSES_DATA.map((item, i) => (
              <li key={i} className={styles.weaknessItem}>
                <span className={styles.bulletWarning}>!</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* ═══ تفصيل الإجابات الثلاث مهمة بمهمة (Ledger List) ═══ */}
      <section className={styles.breakdownCard} aria-labelledby="task-breakdown-heading">
        <div className={styles.breakdownHead}>
          <div>
            <h2 id="task-breakdown-heading" className={styles.breakdownTitle}>
              إجاباتك، مهمة بمهمة
            </h2>
            <p className={styles.breakdownSub}>
              كل درجة مربوطة بدليل مستخلص مباشرة مما كتبت، ومحفوظة في سِجلّك
            </p>
          </div>
          <FileCheck size={22} className={styles.breakdownIcon} aria-hidden="true" />
        </div>

        <div className={styles.taskBreakList} id="taskBreak">
          {TASK_META.map((meta, i) => {
            const rawAnswer = (simulationAnswers[i] || '').trim()
            const hasAnswer = rawAnswer.length > 0
            const excerpt = hasAnswer
              ? rawAnswer.length > 200
                ? rawAnswer.slice(0, 200) + '…'
                : rawAnswer
              : 'لم يتم تدوين إجابة نصية لهذه المهمة أثناء التحدي.'

            return (
              <article key={i} className={styles.taskBreakItem} data-task-card="true">
                <div className={styles.taskBreakTop}>
                  <div className={styles.taskSkillInfo}>
                    <span className={styles.taskSkillBadge}>{meta.skillAr}</span>
                    <span className={styles.taskEnSkill}>({meta.skill})</span>
                  </div>
                  <div className={styles.taskScoreTag}>
                    <span className={styles.taskScoreLabel}>درجة المهمة:</span>
                    <b className="num">{meta.score}%</b>
                  </div>
                </div>

                <h3 className={styles.taskQuestionText}>{meta.question}</h3>

                <div className={styles.answerExcerptBox}>
                  <span className={styles.answerExcerptLabel}>مقتطف إجابتك:</span>
                  <p className={`${styles.answerExcerptText} ${hasAnswer ? '' : styles.emptyAnswer}`}>
                    {hasAnswer ? `«${excerpt}»` : excerpt}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* ═══ شريط الإجراء الأساسي الموحد ═══ */}
      <footer className={styles.actionFooter}>
        <div className={styles.actionContainer}>
          <div className={styles.actionInfo}>
            <Sparkles size={20} className={styles.actionInfoIcon} aria-hidden="true" />
            <div>
              <b>الخطوة التالية: توثيق البصمة المهارية</b>
              <p>تحويل الدرجات الأربع إلى سِجلّ قدرات رسمي يثبت خبرتك</p>
            </div>
          </div>

          <button
            type="button"
            className={`btn dark ${styles.primaryCta}`}
            id="toDnaBtn"
            onClick={handleNextAction}
          >
            <span>حوّل النتيجة إلى قدرات مثبتة</span>
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
        </div>
      </footer>
    </div>
  )
}

export default EvaluationPage
