import React, { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { BookOpen, Scale } from 'lucide-react';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { ExplainDrawer } from '../../../components/patterns/ExplainDrawer';
import styles from './AssistantM24.module.css';

interface ResultData {
  topic: string;
  targetType: string;
  confidence: number;
  conclusion: string;
  inferences: string[];
  unknowns: string[];
  evidence: Array<{ id: string; title: string; type: string; status: string; strength: number }>;
}

export const AssistantResultPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const topic = searchParams.get('topic') || 'تفسير درجة المطابقة مع فرصة هندسية';
  const targetType = searchParams.get('type') || 'MATCH';
  const confidence = parseInt(searchParams.get('confidence') || '88', 10);

  const mockData: ResultData = {
    topic,
    targetType,
    confidence,
    conclusion: 'تطابق عالي في معايير الباك إند والبنى الموزعة، مع وجود فجوة تدريبية طفيفة في تقنيات شبكة الخدمات (Kubernetes Service Mesh).',
    inferences: [
      'المهارات الأساسية المطلوبة مطابقة بنسبة 100% (FastAPI, Python, Databases).',
      'المشاريع البرمجية تثبت جاهزية هندسية عالية لإدارة الأنظمة الكبيرة.',
      'الأدلة العملية تظهر قدرة على التعامل مع التنافسية العالية واتساق البيانات.',
    ],
    unknowns: [
      'مدى توفر المرشح للعمل بنظام الورديات الطارئة (On-call rotation).',
      'خبرة المرشح في بيئات Kubernetes الإنتاجية متعددة المناطق.',
    ],
    evidence: [
      { id: 'ev-1', title: 'FinStream Financial Core', type: 'PROJECT', status: 'VERIFIED', strength: 95 },
      { id: 'ev-2', title: 'Async Endpoint Challenge', type: 'CHALLENGE', status: 'CLAIMED', strength: 96 },
      { id: 'ev-3', title: 'Cloud Monitor Dashboard', type: 'PROJECT', status: 'VERIFIED', strength: 90 },
    ],
  };

  return (
    <div className={styles.container} data-testid="screen-q-0927" dir="rtl">
      <PageHeader
        back={{
          label: 'الرجوع إلى المساعد الذكي',
          onClick: () => navigate('/assistant'),
        }}
        eyebrow="نتيجة التفسير والتحليل"
        title={topic}
        description="تم توليد التفسير الكامل مع استخلاص الأدلة، الاستنتاجات، والمجاهيل الموثقة لضمان الشفافية الكاملة."
        actions={
          <div style={{ display: 'flex', gap: 'var(--s-2)', alignItems: 'center', flexWrap: 'wrap' }}>
            <Link
              to={`/assistant/dispute?targetId=exp-result&type=${targetType}`}
              className={styles.secondaryBtn}
              data-testid="dispute-link-btn"
            >
              <Scale size={15} aria-hidden="true" />
              تقديم اعتراض رسمي
            </Link>
            <Link to="/assistant" className={styles.primaryBtn}>
              العودة إلى المساعد الذكي
            </Link>
          </div>
        }
      />

      {/* ═══ شريط الإحصائيات الهادئ ═══ */}
      <section className={styles.statsStrip} aria-label="ملخص مؤشرات التفسير">
        <div className={styles.statItem}>
          <span className={styles.statLabel}>درجة اليقين واليقين</span>
          <span className={styles.statVal} data-tone="proof">{confidence}%</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>أدلة عملية مسندة</span>
          <span className={styles.statVal}>{mockData.evidence.length}</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>استنتاجات هندسية موثقة</span>
          <span className={styles.statVal}>{mockData.inferences.length}</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>مجاهيل وفجوات محددة</span>
          <span className={styles.statVal}>{mockData.unknowns.length}</span>
        </div>
      </section>

      {/* ═══ التخطيط المشطور للنتيجة ═══ */}
      <div className={styles.splitLayout}>
        <div style={{ display: 'grid', gap: 'var(--s-5)' }}>
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>الاستنتاج العام</h2>
            <p className={styles.rowConclusion} style={{ fontSize: 'var(--t-body)' }}>
              {mockData.conclusion}
            </p>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>الاستنتاجات الهندسية التفصيلية</h2>
            <ul className={styles.itemList}>
              {mockData.inferences.map((inf, i) => (
                <li key={i} className={styles.itemRow}>
                  <span className={styles.itemDot} />
                  <span>{inf}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>ما لا نعلمه بعد (المجاهيل الموثقة)</h2>
            <ul className={styles.itemList}>
              {mockData.unknowns.map((unk, i) => (
                <li key={i} className={styles.itemRow}>
                  <span className={styles.itemDot} data-type="unknown" />
                  <span>{unk}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside style={{ display: 'grid', gap: 'var(--s-5)' }}>
          <section className={styles.card}>
            <h3 className={styles.cardTitle} style={{ fontSize: 'var(--t-body)' }}>
              الأدلة المسندة ({mockData.evidence.length})
            </h3>
            <div style={{ display: 'grid', gap: 'var(--s-3)' }}>
              {mockData.evidence.map((ev) => (
                <div
                  key={ev.id}
                  style={{
                    padding: 'var(--s-3) var(--s-4)',
                    background: 'var(--surface-2)',
                    borderRadius: 'var(--r-md)',
                    border: '1px solid var(--line-soft)',
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: 'var(--t-small)', color: 'var(--ink)' }}>
                    {ev.title}
                  </div>
                  <div style={{ fontSize: 'var(--t-micro)', color: 'var(--ink-3)', marginTop: 2 }}>
                    قوة الدليل: {ev.strength}% • الحالة: موثّق
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => setIsDrawerOpen(true)}
              style={{ width: '100%', justifyContent: 'center', marginTop: 'var(--s-2)' }}
            >
              <BookOpen size={14} aria-hidden="true" />
              عرض درج التفسير الموحد
            </button>
          </section>

          <section className={styles.card}>
            <h3 className={styles.cardTitle} style={{ fontSize: 'var(--t-body)' }}>
              الخطوة التالية
            </h3>
            <p style={{ fontSize: 'var(--t-small)', color: 'var(--ink-2)', lineHeight: 1.7, margin: 0 }}>
              يوصي المساعد بسد الفجوة في تقنيات Kubernetes عبر حل تحدٍ عملي لرفع نسبة المطابقة إلى 98%.
            </p>
          </section>
        </aside>
      </div>

      <ExplainDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title={mockData.topic}
        conclusion={mockData.conclusion}
        confidence={mockData.confidence}
        inferences={mockData.inferences}
        unknowns={mockData.unknowns}
        evidence={mockData.evidence}
      />
    </div>
  );
};
