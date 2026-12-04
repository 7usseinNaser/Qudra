/**
 * CapabilitiesPage — الشاشة الثانية في مسار التقييم (القدرات المطلوبة).
 *
 * إعادة تصميم كاملة بلغة PageKit المعاصرة وسِجلّ الأدلة (Evidence Ledger):
 * - مسار التقييم الموحد عبر AssessmentStepper (الخطوة 2 من 6).
 * - ملخص المشكلة وتصنيفها في سجل واضح وهادئ.
 * - استبدال شبكة البطاقات بقائمة Ledger متسقة للقدرات الخمس (أساسية ومساندة).
 * - سطح قوي واحد (.strong) لكرت الانتقال للمحاكاة مع الزر الرئيسي الواحد.
 * - شريط جانبي يوضح معايير الأولويات والمستثنيات بوضوح.
 * - دعم كامل للتجاوب والجوال (Sticky CTA bar).
 */

import { Link, useNavigate } from 'react-router-dom'
import {
  Layout,
  Smartphone,
  Server,
  Database,
  Lightbulb,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Clock,
  SlidersHorizontal,
  MinusCircle,
} from 'lucide-react'
import { ROUTES } from '../../constants/routes'
import { useProblem } from '../../contexts/useProblem'
import { PageHeader } from '../../components/patterns/PageHeader'
import { AssessmentStepper } from './AssessmentStepper'
import styles from './CapabilitiesPage.module.css'

function CapabilityIcon({ iconKey }: { iconKey: string }) {
  switch (iconKey) {
    case 'layout':
      return <Layout size={20} aria-hidden="true" />
    case 'phone':
      return <Smartphone size={20} aria-hidden="true" />
    case 'server':
      return <Server size={20} aria-hidden="true" />
    case 'db':
      return <Database size={20} aria-hidden="true" />
    case 'bulb':
    default:
      return <Lightbulb size={20} aria-hidden="true" />
  }
}

