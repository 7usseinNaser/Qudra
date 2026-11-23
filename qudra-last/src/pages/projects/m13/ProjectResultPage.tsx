import React from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { CheckCircle2, Clock, ArrowLeft } from 'lucide-react';
import { PageHeader } from '../../../components/patterns/PageHeader';
import styles from './ProjectsPortfolio.module.css';

export const ProjectResultPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const tier = searchParams.get('tier') || 'tier2';

  return (
    <div className={styles.container} data-testid="screen-q-0487" dir="rtl">
      <PageHeader
        back={{
          label: 'الرجوع إلى سجل المشاريع',
          onClick: () => navigate('/projects/portfolio'),
        }}
        eyebrow="نتيجة التوثيق"
        title="تم تسجيل المشروع وإسناده كدليل كفاءة بنجاح"
        description="دخل المشروع في آلة حالات التحقق المستقلة لمنصة قُدرة، وبدأ فحص الشيفرة المصدرية ومطابقة الكفاءات."
        actions={
          <div style={{ display: 'flex', gap: 'var(--s-2)', alignItems: 'center' }}>
            <Link to="/profile/master" className={styles.secondaryBtn}>
              ملف الكفاءة الشامل
            </Link>
            <Link to="/projects/portfolio" className={styles.primaryBtn}>
              العودة إلى سجل المشاريع
            </Link>
          </div>
        }
      />

      {/* ═══ شريط ملخص النتيجة ═══ */}
      <section className={styles.statsStrip} aria-label="ملخص نتيجة التسجيل">
        <div className={styles.statItem}>
          <span className={styles.statLabel}>حالة آلة التحقق</span>
          <span className={styles.statVal} data-tone="proof">قيد التدقيق</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>المستوى الأولي المستحق</span>
          <span className={styles.statVal}>
            {tier === 'tier2' ? 'المستوى الثاني (تدقيق آلي)' : 'المستوى الأول (فحص البيانات)'}
          </span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>كفاءات مستخلصة أولياً</span>
          <span className={styles.statVal}>4</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>صحة المستودع والملكية</span>
          <span className={styles.statVal} data-tone="proof">مكتمل وموثّق</span>
        </div>
      </section>

      {/* ═══ مسار التحقق الآلي المستقل ═══ */}
      <div className={styles.splitLayout}>
        <section className={styles.card}>
          <h2 className={styles.cardTitle}>مسار التحقق الآلي المستقل</h2>
          <div style={{ display: 'grid', gap: 'var(--s-3)' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: 'var(--s-3) var(--s-4)',
                background: 'var(--surface-2)',
                borderRadius: 'var(--r-md)',
                border: '1px solid var(--line-soft)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)' }}>
                <CheckCircle2 size={16} style={{ color: 'var(--proof-text)' }} aria-hidden="true" />
                <span style={{ fontSize: 'var(--t-small)', fontWeight: 600 }}>
                  1. فحص سلامة الرابط والوصول للبيانات
                </span>
              </div>
              <span className={styles.statusStamp} data-status="verified">
                مكتمل (المستوى الأول)
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: 'var(--s-3) var(--s-4)',
                background: 'var(--surface-2)',
                borderRadius: 'var(--r-md)',
                border: '1px solid var(--line-soft)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)' }}>
                <Clock size={16} style={{ color: 'var(--gap-text)' }} aria-hidden="true" />
                <span style={{ fontSize: 'var(--t-small)', fontWeight: 600 }}>
                  2. التدقيق الشجري للشيفرة المصدرية
                </span>
              </div>
              <span className={styles.statusStamp} data-status="review">
                جاري التحليل (المستوى الثاني)
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: 'var(--s-3) var(--s-4)',
                background: 'var(--surface-2)',
                borderRadius: 'var(--r-md)',
                border: '1px solid var(--line-soft)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)' }}>
                <span
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: '50%',
                    border: '2px solid var(--ink-3)',
                    display: 'inline-block',
                  }}
                  aria-hidden="true"
                />
                <span style={{ fontSize: 'var(--t-small)', fontWeight: 600, color: 'var(--ink-2)' }}>
                  3. مراجعة النظراء والتدقيق المعماري المعتمد
                </span>
              </div>
              <span className={styles.tierBadge}>
                في قائمة الانتظار (المستوى الثالث)
              </span>
            </div>
          </div>
        </section>

        <aside className={styles.card}>
          <h3 className={styles.cardTitle} style={{ fontSize: 'var(--t-body)' }}>
            الخطوة التالية
          </h3>
          <p style={{ fontSize: 'var(--t-small)', color: 'var(--ink-2)', lineHeight: 1.8, margin: 0 }}>
            تم إدراج هذا المشروع كدليل كفاءة في ملفك المهني. ستتلقى إشعاراً فور انتهاء الفحص الآلي للارتقاء إلى المستوى الهندسي الأعلى.
          </p>
          <div style={{ marginTop: 'var(--s-2)' }}>
            <Link
              to="/projects/portfolio"
              className={styles.secondaryBtn}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              عرض سجل المشاريع بالكامل
              <ArrowLeft size={14} aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
};
