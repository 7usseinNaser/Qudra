import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Scale, Sparkles } from 'lucide-react';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { ExplainDrawer } from '../../../components/patterns/ExplainDrawer';
import styles from './AssistantM24.module.css';

interface ExplanationRecord {
  id: string;
  topic: string;
  targetType: 'CAPABILITY' | 'MATCH' | 'EVIDENCE';
  confidence: number;
  conclusion: string;
  inferences: string[];
  unknowns: string[];
  evidence: Array<{ id: string; title: string; type: string; status: string; strength: number }>;
}

const SAMPLE_EXPLANATIONS: ExplanationRecord[] = [
  {
    id: 'exp-01',
    topic: 'تفسير تصنيف مستوى الكفاءة: معمارية الأنظمة الموزعة',
    targetType: 'CAPABILITY',
    confidence: 94,
    conclusion: 'تم منح المستوى المتقدم بناءً على 3 أدلة عملية ومشاريع بورتفوليو معتمدة تتضمن معالجة التنافسية وتوزيع البيانات.',
    inferences: [
      'استخدام آليات قفل متقدمة لحماية الاتساق المالي في مشروع FinStream.',
      'اجتياز اختبار التحديات البرمجية بتقدير ممتاز وزمن استجابة منخفض.',
      'التوثيق المعماري الشامل في مستودعات GitHub المربوطة.',
    ],
    unknowns: [
      'حجم الفريق البرمجي الفعلي الذي شارك في تطوير الوحدات الطرفية.',
      'أداء النظام تحت ضغط ترافيك يفوق 50,000 استدعاء متزامن في الثانية.',
    ],
    evidence: [
      { id: 'ev-1', title: 'FinStream Financial Core', type: 'PROJECT', status: 'VERIFIED', strength: 95 },
      { id: 'ev-2', title: 'Practical Async Endpoint Challenge', type: 'CHALLENGE', status: 'CLAIMED', strength: 96 },
    ],
  },
  {
    id: 'exp-02',
    topic: 'تفسير درجة المطابقة (92%) مع فرصة: كبير مهندسي الحلول السحابية',
    targetType: 'MATCH',
    confidence: 88,
    conclusion: 'تطابق عالي في معايير الباك إند والبنى الموزعة، مع وجود فجوة تدريبية طفيفة في تقنيات Kubernetes Service Mesh.',
    inferences: [
      'المهارات الأساسية المطلوبة مطابقة بنسبة 100% (FastAPI, Python, Databases).',
      'المشاريع البرمجية تثبت جاهزية هندسية عالية لإدارة الأنظمة الكبيرة.',
    ],
    unknowns: [
      'مدى توفر المرشح للعمل بنظام الورديات الطارئة (On-call rotation).',
    ],
    evidence: [
      { id: 'ev-3', title: 'Cloud Monitor Dashboard', type: 'PROJECT', status: 'VERIFIED', strength: 90 },
    ],
  },
];

const TARGET_TYPE_LABELS: Record<ExplanationRecord['targetType'], string> = {
  CAPABILITY: 'كفاءة برمجية',
  MATCH: 'درجة مطابقة',
  EVIDENCE: 'قوة الدليل',
};

