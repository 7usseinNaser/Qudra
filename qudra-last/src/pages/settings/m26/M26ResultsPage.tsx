import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, Info } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { PageHeader } from '../../../components/patterns/PageHeader';
import k from '../../../components/patterns/PageKit.module.css';
import styles from './M26ResultsPage.module.css';

interface UsageStat {
  label: string;
  value: string;
  limit: string;
  percentage: number;
  status: 'good' | 'warning' | 'danger';
}

const USAGE_STATS: UsageStat[] = [
  { label: 'المرشحون المحفوظون', value: '247', limit: 'غير محدود', percentage: 12, status: 'good' },
  { label: 'المشكلات المنشأة', value: '12', limit: 'غير محدود', percentage: 8, status: 'good' },
  { label: 'أعضاء الفريق', value: '4', limit: '5', percentage: 80, status: 'warning' },
  { label: 'استعلامات التحقق هذا الشهر', value: '8,432', limit: '10,000', percentage: 84, status: 'warning' },
  { label: 'مصادر الأدلة المربوطة', value: '3', limit: '5', percentage: 60, status: 'good' },
  { label: 'التحديات المنجزة', value: '7', limit: 'غير محدود', percentage: 0, status: 'good' },
];

interface BillingHistory {
  id: string;
  date: string;
  description: string;
  amount: string;
  status: 'paid' | 'pending' | 'failed';
}

const BILLING_HISTORY: BillingHistory[] = [
  { id: '2026-001247', date: '15 يناير 2026', description: 'الخطة الاحترافية (سنوي)', amount: '948 ر.س', status: 'paid' },
  { id: '2025-001102', date: '15 يناير 2025', description: 'الخطة المجانية', amount: '0 ر.س', status: 'paid' },
  { id: '2024-06-150', date: '15 يونيو 2024', description: 'الخطة الاحترافية (شهري × 6)', amount: '594 ر.س', status: 'paid' },
  { id: '2024-001099', date: '15 يناير 2024', description: 'الخطة الاحترافية (سنوي)', amount: '948 ر.س', status: 'paid' },
];

export function M26ResultsPage() {
  const navigate = useNavigate();

  return (
    <main id="main" className={k.page} dir="rtl" tabIndex={-1}>
      <PageHeader
        eyebrow="التقارير"
        title="تقارير الاستخدام والفوترة"
        description="نظرة شاملة ومفصلة على استهلاك الموارد المتاحة في خطتك الحالية وتاريخ المعاملات."
        back={{ label: 'الاشتراك والفوترة', onClick: () => navigate(ROUTES.M26_OVERVIEW) }}
      />

      {/* تنبيه توضيحي هادئ دون وسوم تجريبية أو إنجليزية */}
      <div className={k.card} style={{ borderStyle: 'dashed' }}>
        <p className={k.rowSub} style={{ display: 'flex', alignItems: 'center', gap: 8, margin: 0 }}>
          <Info size={16} aria-hidden="true" style={{ color: 'var(--proof-text)', flexShrink: 0 }} />
          <span>هذه البيانات تعرض إحصاءات تقديرية لحسابك ولا تمثل مطالبات مالية فورية.</span>
        </p>
      </div>

      {/* ملخص الخطة الحالية */}
      <section className={k.strong} aria-labelledby="h-res-plan">
        <span className={k.kicker}>الخطة النشطة</span>
        <h2 id="h-res-plan" className={k.h2}>الخطة الاحترافية (اشتراك سنوي)</h2>
        <div className={styles.planSummaryGrid}>
          <div className={styles.planSummaryItem}>
            <span className={styles.planSummaryLabel}>موعد التجديد القادم</span>
            <span className={styles.planSummaryValue}>15 يناير 2027</span>
          </div>
          <div className={styles.planSummaryItem}>
            <span className={styles.planSummaryLabel}>المبلغ الإجمالي</span>
            <span className={styles.planSummaryValue}>948 ر.س / سنة</span>
          </div>
          <div className={styles.planSummaryItem}>
            <span className={styles.planSummaryLabel}>طريقة الدفع</span>
            <span className={styles.planSummaryValue}>بطاقة تنتهي بـ 4242</span>
          </div>
          <div className={styles.planSummaryItem}>
            <span className={styles.planSummaryLabel}>حالة الاشتراك</span>
            <div><span className={k.stamp} data-state="proven">نشط ومفعل</span></div>
          </div>
        </div>
      </section>

      {/* استهلاك الموارد */}
      <section className={k.card} aria-labelledby="h-resources">
        <div className={k.cardHead}>
          <h2 id="h-resources" className={k.h2}>استهلاك الموارد والحدود</h2>
          <span className={k.muted}>تُحدّث الإحصاءات لحظياً</span>
        </div>

        <div className={styles.usageGrid}>
          {USAGE_STATS.map((stat) => (
            <div key={stat.label} className={styles.usageCard}>
              <div className={styles.usageHeader}>
                <span className={styles.usageLabel}>{stat.label}</span>
                <span className={k.stamp} data-state={stat.status === 'good' ? 'proven' : 'gap'}>
                  {stat.status === 'good' ? 'طبيعي' : stat.status === 'warning' ? 'قارب الحد' : 'تجاوز الحد'}
                </span>
              </div>

              <div
                className={k.meter}
                data-state={stat.status !== 'good' ? 'gap' : undefined}
                role="img"
                aria-label={`${stat.label}: ${stat.value} من ${stat.limit}`}
              >
                <i style={{ width: `${Math.max(stat.percentage, 5)}%` }} />
              </div>

              <div className={styles.usageMeta}>
                <span className={styles.usageValue}>{stat.value}</span>
                <span>الحد المتاح: {stat.limit}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* تاريخ الفواتير */}
      <section className={k.card} aria-labelledby="h-history">
        <div className={k.cardHead}>
          <h2 id="h-history" className={k.h2}>سجل الفواتير والدفعات</h2>
        </div>

        <ul className={k.list}>
          {BILLING_HISTORY.map((item) => (
            <li key={item.id} className={k.row}>
              <div className={k.rowBody}>
                <div className={k.rowTitle}>{item.description}</div>
                <div className={k.rowMeta}>
                  {item.date} · رقم الفاتورة <bdi dir="ltr">{item.id}</bdi>
                </div>
              </div>
              <div className={k.rowEnd}>
                <span className={k.stamp} data-state={item.status === 'paid' ? 'proven' : 'gap'}>
                  {item.status === 'paid' ? 'مدفوعة' : item.status === 'pending' ? 'قيد الانتظار' : 'غير مسددة'}
                </span>
                <strong className="num" style={{ fontSize: 'var(--t-body)' }}>{item.amount}</strong>
                <button type="button" className={k.link} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Download size={14} aria-hidden="true" />
                  تحميل
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div style={{ display: 'flex', gap: 'var(--s-3)' }}>
        <button
          type="button"
          className="btn ghost sm"
          onClick={() => navigate(ROUTES.M26_OVERVIEW)}
        >
          <ArrowLeft size={15} aria-hidden="true" />
          العودة للاشتراك والفوترة
        </button>
      </div>
    </main>
  );
}

export default M26ResultsPage;
