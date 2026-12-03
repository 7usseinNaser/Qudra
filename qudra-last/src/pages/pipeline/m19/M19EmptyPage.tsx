import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import styles from './M19EmptyPage.module.css';

interface EmptyStateConfig {
  title: string;
  description: string;
  actionLabel?: string;
  actionRoute?: string;
}

const emptyStates: Record<string, EmptyStateConfig> = {
  candidates: {
    title: 'لا يوجد مرشحون في المسار بعد',
    description: 'ابدأ بإضافة مرشحين جدد وتوزيعهم على مراحل الاستقطاب والتقييم للبدء في تتبع تقدمهم.',
    actionLabel: 'إضافة مرشح للمسار',
    actionRoute: ROUTES.M19_CREATE,
  },
  stage: {
    title: 'لا يوجد مرشحون في هذه المرحلة',
    description: 'هذه المرحلة فارغة حالياً. عند نقل المرشحين أو ترقيتهم ستظهر بطاقاتهم هنا تلقائياً.',
  },
  results: {
    title: 'لا تتوفر تحليلات للمسار بعد',
    description: 'أضف مرشحين وحركهم عبر مراحل التقييم لتوليد مؤشرات التحويل ومعدلات الإنجاز.',
    actionLabel: 'إضافة مرشح للمسار',
    actionRoute: ROUTES.M19_CREATE,
  },
};

export function M19EmptyPage({ type = 'candidates' }: { type?: string }) {
  const navigate = useNavigate();
  const config = emptyStates[type] || emptyStates.candidates;

  return (
    <main id="main" className={styles.page} tabIndex={-1} dir="rtl">
      <div className={styles.emptyCard} role="status">
        <div className={styles.icon} aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="8" y1="6" x2="21" y2="6" />
            <line x1="8" y1="12" x2="21" y2="12" />
            <line x1="8" y1="18" x2="21" y2="18" />
            <line x1="3" y1="6" x2="3.01" y2="6" />
            <line x1="3" y1="12" x2="3.01" y2="12" />
            <line x1="3" y1="18" x2="3.01" y2="18" />
          </svg>
        </div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.desc}>{config.description}</p>
        <div className={styles.actions}>
          {config.actionLabel && config.actionRoute && (
            <button
              type="button"
              className="btn dark"
              onClick={() => navigate(config.actionRoute!)}
            >
              {config.actionLabel}
            </button>
          )}
          <button
            type="button"
            className="btn ghost"
            onClick={() => navigate(ROUTES.M19_OVERVIEW)}
          >
            العودة لمسار التوظيف
          </button>
        </div>
      </div>
    </main>
  );
}

export default M19EmptyPage;
