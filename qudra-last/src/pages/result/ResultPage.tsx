/**
 * ResultPage — الشاشة السادسة والأخيرة في مسار التقييم (خريطة النتيجة وبناء الفريق).
 * معاد تصميمها بلغة PageKit المعاصرة ونمط سِجلّ الأدلة (Ledger).
 */

import { useNavigate } from 'react-router-dom'
import { UserCheck, Bot, ArrowLeft, RefreshCw } from 'lucide-react'
import { ROUTES } from '../../constants/routes'
import { useProblem } from '../../contexts/useProblem'
import { useRole } from '../../contexts/useRole'
import { PageHeader } from '../../components/patterns/PageHeader'
import { LedgerSection, LedgerList, LedgerRow } from '../../components/patterns/Ledger'
import { AssessmentStepper } from '../capabilities/AssessmentStepper'
import { toArabicCapability } from '../capabilities/capability-helpers'
import styles from './ResultPage.module.css'

interface MatchRow {
  name: string
  score: number
  isGap?: boolean
}

const MATCH_ROWS: MatchRow[] = [
  { name: 'Problem Solving', score: 88 },
  { name: 'UI/UX', score: 85 },
  { name: 'Product Thinking', score: 78 },
  { name: 'Mobile Development', score: 70 },
  { name: 'Backend', score: 40, isGap: true },
]

