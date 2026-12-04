import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Scale, BookOpen } from 'lucide-react';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { ExplainDrawer } from '../../../components/patterns/ExplainDrawer';
import styles from './AssistantM24.module.css';

export const AssistantDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const decisionId = id || 'exp-01';
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className={styles.container} data-testid="screen-q-0923" dir="rtl">
      <PageHeader
        back={{
          label: 'الرجوع إلى المساعد الذكي',
          onClick: () => navigate('/assistant'),
        }}
        eyebrow="تفاصيل التفسير والشفافية"
        title="تفسير تقييم الكفاءة الهندسية المتقدمة"
        description="توثيق معايير التقييم: نسبة الثقة واليقين 94%، تصنيف الكيان: كفاءة برمجية معتمدة بالأدلة العملية."
        actions={
          <div style={{ display: 'flex', gap: 'var(--s-2)', alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => setIsDrawerOpen(true)}
              data-testid="open-drawer-btn"
            >
              <BookOpen size={15} aria-hidden="true" />
              عرض درج التفسير الموحد
            </button>
            <Link
              to={`/assistant/dispute?targetId=${decisionId}&type=CAPABILITY`}
              className={styles.primaryBtn}
              data-testid="dispute-link-btn"
            >
              <Scale size={15} aria-hidden="true" />
              تقديم اعتراض على التقييم
            </Link>
          </div>
        }
      />

      <div className={styles.splitLayout}>
        <div style={{ display: 'grid', gap: 'var(--s-5)' }}>
          {/* الاستنتاجات الهندسية والتحليل */}
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>الاستنتاجات الهندسية والتحليل</h2>
            <p className={styles.rowConclusion} style={{ fontSize: 'var(--t-body)' }}>
              بناءً على تحليل الشيفرة المصدرية لمشروع FinStream واجتياز تحدي المسارات غير المتزامنة، خلص نموذج الذكاء الاصطناعي إلى امتلاك المهندس خبرة عملية راسخة في التعامل مع تحديات التزامن والاتساق الموزع.
            </p>
          </section>

          {/* المجاهيل وما لا نعلمه بعد */}
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>ما لا نعلمه بعد (المجاهيل الموثقة)</h2>
            <p style={{ fontSize: 'var(--t-small)', color: 'var(--ink-3)', margin: 0 }}>
              لضمان النزاهة، يوثّق النظام الجوانب التي لم تختبر بعد لتفادي التعميم الزائف:
            </p>
            <ul className={styles.itemList}>
              <li className={styles.itemRow}>
                <span className={styles.itemDot} data-type="unknown" />
                <span>لم يتم اختبار قدرة المرشح على حل مشكلات الانقسام الشبكي الحاد (Split-Brain scenarios).</span>
              </li>
              <li className={styles.itemRow}>
                <span className={styles.itemDot} data-type="unknown" />
                <span>درجة الاعتماد على مكتبات خارجية مقابل الشيفرة المخصصة المكتوبة ذاتياً.</span>
              </li>
            </ul>
          </section>
        </div>

        <aside style={{ display: 'grid', gap: 'var(--s-5)' }}>
          {/* الأدلة المسندة */}
          <section className={styles.card}>
            <h3 className={styles.cardTitle} style={{ fontSize: 'var(--t-body)' }}>
              الأدلة المسندة (2)
            </h3>
            <div style={{ display: 'grid', gap: 'var(--s-3)' }}>
              <div
                style={{
                  padding: 'var(--s-3) var(--s-4)',
                  background: 'var(--surface-2)',
                  borderRadius: 'var(--r-md)',
                  border: '1px solid var(--line-soft)',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: 'var(--t-small)', color: 'var(--ink)' }}>
                  FinStream Financial Core
                </div>
                <div style={{ fontSize: 'var(--t-micro)', color: 'var(--ink-3)', marginTop: 2 }}>
                  مشروع بورتفوليو معتمد • قوة الدليل: 95%
                </div>
              </div>

              <div
                style={{
                  padding: 'var(--s-3) var(--s-4)',
                  background: 'var(--surface-2)',
                  borderRadius: 'var(--r-md)',
                  border: '1px solid var(--line-soft)',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: 'var(--t-small)', color: 'var(--ink)' }}>
                  Practical Async Endpoint Challenge
                </div>
                <div style={{ fontSize: 'var(--t-micro)', color: 'var(--ink-3)', marginTop: 2 }}>
                  تحدٍ برمجي عملي • قوة الدليل: 96%
                </div>
              </div>
            </div>
          </section>

          {/* ضمان حق الاعتراض */}
          <section className={styles.card}>
            <h3 className={styles.cardTitle} style={{ fontSize: 'var(--t-body)' }}>
              ضمان حق الاعتراض البشري
            </h3>
            <p style={{ fontSize: 'var(--t-small)', color: 'var(--ink-2)', lineHeight: 1.7, margin: 0 }}>
              إذا كنت ترى أن هذا التفسير أو التقييم يغفل أدلة أخرى لم تُؤخذ بالحسبان، يمكنك تقديم اعتراض رسمي يخضع للمراجعة البشرية المباشرة من قبل فريق هندسي معتمد.
            </p>
          </section>
        </aside>
      </div>

      <ExplainDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title="تفسير تقييم الكفاءة الهندسية المتقدمة"
        conclusion="تم منح المستوى المتقدم بناءً على 3 أدلة عملية ومشاريع بورتفوليو معتمدة تتضمن معالجة التنافسية وتوزيع البيانات."
        confidence={94}
        inferences={[
          'استخدام آليات قفل متقدمة لحماية الاتساق المالي في مشروع FinStream.',
          'اجتياز اختبار التحديات البرمجية بتقدير ممتاز وزمن استجابة منخفض.',
          'التوثيق المعماري الشامل في مستودعات GitHub المربوطة.',
        ]}
        unknowns={[
          'حجم الفريق البرمجي الفعلي الذي شارك في تطوير الوحدات الطرفية.',
          'أداء النظام تحت ضغط ترافيك يفوق 50,000 استدعاء متزامن في الثانية.',
        ]}
        evidence={[
          { id: 'ev-1', title: 'FinStream Financial Core', type: 'PROJECT', status: 'VERIFIED', strength: 95 },
          { id: 'ev-2', title: 'Practical Async Endpoint Challenge', type: 'CHALLENGE', status: 'CLAIMED', strength: 96 },
        ]}
      />
    </div>
  );
};
