/**
 * ProblemInputPage — الشاشة الأولى في مسار التقييم (وصف المشكلة).
 * معاد بناؤها بلغة PageKit المعاصرة ومسار الخطوات الموحد.
 */

import { useState, useRef, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertCircle, Lock } from 'lucide-react'
import { ROUTES } from '../../constants/routes'
import { useProblem } from '../../contexts/useProblem'
import { PageHeader } from '../../components/patterns/PageHeader'
import { QudraLogo } from '../../components/ui/QudraLogo'
import { AssessmentStepper } from '../capabilities/AssessmentStepper'
import styles from './ProblemInputPage.module.css'

const EXAMPLES = [
  'أريد بناء تطبيق يساعد طلاب الجامعة على إيجاد موادهم ومواعيدهم بسهولة.',
  'عندنا مركز اتصال يستقبل 400 مكالمة عربية يوميًا، ونريد تحويلها إلى نص وتحليل الشكاوى.',
  'أريد متجرًا إلكترونيًا صغيرًا لبيع منتجات يدوية، مع دفع إلكتروني وتتبّع للطلبات.',
]

const STAGES = [
  { title: 'فهم المشكلة', output: 'طلاب جامعة · معلومات موزّعة · مواد ومواعيد' },
  { title: 'التصنيف', output: 'تعليم — إدارة معلومات، لا شبكة اجتماعية' },
  { title: 'النتيجة المطلوبة', output: 'مكان واحد يجمع المواد والمواعيد للطالب' },
  { title: 'استخراج القدرات', output: '5 قدرات: منها 3 أساسية و2 مساندة' },
  { title: 'توليد المحاكاة', output: '3 مهام مبنية على مشكلتك أنت' },
  { title: 'تجهيز معايير التقييم', output: '4 معايير لكل مهمة' },
]

const PHRASES = [
  { phrase: 'بناء تطبيق', pulled: 'تطوير تطبيقات الجوال' },
  { phrase: 'طلاب الجامعة', pulled: 'تصميم تجربة وواجهة المستخدم' },
  { phrase: 'موادهم ومواعيدهم', pulled: 'هندسة الأنظمة وقواعد البيانات' },
  { phrase: 'بسهولة', pulled: 'تفكير ومنطق المنتج' },
]

