import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { StatStrip } from '../../../components/patterns/Ledger';
import styles from './M19OverviewPage.module.css';

interface PipelineStage {
  id: string;
  name: string;
  stepNum: number;
  count: number;
}

interface PipelineCandidate {
  id: string;
  name: string;
  title: string;
  stage: string;
  matchScore: number;
  daysInStage: number;
  avatar: string;
}

const stages: PipelineStage[] = [
  { id: 'sourced', name: 'استقطاب', stepNum: 1, count: 24 },
  { id: 'screening', name: 'فرز أولي', stepNum: 2, count: 18 },
  { id: 'technical', name: 'تقييم تقني', stepNum: 3, count: 12 },
  { id: 'interview', name: 'مقابلة', stepNum: 4, count: 6 },
  { id: 'offer', name: 'تقديم عرض', stepNum: 5, count: 3 },
  { id: 'hired', name: 'تم التعيين', stepNum: 6, count: 1 },
];

const candidates: PipelineCandidate[] = [
  { id: 'c1', name: 'سارة المطيري', title: 'مهندسة Backend', stage: 'offer', matchScore: 94, daysInStage: 2, avatar: 'س' },
  { id: 'c2', name: 'خالد العتيبي', title: 'مطور Full-Stack', stage: 'interview', matchScore: 87, daysInStage: 5, avatar: 'خ' },
  { id: 'c3', name: 'نورة القحطاني', title: 'مهندسة DevOps', stage: 'technical', matchScore: 82, daysInStage: 3, avatar: 'ن' },
  { id: 'c4', name: 'فهد الدوسري', title: 'مهندس أمن سيبراني', stage: 'screening', matchScore: 76, daysInStage: 7, avatar: 'ف' },
  { id: 'c5', name: 'ريم الشمري', title: 'مصممة UX', stage: 'sourced', matchScore: 71, daysInStage: 1, avatar: 'ر' },
  { id: 'c6', name: 'أحمد الزهراني', title: 'مهندس بيانات', stage: 'technical', matchScore: 89, daysInStage: 4, avatar: 'أ' },
  { id: 'c7', name: 'مها الحربي', title: 'مطورة Mobile', stage: 'interview', matchScore: 84, daysInStage: 6, avatar: 'م' },
  { id: 'c8', name: 'عبدالله القحطاني', title: 'مهندس AI', stage: 'screening', matchScore: 79, daysInStage: 2, avatar: 'ع' },
];

export function M19OverviewPage() {
  const navigate = useNavigate();
  const [activeStage, setActiveStage] = useState<string | null>(null);

  const displayedStages = activeStage
    ? stages.filter((s) => s.id === activeStage)
    : stages;

  const totalCandidates = candidates.length;
  const advancedCount = candidates.filter((c) => c.stage === 'offer' || c.stage === 'hired').length;
  const hiredCount = candidates.filter((c) => c.stage === 'hired').length;

  // 3 إحصائيات مدمجة بحد أقصى مع سياق مفهوم (تجنب أرقام 0% المجردة)
  const compactStats = [
    {
      label: 'إجمالي المرشحين بالمسار',
      value: totalCandidates,
      hint: 'موزعون عبر 6 مراحل تدقيق',
      emphasis: true,
    },
    {
      label: 'في مراحل العروض والتعيين',
      value: advancedCount,
      hint: 'جاهزون للمرحلة النهائية',
    },
    {
      label: 'معدل التعيين المكتمل',
      value: `${hiredCount} من ${totalCandidates}`,
      hint: hiredCount > 0 ? 'مرشح استكمل كافة مراحل التحقق' : 'بانتظار قبول أول عرض',
    },
  ];

  return (
    <main id="main" className={styles.page} tabIndex={-1} dir="rtl">
      {/* ═══ الرأس القياسي مع زر الرجوع وإجراء رئيسي واحد ═══ */}
      <PageHeader
        title="مسار التوظيف والتقييم"
        eyebrow="خط تدفق المرشحين بالأدلة"
        description="تتبع تقدم الكفاءات عبر مراحل الاستقطاب والتقييم العملي حتى تقديم العرض والتعيين."
        actions={
          <>
            <button
              type="button"
              className="btn dark"
              onClick={() => navigate(ROUTES.M19_CREATE)}
            >
              + إضافة مرشح للمسار
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => navigate(ROUTES.M18_OVERVIEW)}
            >
              مساحة عمل المنشأة
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => navigate(ROUTES.M19_RESULTS)}
            >
              تحليلات القمع
            </button>
          </>
        }
      />

      {/* ═══ شريط الإحصائيات المختصر (بحد أقصى 3 قيم) ═══ */}
      <StatStrip stats={compactStats} label="مؤشرات مسار التوظيف" />

      {/* ═══ بطاقة الإجراء التالي الموصى به (السطح القوي الوحيد) ═══ */}
      <section className={styles.nextAction} aria-label="الإجراء التالي المطلوب بالمسار">
        <div className={styles.nextActionText}>
          <span className={styles.nextActionLabel}>الإجراء التالي المطلوب</span>
          <h2 className={styles.nextActionTitle}>اعتماد وإرسال العرض الوظيفي للمرشحة سارة المطيري</h2>
          <p className={styles.nextActionDesc}>
            أتمت سارة كافة اختبارات FastAPI والمقابلة التقنية بنسبة تطابق 94%، وهي في مرحلة العرض منذ يومين.
          </p>
        </div>
        <button
          type="button"
          className="btn"
          onClick={() => navigate(ROUTES.M19_DETAILS)}
        >
          مراجعة العرض والملف
        </button>
      </section>

      {/* ═══ شريط التصفية السريعة للمراحل ═══ */}
      <div className={styles.controlsBar}>
        <div className={styles.chips} role="group" aria-label="تصفية المراحل">
          <button
            type="button"
            className={`${styles.chip} ${activeStage === null ? styles.chipActive : ''}`}
            onClick={() => setActiveStage(null)}
          >
            جميع المراحل
            <span className={styles.chipCount}>{totalCandidates}</span>
          </button>
          {stages.map((stg) => {
            const countInStage = candidates.filter((c) => c.stage === stg.id).length;
            return (
              <button
                key={stg.id}
                type="button"
                className={`${styles.chip} ${activeStage === stg.id ? styles.chipActive : ''}`}
                onClick={() => setActiveStage(activeStage === stg.id ? null : stg.id)}
              >
                {stg.name}
                <span className={styles.chipCount}>{countInStage}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ═══ مسار التدفق الأفقي / كانبان المراحل (Horizontal Stage Flow) ═══ */}
      <div className={styles.boardContainer}>
        <div className={styles.boardTrack} role="region" aria-label="لوحة مسار التوظيف">
          {displayedStages.map((stg) => {
            const stageCandidates = candidates.filter((c) => c.stage === stg.id);
            return (
              <section key={stg.id} className={styles.stageColumn} aria-label={`مرحلة ${stg.name}`}>
                <header className={styles.stageHeader}>
                  <div className={styles.stageTitleRow}>
                    <span className={styles.stageName}>
                      <span className={styles.stageStepNum}>{stg.stepNum}</span>
                      {stg.name}
                    </span>
                    <span className={styles.stageCountBadge}>{stageCandidates.length}</span>
                  </div>
                  <div className={styles.stageBarTrack}>
                    <div
                      className={styles.stageBarFill}
                      style={{
                        width: `${Math.min(100, (stageCandidates.length / Math.max(1, totalCandidates)) * 100 * 2.5)}%`,
                      }}
                    />
                  </div>
                </header>

                <div className={styles.cardsList}>
                  {stageCandidates.length > 0 ? (
                    stageCandidates.map((c) => (
                      <article
                        key={c.id}
                        className={styles.candidateCard}
                        onClick={() => navigate(ROUTES.M19_DETAILS)}
                        tabIndex={0}
                        role="button"
                        aria-label={`عرض ملف ${c.name}`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            navigate(ROUTES.M19_DETAILS);
                          }
                        }}
                      >
                        <div className={styles.cardTop}>
                          <div className={styles.avatar} aria-hidden="true">{c.avatar}</div>
                          <div className={styles.candidateMeta}>
                            <h3 className={styles.candidateName}>{c.name}</h3>
                            <p className={styles.candidateTitle}>{c.title}</p>
                          </div>
                        </div>
                        <div className={styles.cardFooter}>
                          <span className={styles.matchScore}>{c.matchScore}% تطابق</span>
                          <span className={styles.daysInStage}>منذ {c.daysInStage} أيام</span>
                        </div>
                      </article>
                    ))
                  ) : (
                    <div className={styles.emptyStage}>
                      <span>لا يوجد مرشحون حالياً</span>
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}

export default M19OverviewPage;