export function CapabilitiesPage() {
  const navigate = useNavigate()
  const { summary, category, capabilities } = useProblem()

  const problemSummaryText = summary || 'إدارة معلومات طلاب الجامعة — جمع المواد والمواعيد في مكان واحد'
  const categoryLabel = category || 'تعليم وإدارة معلومات'

  return (
    <div className={styles.pageContainer} dir="rtl">
      {/* ═══ شريط مسار التقييم الموحد ═══ */}
      <AssessmentStepper
        currentStep={2}
        subtitle="استخراج القدرات الأساسية والمساندة المستخلصة مباشرة من نص المشكلة"
      />

      {/* ═══ رأس الصفحة الموحد ═══ */}
      <PageHeader
        eyebrow="الخطوة 2 من 6 · مسار التقييم والمطابقة"
        title="لحل مشكلتك، تحتاج 5 قدرات رئيسية"
        description="ليست قائمة عشوائية — كل قدرة مستخلصة بدقة من نصك، ومصنفة حسب الأهمية الواقعية للتنفيذ."
        back={{
          label: 'رجوع لتعديل وصف المشكلة',
          onClick: () => navigate(ROUTES.PROBLEM),
        }}
      />

      {/* ═══ ملخص المشكلة كما فهمها النظام ═══ */}
      <section className={styles.summaryCard} aria-labelledby="problem-summary-title">
        <div className={styles.summaryRow}>
          <div className={styles.summaryTextGroup}>
            <span id="problem-summary-title" className={styles.summaryLabel}>
              المشكلة كما حلّلها النظام:
            </span>
            <p className={styles.summaryContent}>{problemSummaryText}</p>
          </div>
          <div className={styles.categoryBadgeGroup}>
            <span className={styles.categoryLabel}>التصنيف القطاعي</span>
            <span className={styles.categoryBadge}>{categoryLabel}</span>
          </div>
        </div>
      </section>

      {/* ═══ التخطيط المزدوج (المحتوى الرئيسي + الشريط الجانبي) ═══ */}
      <div className={styles.split}>
        <section className={styles.mainColumn} aria-labelledby="capabilities-list-heading">
          {/* سِجلّ القدرات بأسلوب Ledger */}
          <div className={styles.ledgerCard}>
            <div className={styles.ledgerHead}>
              <div>
                <h2 id="capabilities-list-heading" className={styles.ledgerTitle}>
                  القدرات المستخرجة
                </h2>
                <p className={styles.ledgerSub}>
                  3 قدرات أساسية لا يقوم الحل بدونها، وقدرتان مساندتان ترفعان جودة النتيجة
                </p>
              </div>
              <span className={styles.countBadge}>
                <span className="num">5</span> قدرات
              </span>
            </div>

            <ul className={styles.capabilitiesList} aria-label="قائمة القدرات المستخرجة">
              {capabilities.map((cap) => {
                const isEssential = cap.priority === 'أساسية'
                return (
                  <li key={cap.id} className={styles.capabilityRow}>
                    <div
                      className={styles.rowIcon}
                      data-essential={isEssential ? 'true' : 'false'}
                      aria-hidden="true"
                    >
                      <CapabilityIcon iconKey={cap.iconKey} />
                    </div>

                    <div className={styles.rowBody}>
                      <div className={styles.rowTitleBar}>
                        <h3 className={styles.capabilityName}>{cap.name}</h3>
                        <span
                          className={`${styles.priorityStamp} ${isEssential ? styles.priorityEssential : styles.prioritySupport}`}
                        >
                          {isEssential ? 'قدرة أساسية' : 'قدرة مساندة'}
                        </span>
                      </div>
                      <p className={styles.capabilityReason}>
                        <q>{cap.reason}</q>
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* السطح القوي المظلم الوحيد في الشاشة (.strong) لكرت الدعوة للمحاكاة */}
          <section className={styles.strongChallengeBox} aria-labelledby="challenge-cta-title">
            <div className={styles.challengeHead}>
              <div className={styles.challengeIcon} aria-hidden="true">
                <Clock size={28} />
              </div>
              <div className={styles.challengeInfo}>
                <span className={styles.challengeKicker}>المرحلة التالية</span>
                <h2 id="challenge-cta-title" className={styles.challengeTitle}>
                  الآن سنختبر قدرتك الفعلية عليها
                </h2>
              </div>
            </div>

            <p className={styles.challengeText}>
              لن نسألك «هل تجيد هذه المهارات؟». سنمنحك 3 مهام واقعية مشتقة من مشكلتك أنت لتقوم بحلها مباشرة
              — وإجاباتك ستتحول إلى دليل موثق وسِجلّ مهارات رسمي.
            </p>

            <div className={styles.ctaRow}>
              <button
                type="button"
                id="toSimBtn"
                className={`btn dark ${styles.primaryCta}`}
                onClick={() => navigate(ROUTES.SIMULATION)}
              >
                <span>ابدأ تحدي المحاكاة الآن</span>
                <ArrowLeft size={18} aria-hidden="true" />
              </button>
              <span className={styles.ctaTimeHint}>
                المحاكاة تتضمن <span className="num">3</span> مهام لمدة <span className="num">15</span> دقيقة تقريبياً
              </span>
            </div>
          </section>
        </section>

        {/* الشريط الجانبي التوجيهي */}
        <aside className={styles.railColumn} aria-label="سياق التقييم والشروط">
          {/* كرت ترتيب الأولوية */}
          <div className={styles.railCard}>
            <div className={styles.railCardHead}>
              <SlidersHorizontal size={18} aria-hidden="true" />
              <h3 className={styles.railCardTitle}>كيف رتّبنا الأولويات؟</h3>
            </div>
            <div className={styles.priorityGuides}>
              <div className={styles.priorityGuideItem}>
                <div className={styles.guideBarHead}>
                  <b>أساسية (ضرورية)</b>
                  <span className="num">100%</span>
                </div>
                <div className={styles.meterTrack} aria-hidden="true">
                  <div className={styles.meterFill} style={{ width: '100%' }} />
                </div>
                <p className={styles.guideNote}>بدونها يتعذر حل المشكلة أو إطلاق النسخة الأولى.</p>
              </div>

              <div className={styles.priorityGuideItem}>
                <div className={styles.guideBarHead}>
                  <b>مساندة (تحسينية)</b>
                  <span className="num">55%</span>
                </div>
                <div className={styles.meterTrack} aria-hidden="true">
                  <div className={`${styles.meterFill} ${styles.supportMeter}`} style={{ width: '55%' }} />
                </div>
                <p className={styles.guideNote}>ترفع من جودة وكفاءة الحل ولا تعطل تدشين المشروع.</p>
              </div>
            </div>
            <p className={styles.railFootNote}>
              الاشتقاق مباشر: ما تم ذكره صراحة في وصفك يعتبر أساسياً، وما تطلبته المعمارية مسانداً.
            </p>
          </div>

          {/* كرت ما تم استثناؤه عن قصد */}
          <div className={styles.railCard}>
            <div className={styles.railCardHead}>
              <MinusCircle size={18} aria-hidden="true" />
              <h3 className={styles.railCardTitle}>استُثني عن قصد</h3>
            </div>
            <p className={styles.railSubDesc}>
              لأن مشكلتك لا تطلبها في المرحلة الحالية — فلن نحاسبك أو نختبرك عليها:
            </p>
            <ul className={styles.excludedList}>
              <li className={styles.excludedItem}>
                <b>تطبيق موبايل أصلي (Native)</b>
                <span>وصفت «تطبيقاً» عاماً — واجهة الويب المتجاوبة كافية للنسخة الأولى.</span>
              </li>
              <li className={styles.excludedItem}>
                <b>بوابات الدفع الإلكتروني</b>
                <span>لا توجد عمليات بيع أو شراء مالية في نطاق المشكلة الحالية.</span>
              </li>
              <li className={styles.excludedItem}>
                <b>صلاحيات المستخدمين المعقدة</b>
                <span>المستخدم المستهدف موحد: الطالب الجامعي.</span>
              </li>
            </ul>
          </div>

          {/* كرت ما سيختبر في المحاكاة */}
          <div className={styles.railFocusCard}>
            <div className={styles.railFocusHead}>
              <CheckCircle2 size={18} aria-hidden="true" />
              <h4>سنختبرك عملياً على 3 منها</h4>
            </div>
            <p>
              تحدي المحاكاة يقيس أسلوب تفكيرك في <b>منطق المنتج</b>، <b>تجربة المستخدم والواجهات</b>، و
              <b>هندسة البيانات والخلفية</b>. باقي القدرات تُستنتج من مبرراتك.
            </p>
          </div>
        </aside>
      </div>

      {/* روابط التنقل السفلية */}
      <footer className={styles.pageFooter}>
        <Link to={ROUTES.PROBLEM} className={styles.backLink}>
          <ArrowRight size={16} aria-hidden="true" />
          <span>رجوع لتعديل وصف المشكلة</span>
        </Link>
      </footer>
    </div>
  )
}

export default CapabilitiesPage