export function ProblemInputPage() {
  const navigate = useNavigate()
  const { problemText, setProblemText } = useProblem()
  const [inputText, setInputText] = useState<string>(problemText || EXAMPLES[0])
  const [hasError, setHasError] = useState<boolean>(false)

  // حالات شاشة التحليل
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false)
  const [activeStageIdx, setActiveStageIdx] = useState<number>(-1)
  const [doneStageIdxs, setDoneStageIdxs] = useState<number[]>([])
  const [progressPercent, setProgressPercent] = useState<number>(0)
  const [showExtract, setShowExtract] = useState<boolean>(false)
  const [litIndices, setLitIndices] = useState<number[]>([])
  const [onIndices, setOnIndices] = useState<number[]>([])

  const textareaRef = useRef<HTMLTextAreaElement | null>(null)
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([])

  // تنظيف المؤقتات عند تفكيك المكون
  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout)
      timersRef.current = []
    }
  }, [])

  // اختيار أحد الأمثلة الجاهزة
  const handleUseExample = useCallback((index: number) => {
    const text = EXAMPLES[index]
    setInputText(text)
    setHasError(false)
    if (textareaRef.current) {
      textareaRef.current.focus()
    }
  }, [])

  // بدء التحليل عند الضغط على الزر
  const handleAnalyze = useCallback(() => {
    const trimmed = inputText.trim()
    if (trimmed.length < 15) {
      setHasError(true)
      if (textareaRef.current) {
        textareaRef.current.focus()
      }
      return
    }

    setHasError(false)
    setProblemText(trimmed)

    // التحقق من تفضيل تقليل الحركة للتخطي الفوري
    const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      navigate(ROUTES.CAPABILITIES)
      return
    }

    // تنشيط شاشة التحليل
    setIsAnalyzing(true)
    setActiveStageIdx(0)
    setDoneStageIdxs([])
    setProgressPercent(0)
    setShowExtract(false)
    setLitIndices([])
    setOnIndices([])

    timersRef.current.forEach(clearTimeout)
    timersRef.current = []

    // جدولة المراحل الست
    STAGES.forEach((_, i) => {
      timersRef.current.push(
        setTimeout(() => {
          setActiveStageIdx(i)
        }, i * 780),
      )

      timersRef.current.push(
        setTimeout(() => {
          setDoneStageIdxs((prev) => [...prev, i])
          setProgressPercent(Math.round(((i + 1) / STAGES.length) * 100))
        }, i * 780 + 700),
      )
    })

    // إبراز العبارات المستخرجة عند المرحلة الرابعة
    timersRef.current.push(
      setTimeout(() => {
        setShowExtract(true)
        PHRASES.forEach((_, k) => {
          timersRef.current.push(
            setTimeout(() => {
              setLitIndices((prev) => [...prev, k])
              timersRef.current.push(
                setTimeout(() => {
                  setOnIndices((prev) => [...prev, k])
                }, 260),
              )
            }, k * 620),
          )
        })
      }, 3 * 780),
    )

    // الانتقال لصفحة القدرات بعد اكتمال جميع المراحل
    timersRef.current.push(
      setTimeout(() => {
        setIsAnalyzing(false)
        navigate(ROUTES.CAPABILITIES)
      }, STAGES.length * 780 + 1500),
    )
  }, [inputText, navigate, setProblemText])

  const subText = inputText.length > 70 ? `${inputText.slice(0, 70)}…` : inputText

  return (
    <div className={styles.pageContainer} dir="rtl">
      {/* ═══ شريط التقدم الموحد ═══ */}
      <AssessmentStepper
        currentStep={1}
        subtitle="صياغة المشكلة بلغة طبيعية تمهيداً لاستخراج القدرات وبناء تحدي المحاكاة"
      />

      {/* ═══ رأس الصفحة الموحد ═══ */}
      <PageHeader
        eyebrow="الخطوة 1 من 6 · مسار التقييم والمطابقة"
        title="ما المشكلة التي تريد حلّها؟"
        description="لا نسألك عن مسميات أو مؤهلات نظرية. اكتب التحدي أو الفكرة بأسلوبك، ونحن نستخرج القدرات المطلوبة بدقة ونبني محاكاة مخصصة لاختبارها."
      />

      {/* ═══ التخطيط المقسم: النموذج والقائمة الجانبية ═══ */}
      <div className={styles.split}>
        <section className={styles.mainColumn} aria-labelledby="problem-form-heading">
          <div className={styles.inputCard}>
            <div className={styles.inputHead}>
              <h2 id="problem-form-heading" className={styles.inputTitle}>
                صِف المشكلة أو الهدف المطلوب
              </h2>
              <span className={styles.inputSub}>اكتب جملة أو جملتين على الأقل</span>
            </div>

            <div className={`${styles.textareaWrapper} ${hasError ? styles.hasError : ''}`}>
              <textarea
                id="problemTextInput"
                ref={textareaRef}
                className={styles.textarea}
                aria-label="وصف المشكلة المطلوب حلها"
                aria-invalid={hasError}
                aria-describedby={hasError ? 'inputErrorNotice' : undefined}
                rows={5}
                value={inputText}
                onChange={(e) => {
                  setInputText(e.target.value)
                  if (e.target.value.trim().length >= 15) {
                    setHasError(false)
                  }
                }}
                placeholder="مثال: نريد بناء تطبيق يساعد طلاب الجامعة على تتبع جداولهم وموادهم المشتركة في مكان واحد..."
              />
              <div className={styles.textareaFoot}>
                <span className="num">{inputText.length} / 2000 حرف</span>
                <span>لا يشترط تحديد لغات برمجة أو أطر عمل</span>
              </div>
            </div>

            {hasError && (
              <p id="inputErrorNotice" className={styles.errorMessage} role="alert">
                <AlertCircle size={16} aria-hidden="true" />
                <span>يرجى كتابة وصف أطول للمشكلة (15 حرفاً على الأقل) لتمكين التحليل الدقيق.</span>
              </p>
            )}

            {/* أمثلة سريعة */}
            <div className={styles.examplesSection}>
              <span className={styles.examplesLabel}>أو ابدأ بنموذج جاهز:</span>
              <div className={styles.chipsList}>
                <button type="button" className={styles.chipBtn} onClick={() => handleUseExample(0)}>
                  تطبيق جامعي
                </button>
                <button type="button" className={styles.chipBtn} onClick={() => handleUseExample(1)}>
                  تحليل مكالمات
                </button>
                <button type="button" className={styles.chipBtn} onClick={() => handleUseExample(2)}>
                  متجر إلكتروني
                </button>
              </div>
            </div>

            {/* الإجراء الأساسي الموحد */}
            <div className={styles.actionRow}>
              <button
                type="button"
                id="pSubmitBtn"
                className={`btn dark ${styles.primaryCta}`}
                onClick={handleAnalyze}
              >
                حلّل المشكلة واستخرج القدرات ←
              </button>
              <span className={styles.actionNote}>
                التحليل يستغرق عادة حوالي <span className="num">14</span> ثانية
              </span>
            </div>
          </div>
        </section>

        {/* الشريط الجانبي التوجيهي */}
        <aside className={styles.railColumn} aria-label="إرشادات المسار">
          <div className={styles.sideCard}>
            <h3 className={styles.sideCardTitle}>ماذا يحدث بعد التحليل؟</h3>
            <ol className={styles.miniSteps}>
              <li className={styles.miniStepItem}>
                <span className={styles.miniStepNum}>1</span>
                <div>
                  <b>استخراج القدرات الواقعية</b>
                  <em>نحدد ما تحتاجه المشكلة فعلاً من سطور نصك، دون حشو نظري.</em>
                </div>
              </li>
              <li className={styles.miniStepItem}>
                <span className={styles.miniStepNum}>2</span>
                <div>
                  <b>بناء المحاكاة المخصصة</b>
                  <em>توليد 3 مهام عملية مطابقة للمشكلة لاختبار كيفية تفكيرك وحلك.</em>
                </div>
              </li>
              <li className={styles.miniStepItem}>
                <span className={styles.miniStepNum}>3</span>
                <div>
                  <b>توثيق الأدلة وسِجلّ القدرات</b>
                  <em>تتحول إجاباتك إلى أدلة مثبتة وبصمة مهارية يمكن مشاركتها.</em>
                </div>
              </li>
            </ol>
          </div>

          <div className={styles.privacyCard}>
            <Lock size={16} aria-hidden="true" />
            <p>
              بيانات مشكلتك مشفرة ومحمية، ولا تُستخدم في تدريب نماذج عامة ولا تُشارك مع أي طرف خارجي.
            </p>
          </div>
        </aside>
      </div>

      {/* ═══ شاشة التحليل المرحلية (Overlay) ═══ */}
      {isAnalyzing && (
        <div
          className={styles.analyzingOverlay}
          dir="rtl"
          role="dialog"
          aria-modal="true"
          aria-label="جارٍ تحليل مشكلتك واستخراج القدرات"
        >
          <div className={styles.analyzingCard}>
            <div className={styles.analyzingTop}>
              <QudraLogo size={44} aria-hidden="true" alt="" />
              <div>
                <h2 className={styles.analyzingTitle}>جارٍ تفكيك المشكلة واستخراج القدرات…</h2>
                <p className={styles.analyzingSub}>{subText}</p>
              </div>
            </div>

            {/* استخراج العبارات المباشرة */}
            <div className={`${styles.extractBox} ${showExtract ? styles.active : ''}`}>
              <span className={styles.extractLabel}>الأدلة المستخلصة من نصّك مباشرة:</span>
              <div className={styles.extractQuote}>
                {PHRASES.map((item, idx) => (
                  <span key={item.phrase}>
                    {idx > 0 ? ' ' : ''}
                    <mark className={litIndices.includes(idx) ? styles.litMark : ''}>
                      {item.phrase}
                    </mark>
                  </span>
                ))}
              </div>
              <div className={styles.extractedPills}>
                {PHRASES.map((item, idx) => (
                  <span
                    key={item.pulled}
                    className={`${styles.extractedPill} ${onIndices.includes(idx) ? styles.active : ''}`}
                  >
                    <span>●</span>
                    {item.pulled}
                  </span>
                ))}
              </div>
            </div>

            {/* مراحل التحليل الست */}
            <div className={styles.stagesList} role="list">
              {STAGES.map((st, i) => {
                const isDone = doneStageIdxs.includes(i)
                const isAct = activeStageIdx === i && !isDone
                let rowState = ''
                if (isDone) rowState = styles.done
                else if (isAct) rowState = styles.active

                return (
                  <div key={st.title} className={`${styles.stageRow} ${rowState}`} role="listitem">
                    <span className={styles.stageNode} aria-hidden="true" />
                    <div className={styles.stageContent}>
                      <span className={styles.stageTitle}>{st.title}</span>
                      <span className={styles.stageOutput}>{st.output}</span>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className={styles.progressBarContainer} aria-hidden="true">
              <div className={styles.progressBarValue} style={{ width: `${progressPercent}%` }} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProblemInputPage
