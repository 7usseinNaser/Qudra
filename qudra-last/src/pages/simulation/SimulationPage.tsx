/**
 * SimulationPage — الشاشة الثالثة في مسار التقييم (محاكاة التحدي العملي).
 *
 * إعادة بناء شاملة بلغة PageKit المعاصرة:
 * - الحفاظ التام على كامل دورة حياة المؤقت (14:32 دقيقة) ونظام pause/resume عبر visibilitychange.
 * - الحفاظ على مؤشرات الكتابة sig3 والتحقق عند انتهاء الوقت والتقييم المرحلي Grading Overlay.
 * - دمج مسار الخطوات الموحد AssessmentStepper (الخطوة 3 من 6).
 * - استبدال الكلمات الإنجليزية بشارات عربية فصيحة.
 * - تنظيم التخطيط كـ Split Layout بأسلوب هادئ ومتجاوب.
 */

import { useState, useEffect, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CheckCircle2,
  Clock,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  HelpCircle,
  AlertTriangle,
  Send,
} from 'lucide-react'
import { ROUTES } from '../../constants/routes'
import { useProblem } from '../../contexts/useProblem'
import { PageHeader } from '../../components/patterns/PageHeader'
import { AssessmentStepper } from '../capabilities/AssessmentStepper'
import { SIM_TASKS } from './simulation-constants'
import styles from './SimulationPage.module.css'

// القيمة الزمنية الابتدائية الدقيقة: 15 دقيقة إلا 28 ثانية = 872 ثانية (14:32)
const INITIAL_SIM_SECONDS = 15 * 60 - 28

/** ترجمة وتوضيح المهارات للعربية */
function getSkillArabicLabel(skill: string): { title: string; enName: string } {
  switch (skill) {
    case 'Product Thinking':
      return { title: 'تفكير ومنطق المنتج', enName: 'Product Thinking' }
    case 'UI/UX':
      return { title: 'تجربة وواجهة المستخدم', enName: 'UI/UX' }
    case 'Backend':
      return { title: 'هندسة الأنظمة وقواعد البيانات', enName: 'Backend' }
    default:
      return { title: skill, enName: skill }
  }
}

