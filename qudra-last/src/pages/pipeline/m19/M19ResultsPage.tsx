import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { StatStrip } from '../../../components/patterns/Ledger';
import styles from './M19ResultsPage.module.css';

interface PipelineResult {
  stage: string;
  stageLabel: string;
  count: number;
  conversionRate: number;
  avgDays: number;
  candidates: { id: string; name: string; matchScore: number }[];
}

const results: PipelineResult[] = [
  {
    stage: 'sourced',
    stageLabel: 'استقطاب',
    count: 24,
    conversionRate: 75,
    avgDays: 2,
    candidates: [
      { id: 'c1', name: 'سارة المطيري', matchScore: 94 },
      { id: 'c2', name: 'خالد العتيبي', matchScore: 87 },
      { id: 'c3', name: 'نورة القحطاني', matchScore: 82 },
    ],
  },
  {
    stage: 'screening',
    stageLabel: 'فرز أولي',
    count: 18,
    conversionRate: 67,
    avgDays: 3,
    candidates: [
      { id: 'c4', name: 'فهد الدوسري', matchScore: 76 },
      { id: 'c5', name: 'ريم الشمري', matchScore: 71 },
    ],
  },
  {
    stage: 'technical',
    stageLabel: 'تقييم تقني',
    count: 12,
    conversionRate: 50,
    avgDays: 5,
    candidates: [
      { id: 'c6', name: 'أحمد الزهراني', matchScore: 89 },
      { id: 'c7', name: 'مها الحربي', matchScore: 84 },
    ],
  },
  {
    stage: 'interview',
    stageLabel: 'مقابلة فنية',
    count: 6,
    conversionRate: 50,
    avgDays: 7,
    candidates: [
      { id: 'c8', name: 'عبدالله القحطاني', matchScore: 79 },
    ],
  },
  {
    stage: 'offer',
    stageLabel: 'تقديم عرض',
    count: 3,
    conversionRate: 33,
    avgDays: 2,
    candidates: [
      { id: 'c1', name: 'سارة المطيري', matchScore: 94 },
    ],
  },
  {
    stage: 'hired',
    stageLabel: 'تم التعيين',
    count: 1,
    conversionRate: 100,
    avgDays: 1,
    candidates: [
      { id: 'c1', name: 'سارة المطيري', matchScore: 94 },
    ],
  },
];

export function M19ResultsPage() {
  const navigate = useNavigate();

  const totalSourced = results[0].count;
  const totalHired = results[results.length - 1].count;
  const overallConversion = Math.round((totalHired / totalSourced) * 100);

  // 3 إحصائيات مدمجة بحد أقصى وفق قواعد PageKit
  const compactStats = [
    {
      label: 'إجمالي المستقطبين',
      value: totalSourced,
      hint: 'كفاءات دخلت المسار',
      emphasis: true,
    },
    {
      label: 'المعينون بنجاح',
      value: totalHired,
      hint: 'استكملوا شروط الأدلة والعرض',
    },
    {
      label: 'معدل التحويل الكلي',
      value: `${overallConversion}%`,
      hint: 'من الاستقطاب حتى التعاقد النهائي',
    },
  ];

  return (
    <main id="main" className={styles.page} tabIndex={-1} dir="rtl">
      {/* ═══ الرأس القياسي مع زر الرجوع ═══ */}
      <PageHeader
        title="تحليلات قمع التوظيف"
        eyebrow="معدلات التحويل وحركة المراحل"
        description="قياس كفاءة انتقال المرشحين بين مراحل المسار ومتوسط الزمن المستغرق في كل مرحلة."
        back={{
          label: 'العودة لمسار التوظيف',
          onClick: () => navigate(ROUTES.M19_OVERVIEW),
        }}
        actions={
          <button
            type="button"
            className="btn dark"
            onClick={() => navigate(ROUTES.M19_CREATE)}
          >
            + إضافة مرشح للمسار
          </button>
        }
      />

      {/* ═══ شريط الإحصائيات المختصر ═══ */}
      <StatStrip stats={compactStats} label="ملخص مؤشرات القمع" />

      {/* ═══ قمع التحويل عبر المراحل ═══ */}
      <section className={styles.funnelContainer} aria-label="تحليل مراحل قمع التوظيف">
        {results.map((stg) => (
          <div key={stg.stage} className={styles.funnelStage}>
            <div className={styles.funnelHeader}>
              <span className={styles.funnelStageName}>
                <span>{stg.stageLabel}</span>
              </span>
              <span className={styles.funnelCount}>{stg.count} مرشحاً</span>
            </div>

            <div className={styles.funnelBarTrack}>
              <div
                className={styles.funnelBarFill}
                style={{ width: `${(stg.count / totalSourced) * 100}%` }}
              />
            </div>

            <div className={styles.funnelMetrics}>
              <span className={styles.metricItem}>
                معدل الانتقال للمرحلة التالية:
                <strong className={styles.metricValue}>{stg.conversionRate}%</strong>
              </span>
              <span className={styles.metricItem}>
                متوسط البقاء بالمرحلة:
                <strong className={styles.metricValue}>{stg.avgDays} أيام</strong>
              </span>
            </div>

            {stg.candidates.length > 0 && (
              <div className={styles.candidatesList}>
                {stg.candidates.map((c) => (
                  <span key={c.id} className={styles.candidateChip}>
                    <span>{c.name}</span>
                    <span className={styles.candidateScore}>{c.matchScore}%</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </section>

      {/* ═══ الرؤى والتوصيات ═══ */}
      <section className={styles.insightsCard} aria-labelledby="insights-title">
        <h2 id="insights-title" className={styles.insightsTitle}>أبرز الرؤى لتحسين كفاءة المسار</h2>
        <div className={styles.insightsGrid}>
          <div className={styles.insightBox}>
            <h3 className={styles.insightBoxTitle}>تسريع مرحلة التقييم الفني</h3>
            <p className={styles.insightBoxDesc}>
              يستغرق المرشحون متوسط 5 أيام في التقييم البرمجي. اعتماد التحديات التلقائية يسهم في تقليص الزمن إلى يومين.
            </p>
          </div>
          <div className={styles.insightBox}>
            <h3 className={styles.insightBoxTitle}>جودة مطابقة عالية عند الاستقطاب</h3>
            <p className={styles.insightBoxDesc}>
              75% من الكفاءات المستقطبة تجتاز الفرز الأولي نظراً لاعتماد منصة قُدرة على الأدلة المُثبتة مسبقاً.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default M19ResultsPage;
