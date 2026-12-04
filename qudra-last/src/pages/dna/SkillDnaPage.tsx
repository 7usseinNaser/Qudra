/**
 * SkillDnaPage — الشاشة الخامسة في مسار التقييم (سِجلّ قدراتك والبصمة المهارية).
 *
 * إعادة بناء شاملة بلغة PageKit وسِجلّ الأدلة (Evidence Ledger):
 * - دمج مسار الخطوات الموحد AssessmentStepper (الخطوة 5 من 6).
 * - تخصيص السطح القوي المظلم (.strong) لكرت البصمة التفاعلية SVG مع الحفاظ الكامل على الحسابات الرياضية.
 * - الحفاظ التام على تفاعل Hover على الأذرع وميزة معاينة البصمة قبل أول دليل (emptyMode).
 * - استبدال القوائم العادية بسِجلّ LedgerRow للقدرات مع درجاتها وتوثيقها وأدلتها.
 * - تعريب التسميات وتوفير زر التنقل الأساسي الواحد نحو شاشة النتيجة وخريطة التغطية.
 */

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Sparkles,
  Info,
  Fingerprint,
  RotateCcw,
} from 'lucide-react'
import { ROUTES } from '../../constants/routes'
import { PageHeader } from '../../components/patterns/PageHeader'
import { AssessmentStepper } from '../capabilities/AssessmentStepper'
import styles from './SkillDnaPage.module.css'

interface DnaItem {
  id: string
  nameAr: string
  nameEn: string
  score: number
  verified: boolean
  evidence: string
}

const DNA_ITEMS: DnaItem[] = [
  {
    id: 'ps',
    nameAr: 'حل المشكلات البرمجية',
    nameEn: 'Problem Solving',
    score: 88,
    verified: true,
    evidence: 'من مهمة «ما أول شيء ستبنيه» · 2026-08-29',
  },
  {
    id: 'ui',
    nameAr: 'تجربة وواجهة المستخدم',
    nameEn: 'UI/UX',
    score: 85,
    verified: true,
    evidence: 'من مهمة «الشاشة الرئيسية للطالب» · 2026-08-29',
  },
  {
    id: 'pt',
    nameAr: 'تفكير ومنطق المنتج',
    nameEn: 'Product Thinking',
    score: 78,
    verified: true,
    evidence: 'من ترتيب الأولويات في المهمة الأولى · 2026-08-29',
  },
  {
    id: 'mob',
    nameAr: 'تطوير تطبيقات الجوال',
    nameEn: 'Mobile Development',
    score: 70,
    verified: false,
    evidence: 'لم تُختبر مباشرة — مستنتجة من سياق الإجابات',
  },
  {
    id: 'be',
    nameAr: 'هندسة الأنظمة الخلفية',
    nameEn: 'Backend',
    score: 65,
    verified: false,
    evidence: 'من مهمة بنية البيانات · تحت عتبة التوثيق المستقل',
  },
]

const ARMS = [
  { a: [1, 0], d: [1, -1], run: 30 },
  { a: [1, 0], d: [1, 1], run: 46 },
  { a: [0, 1], d: [1, 1], run: 34 },
  { a: [-1, 0], d: [-1, 1], run: 40 },
  { a: [0, -1], d: [-1, -1], run: 28 },
]

export function SkillDnaPage() {
  const navigate = useNavigate()
  const [emptyMode, setEmptyMode] = useState(false)
  const [hoveredTip, setHoveredTip] = useState<string | null>(null)

  const cx = 200
  const cy = 170
  const S = 0.7071

  const displayData = emptyMode ? [] : DNA_ITEMS

  return (
    <div className={styles.pageContainer} id="dna" dir="rtl">
      {/* ═══ شريط مسار التقييم الموحد ═══ */}
      <AssessmentStepper
        currentStep={5}
        subtitle="توثيق القدرات الحقيقية بأدلة عملية غير قابلة للتزييف بدلاً من الادعاءات الذاتية"
      />

      {/* ═══ رأس الصفحة الموحد ═══ */}
      <PageHeader
        eyebrow="الخطوة 5 من 6 · مسار التقييم والمطابقة"
        title="سِجلّ قدراتك — البصمة المهارية"
        description="قبل قليل كانت مجرد مسميات نظرية في سيرة ذاتية. الآن كل قدرة منها مربوطة بدليل عملي مثبت يمكنك مشاركته وفتحه."
        back={{
          label: 'رجوع لتقييم الإجابات',
          onClick: () => navigate(ROUTES.EVALUATION),
        }}
        actions={
          <div className={styles.headActionBadge}>
            <span className={styles.headBadgeDot} />
            <span>
              <b className="num">3</b> قدرات معتمدة بأدلة
            </span>
          </div>
        }
      />

      {/* ═══ السطح القوي المظلم الوحيد في الشاشة (.strong) لكرت البصمة ═══ */}
      <section className={styles.strongVisualizerBox} aria-labelledby="dna-visualizer-heading">
        <div className={styles.visualizerHead}>
          <div className={styles.visualizerTitleGroup}>
            <span className={styles.visualizerKicker}>البصمة المهارية الرقمية</span>
            <h2 id="dna-visualizer-heading" className={styles.visualizerTitle}>
              بصمتك المعمارية الفريدة
            </h2>
          </div>
          <span className={styles.visualizerSub}>
            تتولد ديناميكياً من درجاتك وأدلتك — لا تتطابق مع شخص آخر
          </span>
        </div>

        {/* حاوية الـ SVG التفاعلية */}
        <div className={styles.svgContainer}>
          <div id="sigHost" className={styles.svgHost}>
            <svg
              className={styles.sigSvg}
              id="sigSvg"
              viewBox="10 58 380 235"
              role="img"
              aria-label="رسم بياني لبصمة قدراتك المهارية"
            >
              {displayData.map((d, i) => {
                const arm = ARMS[i]
                const col = d.verified ? '#22C9C6' : '#FFD566'
                const L2 = 26 + d.score * 0.88

                const x1 = cx + arm.a[0] * arm.run
                const y1 = cy + arm.a[1] * arm.run
                const x2 = x1 + arm.d[0] * L2 * S
                const y2 = y1 + arm.d[1] * L2 * S
                const r = 4.5 + Math.min(d.score / 18, 6)

                const anchor = arm.d[0] > 0 ? 'start' : 'end'
                const lx = x2 + (arm.d[0] > 0 ? r + 6 : -(r + 6))
                const ly = y2 + (arm.d[1] > 0 ? 12 : -8)

                const pathD = `M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}`

                return (
                  <g
                    key={d.id}
                    className={styles.armGroup}
                    onMouseEnter={() => setHoveredTip(`${d.nameAr}: ${d.evidence}`)}
                    onMouseLeave={() => setHoveredTip(null)}
                    style={{ cursor: 'pointer' }}
                  >
                    <path
                      className={`${styles.armPath} ${d.verified ? '' : styles.armPending}`}
                      d={pathD}
                      fill="none"
                      stroke={col}
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray={d.verified ? undefined : '5 5'}
                    />
                    {/* مسار اللمس الواسع للتفاعل المريح */}
                    <path
                      d={pathD}
                      fill="none"
                      stroke="transparent"
                      strokeWidth="24"
                      strokeLinecap="round"
                    />
                    <circle
                      cx={x2.toFixed(1)}
                      cy={y2.toFixed(1)}
                      r={r.toFixed(1)}
                      fill={d.verified ? col : 'none'}
                      stroke={col}
                      strokeWidth="2.4"
                      strokeDasharray={d.verified ? undefined : '3 3'}
                    />
                    <text
                      className={`${styles.armLabel} ${d.verified ? styles.armLabelVerified : ''}`}
                      x={lx.toFixed(1)}
                      y={ly.toFixed(1)}
                      textAnchor={anchor}
                    >
                      {d.nameAr} ({d.score}%)
                    </text>
                  </g>
                )
              })}

              {/* النواة المركزية */}
              <circle
                cx={cx}
                cy={cy}
                r="15"
                fill="none"
                stroke="#F1FAF9"
                strokeWidth="4"
              />
              <circle cx={cx} cy={cy} r="6.5" fill="#22C9C6" />
            </svg>
          </div>

          {/* التلميح التفاعلي عند المرور */}
          <div className={styles.tipBox} id="sigTip">
            <span className={styles.tipText}>
              {hoveredTip || 'مرّر على أي ذراع لاستعراض دليله ومصدره المعتمد.'}
            </span>
          </div>

          <div className={styles.visualizerFootInfo}>
            <p className={styles.visualizerNote}>
              النواة تمثلك. كل ذراع يعبر عن قدرة: طوله يحدد المستوى، وحجم عقدته يحدد قوة الدليل.
              الخطوط المكتملة مثبتة، والمتقطعة قيد التوثيق.
            </p>

            <button
              type="button"
              className={styles.toggleEmptyButton}
              id="emptyBtn"
              onClick={() => setEmptyMode(!emptyMode)}
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>
                {emptyMode ? 'عرض البصمة بالأدلة الموثّقة' : 'كيف تبدو البصمة قبل أول دليل؟'}
              </span>
            </button>
          </div>

          {emptyMode && (
            <div className={styles.emptyExplainCard} id="emptyNote">
              <Info size={18} aria-hidden="true" />
              <p>
                نواة بلا أذرع. <b>ملفك فارغ لأنك لم تثبت شيئاً بعد</b> — وهذا بالضبط المكان الصحيح
                للبدء. كل تحدٍ تحلّه يرسم ذراعاً موثقاً فورياً في بصمتك.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ═══ سِجلّ القدرات المعتمدة (Ledger Card) ═══ */}
      <section className={styles.ledgerSection} aria-labelledby="dna-ledger-heading">
        <div className={styles.ledgerHeader}>
          <div>
            <h2 id="dna-ledger-heading" className={styles.ledgerTitle}>
              سِجلّ الأدلة والقدرات
            </h2>
            <p className={styles.ledgerDesc}>
              الشريط يوضح مستوى الأداء · الشارة تحدد حالة الاعتماد الموثق
            </p>
          </div>
          <span className={styles.ledgerCountBadge}>
            <span className="num">5</span> قدرات في السِجلّ
          </span>
        </div>

        <ul className={styles.ledgerList} id="dnaList" aria-label="قائمة تفاصيل القدرات">
          {DNA_ITEMS.map((item) => (
            <li
              key={item.id}
              className={`${styles.ledgerRow} ${item.verified ? '' : styles.rowPending}`}
            >
              <div className={styles.ledgerRowLeading}>
                <span
                  className={`${styles.stateStamp} ${item.verified ? styles.stateProven : styles.stateClaimed}`}
                >
                  {item.verified ? (
                    <>
                      <CheckCircle2 size={13} aria-hidden="true" />
                      <span>مثبتة بدليل</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle size={13} aria-hidden="true" />
                      <span>قيد التوثيق</span>
                    </>
                  )}
                </span>
                <div className={styles.nameGroup}>
                  <h3 className={styles.capabilityName}>{item.nameAr}</h3>
                  <span className={styles.capabilityEnName}>({item.nameEn})</span>
                </div>
              </div>

              <div className={styles.ledgerRowMeterGroup}>
                <div className={styles.meterTrack} aria-hidden="true">
                  <div
                    className={`${styles.meterFill} ${item.verified ? '' : styles.meterFillPending}`}
                    style={{ width: `${item.score}%` }}
                  />
                </div>
                <span className={`${styles.scoreText} num`}>{item.score}%</span>
              </div>

              <div className={styles.ledgerRowTrailing}>
                <span className={styles.evidenceSourceTag}>{item.evidence}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ═══ كرت التوضيح: لماذا هذا ليس CV؟ ═══ */}
      <section className={styles.philosophyCard} aria-labelledby="why-not-cv-heading">
        <div className={styles.philosophyHead}>
          <Fingerprint size={22} className={styles.philosophyIcon} aria-hidden="true" />
          <h3 id="why-not-cv-heading" className={styles.philosophyTitle}>
            لماذا يختلف هذا عن السيرة الذاتية التقليدية؟
          </h3>
        </div>
        <p className={styles.philosophyText}>
          كل رقم وسِجلّ ظاهر هنا استُخرج من تحدٍ عملي حللته قبل دقائق، ومحفوظ معه السؤال نفسه وإجابتك
          النصية وتقييمها. أي شريك أو شركة تفتح ملفك تستطيع فحص الدليل المباشر — دون الحاجة لتصديق
          ادعاءات نظرية.
        </p>
      </section>

      {/* ═══ الإجراء الأساسي الموحد ═══ */}
      <footer className={styles.pageFooter}>
        <div className={styles.actionCard}>
          <div className={styles.actionInfo}>
            <Sparkles size={20} className={styles.actionIcon} aria-hidden="true" />
            <div>
              <b>المحطة الأخيرة: خريطة تغطية المشروع</b>
              <p>اكتشف ما يغطيه سِجلّك وما تحتاجه من فريق أو أدوات لإكمال المشكلة</p>
            </div>
          </div>

          <button
            type="button"
            className={`btn dark ${styles.primaryCta}`}
            id="toResultBtn"
            onClick={() => navigate(ROUTES.RESULT)}
          >
            <span>ما الذي ينقصني لإكمال المشروع؟</span>
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
        </div>
      </footer>
    </div>
  )
}

export default SkillDnaPage