export function SimulationPage() {
  const navigate = useNavigate()
  const { problemText, setSimulationAnswers } = useProblem()

  // حالة الشاشة: Intro أم التشغيل الفعلي (simRun)
  const [inRun, setInRun] = useState<boolean>(false)

  // رقم المهمة الحالية (0, 1, 2)
  const [currentStep, setCurrentStep] = useState<number>(0)

  // مصفوفة إجابات المستخدم الحقيقية
  const [answers, setAnswers] = useState<string[]>(['', '', ''])

  // قيمة المؤقت المعروضة
  const [secondsLeft, setSecondsLeft] = useState<number>(INITIAL_SIM_SECONDS)
  const [isTimeUp, setIsTimeUp] = useState<boolean>(false)
  const [timeUpNotice, setTimeUpNotice] = useState<string>('')

  // حالة شاشة Grading التقييمية
  const [isGrading, setIsGrading] = useState<boolean>(false)
  const [gradingStepsState, setGradingStepsState] = useState<boolean[]>([false, false, false, false])

  const answersRef = useRef<string[]>(['', '', ''])
  const simLeftRef = useRef<number>(INITIAL_SIM_SECONDS)
  const timerIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const isPausedRef = useRef<boolean>(false)
  const inRunRef = useRef<boolean>(false)
  const gradingTimersRef = useRef<ReturnType<typeof setTimeout>[]>([])

  inRunRef.current = inRun

  // إيقاف المؤقت
  const stopTimer = useCallback(() => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current)
      timerIntervalRef.current = null
    }
  }, [])

  // تشغيل شاشة Grading والانتقال لصفحة التقييم
  const triggerGradingFlow = useCallback(
    (explicitAnswers?: string[]) => {
      stopTimer()
      setIsGrading(true)

      const finalAnswers = explicitAnswers || answersRef.current

      // فحص تقليل الحركة
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (prefersReduced) {
        setSimulationAnswers(finalAnswers)
        navigate(ROUTES.EVALUATION)
        return
      }

      // توقيت المراحل الأربع: 260ms / 640ms / 1020ms / 1400ms ثم الانتقال بعد 1820ms
      const t1 = setTimeout(() => setGradingStepsState([true, false, false, false]), 260)
      const t2 = setTimeout(() => setGradingStepsState([true, true, false, false]), 640)
      const t3 = setTimeout(() => setGradingStepsState([true, true, true, false]), 1020)
      const t4 = setTimeout(() => setGradingStepsState([true, true, true, true]), 1400)
      const tDone = setTimeout(() => {
        setSimulationAnswers(finalAnswers)
        navigate(ROUTES.EVALUATION)
      }, 1820)

      gradingTimersRef.current = [t1, t2, t3, t4, tDone]
    },
    [navigate, setSimulationAnswers, stopTimer]
  )

  const handleTimeOut = useCallback(() => {
    stopTimer()
    setIsTimeUp(true)
    setTimeUpNotice('انتهى وقت التحدي المخصص. جارٍ حفظ إجاباتك والانتقال للتقييم…')

    setTimeout(() => {
      triggerGradingFlow(answersRef.current)
    }, 700)
  }, [stopTimer, triggerGradingFlow])

  const startTimer = useCallback(() => {
    stopTimer()
    isPausedRef.current = false
    timerIntervalRef.current = setInterval(() => {
      if (isPausedRef.current) return

      simLeftRef.current -= 1
      const current = simLeftRef.current
      setSecondsLeft(current)

      if (current <= 0) {
        handleTimeOut()
      }
    }, 1000)
  }, [stopTimer, handleTimeOut])

  const pauseTimer = useCallback(() => {
    isPausedRef.current = true
  }, [])

  const resumeTimer = useCallback(() => {
    isPausedRef.current = false
  }, [])

  useEffect(() => {
    const handleVisibility = () => {
      if (!inRunRef.current) return
      if (document.hidden) {
        pauseTimer()
      } else {
        resumeTimer()
      }
    }

    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      stopTimer()
      document.removeEventListener('visibilitychange', handleVisibility)
      gradingTimersRef.current.forEach((t) => clearTimeout(t))
    }
  }, [pauseTimer, resumeTimer, stopTimer])

  const handleStartSim = () => {
    setInRun(true)
    startTimer()
  }

  const handleAnswerChange = (text: string) => {
    if (isTimeUp) return
    answersRef.current[currentStep] = text
    setAnswers([...answersRef.current])
  }

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleNext = () => {
    if (currentStep < SIM_TASKS.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      triggerGradingFlow(answers)
    }
  }

  const formatTime = (secs: number) => {
    const m = Math.floor(Math.max(0, secs) / 60)
    const s = Math.max(0, secs) % 60
    return `${m}:${s < 10 ? '0' : ''}${s}`
  }

  const currentAnswer = answers[currentStep] || ''
  const wordsCount = currentAnswer.trim() ? currentAnswer.trim().split(/\s+/).length : 0
  const hitLen = wordsCount >= 30
  const hitWhy = /لأن|بسبب|حتى|عشان|لذلك|بحيث|كي /.test(currentAnswer)
  const hitSpec = /[0-9]|«|»|مثلاً|مثلا|مثل |تحديدًا|تحديدا/.test(currentAnswer)

  const isLowTime = secondsLeft <= 60
  const currentTask = SIM_TASKS[currentStep]
  const currentSkillInfo = getSkillArabicLabel(currentTask.skill)

  return (
    <div className={styles.pageContainer} dir="rtl">
      {/* ═══ شريط مسار التقييم الموحد ═══ */}
      <AssessmentStepper
        currentStep={3}
        subtitle="اختبار عملي حقيقي: حل 3 مهام مشتقة من مشكلتك لتحويل إجاباتك إلى أدلة موثقة"
      />

      {/* ═══ 1. شاشة المقدمة: simIntro ═══ */}
      {!inRun && (
        <div id="simIntro" className={styles.introWrapper}>
          <PageHeader
            eyebrow="الخطوة 3 من 6 · مسار التقييم والمطابقة"
            title="تحدّي المحاكاة العملية"
            description="ثلاث مهام تفكير وحل قصيرة مبنية على مشكلتك الواقعية. لا توجد إجابات صحيحة مسبقة — نحن نقيّم منطقك الهندسي وتبريرك للقرارات."
            back={{
              label: 'رجوع لقائمة القدرات',
              onClick: () => navigate(ROUTES.CAPABILITIES),
            }}
          />

          <div className={styles.split}>
            <section className={styles.mainColumn} aria-labelledby="challenge-intro-heading">
              {/* السطح القوي الوحيد (.strong) لكرت بدء المحاكاة */}
              <div className={styles.strongIntroCard}>
                <div className={styles.introHead}>
                  <span className={styles.introBadge}>تحدّي تقييمي مباشر</span>
                  <h2 id="challenge-intro-heading" className={styles.introTitle}>
                    مهام واقعية تقيس عمق تفكيرك
                  </h2>
                  <p className={styles.introDesc}>
                    تم إعداد هذا التحدي خصيصاً للمشكلة التي وصفتها. إجاباتك ستُحلل لمعرفة أسلوبك في بناء
                    المنتج، تصميم واجهة المستخدم، وتخطيط قواعد البيانات.
                  </p>
                </div>

                <div className={styles.simStatsStrip}>
                  <div className={styles.statItem}>
                    <span className={styles.statLabel}>المدة الزمنية</span>
                    <b className={styles.statValue}>
                      <span className="num">15</span> دقيقة
                    </b>
                  </div>
                  <div className={styles.statItem}>
                    <span className={styles.statLabel}>عدد المهام</span>
                    <b className={styles.statValue}>
                      <span className="num">3</span> مهام عملية
                    </b>
                  </div>
                  <div className={styles.statItem}>
                    <span className={styles.statLabel}>مجالات القياس</span>
                    <b className={styles.statValue}>المنتج · الواجهات · البيانات</b>
                  </div>
                </div>

                <div className={styles.introActionRow}>
                  <button
                    type="button"
                    className={`btn dark ${styles.primaryCta}`}
                    id="startSimBtn"
                    onClick={handleStartSim}
                  >
                    <span>ابدأ المهمة الأولى الآن</span>
                    <ArrowLeft size={18} aria-hidden="true" />
                  </button>
                  <span className={styles.introHint}>
                    المؤقت سيبدأ فور الضغط، ويمكنك مراجعة مهامك قبل الإرسال النهائي
                  </span>
                </div>
              </div>
            </section>

            {/* الشريط الجانبي: معايير التقييم والنصائح */}
            <aside className={styles.railColumn} aria-label="معايير التقييم">
              <div className={styles.railCard}>
                <h3 className={styles.railCardTitle}>كيف تُقيَّم إجاباتك؟</h3>
                <ol className={styles.criteriaMiniList}>
                  <li className={styles.criteriaItem}>
                    <span className={styles.criteriaNum}>1</span>
                    <div>
                      <b>فهم المشكلة وربطها</b>
                      <em>هل عكست إجابتك الاحتياج الحقيقي للطلاب أم قدمت كلاماً عاماً؟</em>
                    </div>
                  </li>
                  <li className={styles.criteriaItem}>
                    <span className={styles.criteriaNum}>2</span>
                    <div>
                      <b>تجربة المستخدم والسهولة</b>
                      <em>هل راعيت الطالب وظروف استخدامه اليومية في الحرم الجامعي؟</em>
                    </div>
                  </li>
                  <li className={styles.criteriaItem}>
                    <span className={styles.criteriaNum}>3</span>
                    <div>
                      <b>بنية الحل والتنفيذ</b>
                      <em>هل البنية البرمجية والبيانات المقترحة منطقية وقابلة للتطبيق؟</em>
                    </div>
                  </li>
                  <li className={styles.criteriaItem}>
                    <span className={styles.criteriaNum}>4</span>
                    <div>
                      <b>المنطق والتبرير</b>
                      <em>هل أوضحت «لماذا» اخترت هذا المسار وليس مجرد سرد «ماذا» ستبني؟</em>
                    </div>
                  </li>
                </ol>
              </div>

              <div className={styles.tipCard}>
                <div className={styles.tipHead}>
                  <Sparkles size={16} aria-hidden="true" />
                  <h4>لا توجد إجابة نموذجية واحدة</h4>
                </div>
                <p>
                  نحن نقيس التبرير والمنطق الواقعي. صياغتك الواضحة لأسباب قراراتك ترفع تقييمك أكثر بكثير من
                  استخدام مصطلحات رنانة بلا سياق.
                </p>
              </div>
            </aside>
          </div>
        </div>
      )}

      {/* ═══ 2. شاشة التنفيذ الفعلي: simRun ═══ */}
      {inRun && (
        <div id="simRun" className={styles.runWrapper}>
          {/* شريط حالة المهمة والمؤقت */}
          <div className={styles.statusBarCard}>
            <div className={styles.statusMeta}>
              <div className={styles.taskCounterBadge}>
                <span>المهمة</span>
                <b className="num" id="taskNo">
                  {currentStep + 1}
                </b>
                <span>من</span>
                <span className="num">{SIM_TASKS.length}</span>
              </div>
              <span className={styles.currentSkillPill}>{currentSkillInfo.title}</span>
            </div>

            <div className={styles.timerGroup}>
              <Clock size={18} aria-hidden="true" />
              <span
                className={`${styles.timerDisplay} mono ${isLowTime ? styles.timerLow : ''}`}
                id="timer"
                aria-live="polite"
              >
                {formatTime(secondsLeft)}
              </span>
            </div>
          </div>

          <div className={styles.split}>
            <section className={styles.mainColumn} aria-labelledby="task-question-heading">
              {/* بطاقة المهمة الحالية */}
              <div className={styles.taskCard}>
                <div className={styles.taskHeader}>
                  <span className={styles.skillSubtitle} id="taskSkill">
                    مجال التقييم: {currentSkillInfo.title} ({currentSkillInfo.enName})
                  </span>
                  <h2 id="task-question-heading" className={styles.taskQuestion}>
                    {currentTask.question}
                  </h2>
                  <p className={styles.taskHint} id="taskHint">
                    <HelpCircle size={15} aria-hidden="true" />
                    <span>{currentTask.hint}</span>
                  </p>
                </div>

                {timeUpNotice && (
                  <div className={styles.timeAlert} role="alert">
                    <AlertTriangle size={18} aria-hidden="true" />
                    <span>{timeUpNotice}</span>
                  </div>
                )}

                <div className={styles.answerAreaGroup}>
                  <div className={styles.answerLabelRow}>
                    <label className={styles.answerLabel} htmlFor="answer">
                      إجابتك المقترحة:
                    </label>
                    <span className={styles.wordsBadge} id="ansCount">
                      <span className="num">{wordsCount}</span> كلمة
                    </span>
                  </div>

                  <textarea
                    id="answer"
                    className={styles.answerTextarea}
                    rows={8}
                    placeholder="اكتب فكرتك وتبريرك بالتفصيل هنا..."
                    value={currentAnswer}
                    onChange={(e) => handleAnswerChange(e.target.value)}
                    disabled={isTimeUp}
                    aria-describedby="taskHint"
                  />
                </div>

                {/* أزرار التنقل بين المهام */}
                <div className={styles.taskActionsRow}>
                  <button
                    type="button"
                    className={styles.prevButton}
                    id="prevTask"
                    onClick={handlePrev}
                    disabled={currentStep === 0 || isTimeUp}
                  >
                    <ArrowRight size={16} aria-hidden="true" />
                    <span>المهمة السابقة</span>
                  </button>

                  <button
                    type="button"
                    className={`btn dark ${styles.nextPrimaryButton}`}
                    id="nextTask"
                    onClick={handleNext}
                    disabled={isTimeUp}
                  >
                    <span>
                      {currentStep === SIM_TASKS.length - 1 ? 'أرسل الإجابات للتقييم' : 'المهمة التالية'}
                    </span>
                    {currentStep === SIM_TASKS.length - 1 ? (
                      <Send size={16} aria-hidden="true" />
                    ) : (
                      <ArrowLeft size={16} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </section>

            {/* الشريط الجانبي أثناء التنفيذ */}
            <aside className={styles.railColumn} aria-label="حالة المهام ومؤشرات الكتابة">
              {/* قائمة مهام التحدي */}
              <div className={styles.railCard}>
                <h3 className={styles.railCardTitle}>مهام التحدّي الثلاث</h3>
                <ol className={styles.taskListSide} id="tList">
                  {SIM_TASKS.map((task, idx) => {
                    const isCur = idx === currentStep
                    const hasText = answers[idx] && answers[idx].trim().length > 0
                    const isFinished = hasText && idx !== currentStep
                    const info = getSkillArabicLabel(task.skill)

                    let rowStatusClass = ''
                    if (isCur) rowStatusClass = styles.taskActive
                    else if (isFinished) rowStatusClass = styles.taskDone

                    return (
                      <li key={idx} className={`${styles.taskSideItem} ${rowStatusClass}`}>
                        <span className={styles.taskSideNum} aria-hidden="true">
                          {isFinished ? <CheckCircle2 size={14} /> : <span className="num">{idx + 1}</span>}
                        </span>
                        <div className={styles.taskSideTexts}>
                          <span className={styles.taskSideSkill}>{info.title}</span>
                          <span className={styles.taskSideQ}>{task.question}</span>
                        </div>
                      </li>
                    )
                  })}
                </ol>
              </div>

              {/* مؤشرات الكتابة التوجيهية */}
              <div className={styles.railCard}>
                <div className={styles.signalsHead}>
                  <h3 className={styles.railCardTitle}>مؤشرات الصياغة</h3>
                  <span className={styles.signalsNote}>مؤشرات استرشادية فقط</span>
                </div>
                <div className={styles.signalsList} id="sig3">
                  <div className={`${styles.signalItem} ${hitLen ? styles.signalHit : ''}`} data-k="len">
                    <span className={styles.signalDot} aria-hidden="true" />
                    <span className={styles.signalLabel}>طول كافٍ (30+ كلمة)</span>
                    <span className={`${styles.signalValue} num`}>{wordsCount}</span>
                  </div>

                  <div className={`${styles.signalItem} ${hitWhy ? styles.signalHit : ''}`} data-k="why">
                    <span className={styles.signalDot} aria-hidden="true" />
                    <span className={styles.signalLabel}>يتضمن أسباباً وتبريراً</span>
                    <span className={styles.signalValue}>{hitWhy ? 'نعم' : '—'}</span>
                  </div>

                  <div className={`${styles.signalItem} ${hitSpec ? styles.signalHit : ''}`} data-k="spec">
                    <span className={styles.signalDot} aria-hidden="true" />
                    <span className={styles.signalLabel}>يتضمن أمثلة وتفاصيل</span>
                    <span className={styles.signalValue}>{hitSpec ? 'نعم' : '—'}</span>
                  </div>
                </div>
                <p className={styles.signalsHintText}>
                  هذه المؤشرات تساعدك على تنظيم الإجابة، بينما يُركز التقييم على عمق التفكير والمنطق.
                </p>
              </div>

              {/* تذكير بنص المشكلة */}
              <div className={styles.problemRecallCard}>
                <span className={styles.recallLabel}>المشكلة الأصلية:</span>
                <p id="recallTxt" className={styles.recallText}>
                  {problemText || 'إدارة معلومات طلاب الجامعة — جمع المواد والمواعيد في مكان واحد.'}
                </p>
              </div>
            </aside>
          </div>
        </div>
      )}

      {/* ═══ 3. شاشة لحظة التقييم الانتقالية (Grading Modal) ═══ */}
      {isGrading && (
        <div
          className={styles.gradingOverlay}
          id="grading"
          dir="rtl"
          role="dialog"
          aria-modal="true"
          aria-label="جارٍ تقييم إجاباتك ومقارنتها بالمعايير"
        >
          <div className={styles.gradingCard}>
            <div className={styles.gradingRing} aria-hidden="true" />
            <h2 className={styles.gradingTitle}>جارٍ تحليل وتقييم إجاباتك…</h2>
            <p className={styles.gradingSub}>
              نقارن كل إجابة بمعايير المشكلة ومبادئ التصميم والهندسة — دون الاعتماد على قالب جامد.
            </p>

            <div className={styles.gradingStepsList} id="gSteps">
              <div className={`${styles.gradingStepRow} ${gradingStepsState[0] ? styles.stepDone : ''}`}>
                <span className={styles.stepStatusDot} aria-hidden="true" />
                <span>قراءة وفحص الإجابات الثلاث</span>
              </div>
              <div className={`${styles.gradingStepRow} ${gradingStepsState[1] ? styles.stepDone : ''}`}>
                <span className={styles.stepStatusDot} aria-hidden="true" />
                <span>المقارنة بمعايير كل مهمة ومخرجاتها</span>
              </div>
              <div className={`${styles.gradingStepRow} ${gradingStepsState[2] ? styles.stepDone : ''}`}>
                <span className={styles.stepStatusDot} aria-hidden="true" />
                <span>استخراج نقاط القوة وفرص التطوير</span>
              </div>
              <div className={`${styles.gradingStepRow} ${gradingStepsState[3] ? styles.stepDone : ''}`}>
                <span className={styles.stepStatusDot} aria-hidden="true" />
                <span>احتساب الدرجات وتوثيق الأدلة</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SimulationPage
