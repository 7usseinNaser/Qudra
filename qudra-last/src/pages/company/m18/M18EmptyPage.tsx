import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import styles from './M18EmptyPage.module.css';

interface EmptyStateConfig {
  title: string;
  description: string;
  actionLabel?: string;
  actionRoute?: string;
}

const emptyStates: Record<string, EmptyStateConfig> = {
  candidates: {
    title: 'لا توجد كفاءات محفوظة بعد',
    description: 'ابدأ بالبحث في سجل القدرات وحفظ المرشحين الذين أثبتوا مهاراتهم لحل مشكلاتك.',
    actionLabel: 'بحث عن مواهب',
    actionRoute: ROUTES.FIND_TALENT,
  },
  problems: {
    title: 'لا توجد مشكلات تقنية مطروحة',
    description: 'اطرح أول مشكلة تقنية لتحليل متطلباتها ومطابقة الكفاءات المؤهلة لحلها بالأدلة.',
    actionLabel: 'طرح مشكلة جديدة',
    actionRoute: ROUTES.M18_CREATE,
  },
  roles: {
    title: 'لا توجد وظائف مفتوحة حالياً',
    description: 'انشر شاغراً وظيفياً جديداً لجذب الكفاءات التي تملك أدلة إثبات معتمدة.',
    actionLabel: 'نشر وظيفة',
    actionRoute: ROUTES.JOB_DEFINITION,
  },
  activity: {
    title: 'لا يوجد نشاط مسجل حديثاً',
    description: 'سيظهر هنا النشاط التفاعلي لتقييمات المرشحين وإنجازات الفريق فور بدئها.',
  },
  results: {
    title: 'لا توجد نتائج مطابقة بعد',
    description: 'اطرح مشكلة تقنية ليقوم محرك قُدرة بمطابقة أدلة الكفاءات المناسبة لها.',
    actionLabel: 'طرح مشكلة جديدة',
    actionRoute: ROUTES.M18_CREATE,
  },
};

export function M18EmptyPage({ type = 'candidates' }: { type?: string }) {
  const navigate = useNavigate();
  const config = emptyStates[type] || emptyStates.candidates;

  return (
    <main id="main" className={styles.page} tabIndex={-1} dir="rtl">
      <div className={styles.emptyCard} role="status">
        <div className={styles.icon} aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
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
            onClick={() => navigate(ROUTES.M18_OVERVIEW)}
          >
            العودة لمساحة العمل
          </button>
        </div>
      </div>
    </main>
  );
}

export default M18EmptyPage;
