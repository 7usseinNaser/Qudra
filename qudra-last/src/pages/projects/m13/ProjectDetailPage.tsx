import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ExternalLink, GitBranch, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../../../components/patterns/PageHeader';
import styles from './ProjectsPortfolio.module.css';

export const ProjectDetailPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container} data-testid="screen-q-0483" dir="rtl">
      <PageHeader
        back={{
          label: 'الرجوع إلى سجل المشاريع',
          onClick: () => navigate('/projects/portfolio'),
        }}
        eyebrow="تفاصيل المشروع وإثبات الملكية"
        title="نظام إدارة التدفقات المالية عالي الموثوقية (FinStream)"
        description="مشروع برمجي معتمد كدليل كفاءة في البنى التحتية الموزعة ومعالجة المعاملات المالية عالية الحساسية."
        actions={
          <div style={{ display: 'flex', gap: 'var(--s-2)', alignItems: 'center', flexWrap: 'wrap' }}>
            <a
              href="https://github.com/qudra/finstream-core"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryBtn}
              title="مستودع الكود في GitHub"
            >
              <GitBranch size={15} aria-hidden="true" />
              مستودع الكود ↗
            </a>
            <a
              href="https://finstream.qudra.io"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryBtn}
              title="معاينة بيئة العمل الحية"
            >
              <ExternalLink size={15} aria-hidden="true" />
              المعاينة الحية ↗
            </a>
          </div>
        }
      />

      <div className={styles.splitLayout}>
        <div style={{ display: 'grid', gap: 'var(--s-5)' }}>
          {/* ملخص المشروع والتحدي الهندسي */}
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>نبذة عن المشروع والتحدي الهندسي</h2>
            <p className={styles.rowDesc} style={{ fontSize: 'var(--t-body)' }}>
              تم تصميم FinStream ليكون العمود الفقري لمعالجة الحركات المالية الدقيقة بحجم يتجاوز 10,000 معاملة في الدقيقة.
              تم التغلب على مشكلات السباق التزامني (Race Conditions) وتطبيق ضمانات المعاملات الصارمة (ACID) باستخدام آليات قفل متقدمة لحماية الاتساق المالي.
            </p>
          </section>

          {/* المهام الفردية المنفذة وإثبات المساهمة */}
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>المهام الفردية المنفذة وإثبات المساهمة</h2>
            <ul className={styles.taskList}>
              <li className={styles.taskItem}>
                <span className={styles.taskDot} />
                <span>تصميم معمارية قاعدة البيانات وتوزيع الجداول والفهارس مع تقليل استهلاك الذاكرة بنسبة 35%.</span>
              </li>
              <li className={styles.taskItem}>
                <span className={styles.taskDot} />
                <span>بناء طبقة اتصالات آمنة مشفرة بنظام mTLS بين الخدمات المصغرة لمنع التلاعب بالبيانات.</span>
              </li>
              <li className={styles.taskItem}>
                <span className={styles.taskDot} />
                <span>كتابة اختبارات تكاملية شاملة بتغطية تفوق 90% تشمل سيناريوهات فشل الشبكة وانقطاع الاتصال المفاجئ.</span>
              </li>
              <li className={styles.taskItem}>
                <span className={styles.taskDot} />
                <span>إعداد خط أنابيب CI/CD مع فحص أمني تلقائي لثغرات التبعيات والمكتبات الخارجية.</span>
              </li>
            </ul>
          </section>
        </div>

        <aside style={{ display: 'grid', gap: 'var(--s-5)' }}>
          {/* آلة حالات التحقق المستقلة */}
          <section className={styles.card}>
            <h3 className={styles.cardTitle} style={{ fontSize: 'var(--t-body)' }}>
              حالة التحقق المستقلة
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--s-2)' }}>
              <span style={{ fontSize: 'var(--t-small)', color: 'var(--ink-2)' }}>المستوى المعتمد:</span>
              <span className={styles.statusStamp} data-status="verified">
                <ShieldCheck size={13} aria-hidden="true" />
                المستوى الثالث (مراجعة معتمدة)
              </span>
            </div>
            <p style={{ fontSize: 'var(--t-small)', color: 'var(--ink-3)', lineHeight: 1.6, margin: 0 }}>
              تم التحقق من ملكية المساهمات البرمجية وتطابق التوقيع الرقمي مع تدقيق معماري مستقل للشيفرة المصدرية.
            </p>
          </section>

          {/* الكفاءات البرمجية المسندة */}
          <section className={styles.card}>
            <h3 className={styles.cardTitle} style={{ fontSize: 'var(--t-body)' }}>
              الكفاءات البرمجية المسندة
            </h3>
            <div className={styles.tagList}>
              <span className={styles.tag}>الأنظمة الموزعة (Distributed Systems)</span>
              <span className={styles.tag}>سلامة المعاملات المالية (ACID)</span>
              <span className={styles.tag}>معالجة التزامن العالي (High Concurrency)</span>
              <span className={styles.tag}>ضبط أداء قواعد البيانات (PostgreSQL Tuning)</span>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};