export function ResultPage() {
  const navigate = useNavigate()
  const { setProblemText } = useProblem()
  const { user } = useRole()

  const handleRestart = () => {
    setProblemText('')
    navigate(ROUTES.PROBLEM)
  }

  return (
    <div className={styles.pageContainer} dir="rtl">
      {/* ═══ شريط مسار التقييم الموحد ═══ */}
      <AssessmentStepper
        currentStep={6}
        subtitle="خريطة التغطية الشاملة وتحديد خطة إكمال متطلبات المشروع"
      />

      {/* ═══ رأس الصفحة الموحد ═══ */}
      <PageHeader
        eyebrow="الخطوة 6 من 6 · الاعتماد النهائي وخريطة المشروع"
        title="خريطة تغطية مشروعك وبناء الفريق"
        description="من مجرد فكرة كُتبت قبل دقائق، إلى قدرات مثبتة بأدلة حقيقية، وخطة عملية واضحة لسد الفجوات وإطلاق المشروع بنجاح."
      />

      {/* ═══ السطح القوي الوحيد في الشاشة: ملخص التغطية ═══ */}
      <section className={styles.strongCoverageCard} aria-labelledby="coverage-summary-heading">
        <div className={styles.coverageInfo}>
          <span className={styles.coverageKicker}>نسبة التغطية الكلية</span>
          <h2 id="coverage-summary-heading" className={styles.coverageTitle}>
            تغطّي 65% من متطلبات إطلاق المشروع
          </h2>
          <p className={styles.coverageDesc}>
            أثبتت قدرتك في إدارة المنتج، تجربة المستخدم، وحل المشكلات البرمجية. لإكمال النسخة الأولى تحتاج فقط لعضو واحد في الأنظمة الخلفية وأداة مساعدة لقواعد البيانات.
          </p>
        </div>

        <div className={styles.coverageStatBox}>
          <span className={`${styles.coveragePercentNum} num`}>65%</span>
          <span className={styles.coveragePercentLabel}>تغطية مثبتة بالأدلة</span>
        </div>
      </section>

      <div className={styles.split}>
        {/* العمود الرئيسي */}
        <div className={styles.mainColumn}>
          {/* سِجلّ القدرات والتغطية بنمط Ledger */}
          <div className={styles.ledgerCard}>
            <LedgerSection title="توزيع التغطية لكل قدرة مطلوبة" count={MATCH_ROWS.length}>
              <LedgerList label="تفصيل تغطية القدرات ونقاط الفجوة">
                {MATCH_ROWS.map((m) => (
                  <LedgerRow
                    key={m.name}
                    primary={
                      <div className={styles.coverageRowTrack}>
                        <div className={styles.coverageRowMeta}>
                          <span>{toArabicCapability(m.name)}</span>
                          <span className="num">
                            {m.score}% {m.isGap ? '(فجوة تحتاج سدّاً)' : '(مغطاة ومثبتة)'}
                          </span>
                        </div>
                        <div className={styles.coverageRowBar} aria-hidden="true">
                          <div
                            className={`${styles.coverageRowFill} ${m.isGap ? styles.isGap : ''}`}
                            style={{ width: `${m.score}%` }}
                          />
                        </div>
                      </div>
                    }
                  />
                ))}
              </LedgerList>
            </LedgerSection>
          </div>

          {/* خطة سد الفجوات لإكمال المشروع */}
          <section className={styles.needsSection} aria-labelledby="needs-heading">
            <div className={styles.needsHead}>
              <h3 id="needs-heading" className={styles.needsTitle}>
                ما ينقص مشروعك لإكماله بنجاح
              </h3>
              <span className={styles.needsSub}>
                قدرتان تحت عتبة التنفيذ؛ الأولى يسدّها إنسان متخصص، والثانية تسدّها أداة ذكاء اصطناعي.
              </span>
            </div>

            <div className={styles.needsList}>
              {/* الحاجة 1: إنسان */}
              <div className={styles.needItem}>
                <div className={`${styles.needIcon} ${styles.human}`}>
                  <UserCheck size={22} aria-hidden="true" />
                </div>
                <div className={styles.needBody}>
                  <h4 className={styles.needRoleTitle}>مطوّر أنظمة خلفية (Backend Developer)</h4>
                  <p className={styles.needRoleDesc}>
                    تغطيتك الحالية <span className="num">40%</span> وهي أقل من عتبة التنفيذ الآمن. هذه القدرة تتطلب مهندساً يثبتها بأدلة واقعية.
                  </p>
                </div>
                <button
                  type="button"
                  id="toCandidatesBtn"
                  className={`btn ${styles.needActionBtn}`}
                  onClick={() => navigate(ROUTES.CANDIDATES)}
                >
                  تصفح المرشحين المؤهلين ←
                </button>
              </div>

              {/* الحاجة 2: أداة ذكاء اصطناعي */}
              <div className={styles.needItem}>
                <div className={`${styles.needIcon} ${styles.ai}`}>
                  <Bot size={22} aria-hidden="true" />
                </div>
                <div className={styles.needBody}>
                  <h4 className={styles.needRoleTitle}>أداة مساعدة في تصميم قواعد البيانات (AI Tool)</h4>
                  <p className={styles.needRoleDesc}>
                    مهمة معيارية ومحددة النطاق لتوليد المخططات (Schemas) — لا تتطلب توظيفاً كاملاً.
                  </p>
                </div>
                <span className="stamp" data-state="neutral">
                  مقترح تقني
                </span>
              </div>
            </div>
          </section>

          {/* حلقة الأثر (The Value Loop) */}
          <section className={styles.loopCard} aria-labelledby="loop-heading">
            <h3 id="loop-heading" className={styles.loopTitle}>
              حلقة الأثر في منصة قُدرة
            </h3>
            <div className={styles.loopGrid}>
              <div className={styles.loopStep}>
                <span className={`${styles.loopStepNum} num`}>01</span>
                <h4 className={styles.loopStepTitle}>مشكلة</h4>
                <p className={styles.loopStepText}>كتبتها بلغتك الطبيعية، بلا أي مسمى وظيفي نظري.</p>
              </div>
              <div className={styles.loopStep}>
                <span className={`${styles.loopStepNum} num`}>02</span>
                <h4 className={styles.loopStepTitle}>قدرة</h4>
                <p className={styles.loopStepText}>استُخرجت بدقة من نصّك، لا من قوائم جاهزة مسبقاً.</p>
              </div>
              <div className={styles.loopStep}>
                <span className={`${styles.loopStepNum} num`}>03</span>
                <h4 className={styles.loopStepTitle}>دليل</h4>
                <p className={styles.loopStepText}>حللت مهمة محاكاة حقيقية، فصار عندك إثبات موثق.</p>
              </div>
              <div className={styles.loopStep}>
                <span className={`${styles.loopStepNum} num`}>04</span>
                <h4 className={styles.loopStepTitle}>أثر</h4>
                <p className={styles.loopStepText}>نتيجة مشروعك وإطلاقه تعود دليلاً معتمداً في المطابقة القادمة.</p>
              </div>
            </div>
          </section>
        </div>

        {/* السكة الجانبية (Rail) */}
        <aside className={styles.railColumn} aria-label="فريق العمل والإجراءات النهائية">
          <div className={styles.sideBox}>
            <h3 className={styles.sideBoxTitle}>فريقك الحالي</h3>
            <div className={styles.teamMemberRow}>
              <div className={styles.avatarCircle}>
                {user?.avatar || 'أ'}
              </div>
              <div className={styles.teamMemberInfo}>
                <span className={styles.teamMemberName}>{user?.name || 'أحمد السعيد'} (أنت)</span>
                <span className={styles.teamMemberRole}>صاحب المشكلة · يغطي 65% من الاحتياج</span>
              </div>
            </div>
          </div>

          <div className={styles.sideBox}>
            <h3 className={styles.sideBoxTitle}>الخطوات التالية</h3>
            <div className={styles.railActions}>
              <button
                type="button"
                id="buildTeamBtn"
                className={`btn dark ${styles.primaryCtaBtn}`}
                onClick={() => navigate(ROUTES.CANDIDATES)}
              >
                <span>ابنِ فريقك وتصفح المرشحين</span>
                <ArrowLeft size={16} aria-hidden="true" />
              </button>

              <button
                type="button"
                id="newProblemBtn"
                className="btn ghost"
                onClick={handleRestart}
              >
                <RefreshCw size={14} aria-hidden="true" />
                <span>ابدأ من مشكلة جديدة</span>
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default ResultPage
