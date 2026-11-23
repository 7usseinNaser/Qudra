import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import { PageHeader } from '../../components/patterns';
import pageKit from '../../components/patterns/PageKit.module.css';
import { Bar } from '../../components/ui/Bar';
import styles from './RequirementAnalysisPage.module.css';

interface ExtractedCapability {
  skill: string;
  requiredLevel: string;
  confidence: number;
}

interface Ambiguity {
  text: string;
  suggestion: string;
}

export function RequirementAnalysisPage() {
  const { id: _id } = useParams<{ id: string }>();
  void _id;
  const navigate = useNavigate();
  const [accepted, setAccepted] = useState(false);

  const extractedCapabilities: ExtractedCapability[] = [
    { skill: 'FastAPI & Microservices', requiredLevel: 'متقدم', confidence: 95 },
    { skill: 'PostgreSQL & Database Design', requiredLevel: 'متقدم', confidence: 92 },
    { skill: 'Docker & Containerization', requiredLevel: 'متوسط', confidence: 88 },
    { skill: 'CI/CD Pipelines', requiredLevel: 'متوسط', confidence: 75 },
    { skill: 'System Design', requiredLevel: 'متقدم', confidence: 82 },
  ];

  const ambiguities: Ambiguity[] = [
    { text: '"خبرة في الأنظمة الموزعة" — غير محدد', suggestion: 'تحديد: خبرة سنتين أو أكثر في الخدمات المصغرة (Microservices)' },
    { text: '"فهم CI/CD" — مستوى غير واضح', suggestion: 'تحديد: متوسط مع أدلة عملية ومشاريع مثبتة' },
  ];

  const normalizations = [
    { from: 'خبير بايثون', to: 'Python — متقدم' },
    { from: 'مهارات قواعد البيانات', to: 'PostgreSQL — متقدم' },
    { from: 'تقنيات سحابية وحاويات', to: 'Docker — متوسط' },
  ];

  return (
    <main id="main" className={pageKit.page} tabIndex={-1} dir="rtl">
      <PageHeader
        back={{ label: 'لوحة الشركة', onClick: () => navigate(ROUTES.COMPANY_HOME) }}
        eyebrow="مطابقة الاحتياج"
        title="تحليل المتطلبات"
        description="استخراج ذكي للقدرات المطلوبة مع مستوياتها المهارية ودرجة الثقة المبنية على الأدلة."
        actions={
          accepted ? (
            <span className={pageKit.stamp} data-state="proven">
              ✓ تم القبول
            </span>
          ) : undefined
        }
      />

      <section className={pageKit.card} aria-labelledby="extracted-caps-title">
        <div className={pageKit.cardHead}>
          <div>
            <h2 id="extracted-caps-title" className={pageKit.h2}>القدرات المستخرجة</h2>
            <p className={pageKit.sub}>المهارات التقنية المستخلصة ودرجة ملاءمتها للدور الوظيفي</p>
          </div>
          <span className={pageKit.muted}>{extractedCapabilities.length} قدرات محددة</span>
        </div>

        <div className={styles.capList}>
          {extractedCapabilities.map((cap) => (
            <div key={cap.skill} className={styles.capItem}>
              <div className={styles.capInfo}>
                <span className={styles.capSkill}>{cap.skill}</span>
                <span
                  className={pageKit.stamp}
                  data-state={cap.confidence >= 85 ? 'proven' : 'neutral'}
                >
                  {cap.requiredLevel}
                </span>
              </div>
              <div className={styles.capConfidence}>
                <span className={styles.confLabel}>درجة الثقة</span>
                <span className={`num ${styles.confVal}`}>{cap.confidence}%</span>
                <Bar
                  value={cap.confidence}
                  max={100}
                  size="sm"
                  variant={cap.confidence >= 85 ? 'proof' : 'gap'}
                  className={styles.confBar}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className={pageKit.cols2}>
        <section className={pageKit.card} aria-labelledby="ambiguities-title">
          <div className={pageKit.cardHead}>
            <div>
              <h2 id="ambiguities-title" className={pageKit.h2}>الغموض المكتشف</h2>
              <p className={pageKit.sub}>نقاط تحتاج إلى مزيد من الدقة والتوضيح</p>
            </div>
          </div>

          {ambiguities.length > 0 ? (
            <div className={styles.ambiguityList}>
              {ambiguities.map((a, i) => (
                <div key={i} className={styles.ambiguityItem}>
                  <div className={styles.ambiguityText}>
                    <span className={styles.warnIcon} aria-hidden="true">⚠</span>
                    <span>{a.text}</span>
                  </div>
                  <div className={styles.ambiguitySuggestion}>
                    <span className={styles.suggLabel}>اقتراح: </span>
                    {a.suggestion}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className={pageKit.empty}>لا يوجد غموض — جميع المتطلبات واضحة ومحددة بدقة.</p>
          )}
        </section>

        <section className={pageKit.card} aria-labelledby="normalization-title">
          <div className={pageKit.cardHead}>
            <div>
              <h2 id="normalization-title" className={pageKit.h2}>التطبيع المقترح</h2>
              <p className={pageKit.sub}>معايرة المصطلحات ومواءمتها مع إطار المهارات</p>
            </div>
          </div>

          <div className={styles.normList}>
            {normalizations.map((n) => (
              <div key={n.from} className={styles.normItem}>
                <span className={styles.normFrom}>{n.from}</span>
                <span className={styles.normArrow} aria-hidden="true">←</span>
                <span className={styles.normTo}>{n.to}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className={pageKit.formFoot}>
        <button type="button" className="btn ghost" onClick={() => navigate(ROUTES.JOB_DEFINITION)}>
          تعديل الوظيفة
        </button>
        {!accepted ? (
          <button type="button" className="btn" onClick={() => setAccepted(true)}>
            قبول اقتراح الذكاء الاصطناعي
          </button>
        ) : (
          <button type="button" className="btn" onClick={() => navigate(ROUTES.COMPANY_CANDIDATES)}>
            متابعة ← النتائج
          </button>
        )}
      </div>
    </main>
  );
}

export default RequirementAnalysisPage;
