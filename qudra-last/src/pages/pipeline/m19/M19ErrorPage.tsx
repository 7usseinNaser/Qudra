import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import styles from './M19ErrorPage.module.css';

interface ErrorConfig {
  code: string;
  title: string;
  description: string;
  actionLabel?: string;
  actionRoute?: string;
}

const errorStates: Record<string, ErrorConfig> = {
  generic: {
    code: 'ERR_UNKNOWN',
    title: 'تعذر تحميل بيانات المسار',
    description: 'حدث خطأ غير متوقع أثناء معالجة بيانات مراحل التوظيف. يرجى المحاولة مجدداً.',
    actionLabel: 'إعادة المحاولة',
    actionRoute: ROUTES.M19_OVERVIEW,
  },
  notfound: {
    code: 'ERR_404',
    title: 'المرشح أو المرحلة غير متوفرة',
    description: 'المورد الذي تحاول الوصول إليه غير موجود في مسار التوظيف أو تم نقله لمسار آخر.',
    actionLabel: 'العودة لمسار التوظيف',
    actionRoute: ROUTES.M19_OVERVIEW,
  },
  unauthorized: {
    code: 'ERR_401',
    title: 'تسجيل الدخول مطلوب',
    description: 'يتطلب عرض مسار التوظيف والتقييم تسجيل الدخول بحساب مسؤول المنشأة.',
    actionLabel: 'تسجيل الدخول',
    actionRoute: ROUTES.LOGIN,
  },
  forbidden: {
    code: 'ERR_403',
    title: 'غير مصرح بعرض هذا المسار',
    description: 'ليس لديك الصلاحيات الإدارية لعرض أو تعديل مراحل التوظيف والتقييم.',
    actionLabel: 'العودة لمسار التوظيف',
    actionRoute: ROUTES.M19_OVERVIEW,
  },
  server: {
    code: 'ERR_500',
    title: 'توقف مؤقت في خدمة المسار',
    description: 'حدث اضطراب مؤقت في خادم البيانات. يجري العمل على معالجته فوراً.',
    actionLabel: 'إعادة المحاولة',
    actionRoute: ROUTES.M19_OVERVIEW,
  },
  network: {
    code: 'ERR_NETWORK',
    title: 'تعذر الاتصال بالشبكة',
    description: 'يرجى التحقق من اتصالك بالإنترنت وتحديث صفحة مسار التوظيف.',
    actionLabel: 'إعادة المحاولة',
    actionRoute: ROUTES.M19_OVERVIEW,
  },
};

export function M19ErrorPage({ type = 'generic' }: { type?: string }) {
  const navigate = useNavigate();
  const config = errorStates[type] || errorStates.generic;

  const handleRetry = () => {
    if (config.actionRoute) {
      navigate(config.actionRoute);
    } else {
      window.location.reload();
    }
  };

  return (
    <main id="main" className={styles.page} tabIndex={-1} dir="rtl">
      <div className={styles.errorCard} role="alert">
        <div className={styles.icon} aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <h1 className={styles.title}>{config.title}</h1>
        <p className={styles.desc}>{config.description}</p>
        <span className={styles.codeBadge}>مرجع التدقيق: {config.code}</span>
        <div className={styles.actions}>
          <button
            type="button"
            className="btn dark"
            onClick={handleRetry}
          >
            {config.actionLabel || 'إعادة المحاولة'}
          </button>
          <button
            type="button"
            className="btn ghost"
            onClick={() => navigate(ROUTES.M19_OVERVIEW)}
          >
            العودة لمسار التوظيف
          </button>
        </div>
        <p className={styles.note}>إذا استمر الخطأ، يرجى التواصل مع فريق الدعم الفني المباشر.</p>
      </div>
    </main>
  );
}

export default M19ErrorPage;
