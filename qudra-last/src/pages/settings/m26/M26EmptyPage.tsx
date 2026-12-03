import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BarChart3, CreditCard, FileText, Wallet } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import k from '../../../components/patterns/PageKit.module.css';
import styles from './M26EmptyPage.module.css';

interface EmptyStateConfig {
  icon: typeof CreditCard;
  title: string;
  description: string;
  actionLabel?: string;
  actionRoute?: string;
}

const EMPTY_STATES: Record<string, EmptyStateConfig> = {
  billing: {
    icon: CreditCard,
    title: 'لا توجد خطة مدفوعة نشطة',
    description: 'أنت حالياً على الخطة المجانية. يمكنك ترقية خطتك للاستفادة من مطابقة موسعة وأعضاء فريق إضافيين.',
    actionLabel: 'استعراض الخطط والترقية',
    actionRoute: ROUTES.M26_DETAILS,
  },
  payment: {
    icon: Wallet,
    title: 'لا توجد وسائل دفع مسجلة',
    description: 'أضف طريقة دفع موثوقة لتمكين التجديد التلقائي لخطتك دون أي انقطاع في الخدمة.',
    actionLabel: 'إضافة طريقة دفع',
    actionRoute: ROUTES.M26_DETAILS,
  },
  invoices: {
    icon: FileText,
    title: 'لا توجد فواتير سابقة',
    description: 'ستظهر الفواتير وإيصالات السداد هنا تلقائياً عند إجراء أي عملية دفع.',
  },
  usage: {
    icon: BarChart3,
    title: 'لا توجد بيانات استهلاك مسجلة',
    description: 'ستظهر إحصائيات استهلاك الموارد عند إنشاء المشكلات أو حفظ المرشحين.',
  },
};

export function M26EmptyPage({ type = 'billing' }: { type?: string }) {
  const navigate = useNavigate();
  const config = EMPTY_STATES[type] || EMPTY_STATES.billing;
  const Icon = config.icon;

  return (
    <main id="main" className={`${k.page} ${k.narrow}`} dir="rtl" tabIndex={-1}>
      <div className={styles.emptyWrap}>
        <div className={k.empty} style={{ width: '100%', maxWidth: '600px', padding: 'var(--s-10) var(--s-6)' }}>
          <Icon size={56} style={{ color: 'var(--ink-3)' }} aria-hidden="true" />
          <h1 className={k.h2}>{config.title}</h1>
          <p className={k.muted} style={{ maxWidth: '45ch', lineHeight: 1.8 }}>
            {config.description}
          </p>

          <div style={{ display: 'flex', gap: 'var(--s-3)', marginTop: 'var(--s-3)', flexWrap: 'wrap', justifyContent: 'center' }}>
            {config.actionLabel && config.actionRoute && (
              <button
                type="button"
                className="btn"
                onClick={() => navigate(config.actionRoute!)}
              >
                {config.actionLabel}
              </button>
            )}
            <button
              type="button"
              className="btn ghost sm"
              onClick={() => navigate(ROUTES.M26_OVERVIEW)}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              العودة للاشتراك والفوترة
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default M26EmptyPage;