export const AssistantOverviewPage: React.FC = () => {
  const [selectedExp, setSelectedExp] = useState<ExplanationRecord | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleOpenExplain = (item: ExplanationRecord) => {
    setSelectedExp(item);
    setIsDrawerOpen(true);
  };

  const heroItem = SAMPLE_EXPLANATIONS[0];

  return (
    <div className={styles.container} data-testid="screen-q-0921" dir="rtl">
      <PageHeader
        eyebrow="المساعد الذكي للأدلة والقرارات"
        title="مساعد يراجع أدلتك ويقترح الخطوة التالية"
        description="مركز التفسير والشفافية: كل قرار وتصنيف واقتراح يولده الذكاء الاصطناعي موثق بنسبة الثقة، الأدلة المسندة، والمجاهيل مع كفالة حق الاعتراض البشري."
        actions={
          <div style={{ display: 'flex', gap: 'var(--s-2)', alignItems: 'center', flexWrap: 'wrap' }}>
            <Link to="/assistant/empty" className={styles.ghostBtn} title="معاينة حالة الفراغ">
              حالة الفراغ
            </Link>
            <Link to="/assistant/error" className={styles.ghostBtn} title="معاينة حالة الخطأ">
              حالة الخطأ
            </Link>
            <Link to="/assistant/dispute" className={styles.ghostBtn} data-testid="new-dispute-btn">
              <Scale size={14} aria-hidden="true" />
              تقديم اعتراض على قرار
            </Link>
            <Link to="/assistant/new" className={styles.primaryBtn}>
              + طرح استفسار أو مراجعة دليل
            </Link>
          </div>
        }
      />

      {/* ═══ بطاقة البطل القوية الوحيدة (The Hero Strong Surface) ═══ */}
      <section className={styles.heroStrong} aria-label="التوصية النشطة والخطوة التالية">
        <div className={styles.heroHead}>
          <span className={styles.heroKicker}>
            <Sparkles size={16} aria-hidden="true" />
            آخر مراجعة لأدلتك • توصية نشطة
          </span>
          <span className={styles.heroConfidence}>
            يقين: {heroItem.confidence}%
          </span>
        </div>

        <h2 className={styles.heroTitle}>{heroItem.topic}</h2>

        <p className={styles.heroBody}>{heroItem.conclusion}</p>

        <div className={styles.heroNextStep}>
          <div className={styles.heroNextContent}>
            <span className={styles.heroNextLabel}>الخطوة التالية المقترحة</span>
            <span className={styles.heroNextText}>
              حل تحدي شبكة الخدمات (Kubernetes Service Mesh) لسد الفجوة الهندسية وتأكيد مطابقة فرصة كبير مهندسي الحلول السحابية (بنسبة مطابقة 92%).
            </span>
          </div>
          <div className={styles.heroActions}>
            <button
              type="button"
              className={styles.ghostBtn}
              onClick={() => handleOpenExplain(heroItem)}
              style={{ background: 'rgba(255, 255, 255, 0.1)', color: 'var(--ink)', borderColor: 'var(--line)' }}
            >
              عرض درج التفسير والشفافية
              <ArrowLeft size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* ═══ شريط الإحصائيات الهادئ للسجل ═══ */}
      <section className={styles.statsStrip} aria-label="إحصائيات الشفافية والتفسير">
        <div className={styles.statItem}>
          <span className={styles.statLabel}>متوسط نسبة الثقة واليقين</span>
          <span className={styles.statVal} data-tone="proof">91%</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>قرارات قابلة للتفسير الكامل</span>
          <span className={styles.statVal}>100%</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>اعتراضات قيد المراجعة البشرية</span>
          <span className={styles.statVal}>1</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>محرك التفسير والشفافية</span>
          <span className={styles.statVal} data-tone="proof">نشط ومستقل</span>
        </div>
      </section>

      {/* ═══ قائمة السجل (Ledger Section / Rows) ═══ */}
      <section className={styles.ledgerSection}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>
            سجل القرارات والتفسيرات
            <span className={styles.badgeCount}>{SAMPLE_EXPLANATIONS.length}</span>
          </h2>
          <span style={{ fontSize: 'var(--t-small)', color: 'var(--ink-3)' }}>
            موثقة بالأدلة واليقين وحق المراجعة
          </span>
        </div>

        <ul className={styles.ledgerList}>
          {SAMPLE_EXPLANATIONS.map((item) => (
            <li key={item.id} className={styles.ledgerRow}>
              <div className={styles.rowMain}>
                <div className={styles.rowTitleGroup}>
                  <h3 className={styles.rowTitle}>{item.topic}</h3>
                  <span className={styles.confidenceBadge}>
                    يقين: {item.confidence}%
                  </span>
                  <span className={styles.typeBadge}>
                    {TARGET_TYPE_LABELS[item.targetType]}
                  </span>
                </div>

                <p className={styles.rowConclusion}>{item.conclusion}</p>

                <div className={styles.rowMeta}>
                  <span style={{ fontSize: 'var(--t-micro)', color: 'var(--ink-3)', fontWeight: 600 }}>
                    الأدلة المسندة: {item.evidence.length} أدلة عملية
                  </span>
                  <span style={{ fontSize: 'var(--t-micro)', color: 'var(--ink-3)' }}>•</span>
                  <span style={{ fontSize: 'var(--t-micro)', color: 'var(--ink-3)', fontWeight: 600 }}>
                    المجاهيل الموثقة: {item.unknowns.length} عناصر
                  </span>
                </div>
              </div>

              <div className={styles.rowActions}>
                <button
                  type="button"
                  className={styles.ghostBtn}
                  onClick={() => handleOpenExplain(item)}
                  style={{ fontWeight: 700, color: 'var(--ink)' }}
                >
                  فتح درج التفسير
                  <ArrowLeft size={14} aria-hidden="true" />
                </button>
                <Link
                  to={`/assistant/${item.id}`}
                  className={styles.ghostBtn}
                  title="عرض الصفحة التفصيلية للتفسير"
                >
                  التفاصيل الكاملة
                </Link>
                <Link
                  to={`/assistant/dispute?targetId=${item.id}&type=${item.targetType}`}
                  className={styles.ghostBtn}
                  title="الاعتراض على هذا التقييم"
                >
                  <Scale size={13} aria-hidden="true" />
                  اعتراض
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ═══ درج التفسير والشفافية الموحد ═══ */}
      {selectedExp && (
        <ExplainDrawer
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          title={selectedExp.topic}
          conclusion={selectedExp.conclusion}
          confidence={selectedExp.confidence}
          inferences={selectedExp.inferences}
          unknowns={selectedExp.unknowns}
          evidence={selectedExp.evidence}
        />
      )}
    </div>
  );
};
