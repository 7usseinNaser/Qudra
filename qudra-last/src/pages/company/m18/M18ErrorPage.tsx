import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import styles from './M18ErrorPage.module.css';

interface ErrorConfig {
  code: string;
  title: string;
  description: string;
  actionLabel?: string;
  actionRoute?: string;
}

const errorStates: Record<string, ErrorConfig> = {
  generic: {
    code: 'عام',
    title: 'تعذر إتمام الإجراء المطلوب',
    description: 'واجه النظام استجابة غير متوقعة أثناء معالجة الطلب. يرجى إعادة المحاولة.',
    actionLabel: 'إعادة المحاولة',
    actionRoute: ROUTES.M18_OVERVIEW,
  },
  notfound: {
    code: '404',
    title: 'العنصر أو الصفحة غير موجودة',
    description: 'المورد الذي تبحث عنه غير مسجل في مساحة العمل أو ربما تم نقله.',
    actionLabel: 'العودة لمساحة العمل',
    actionRoute: ROUTES.M18_OVERVIEW,
  },
  unauthorized: {
    code: '401',
    title: 'تسجيل الدخول مطلوب',
    description: 'يرجى تسجيل الدخول بحساب جهة العمل للوصول إلى هذه البيانات.',
    actionLabel: 'تسجيل الدخول',
    actionRoute: ROUTES.LOGIN,
  },
  forbidden: {
    code: '403',
    title: 'غير مصرح بعرض هذا المحتوى',
    description: 'لا تملك الصلاحيات الكافية للوصول إلى هذا القسم في مساحة عمل المنشأة.',
    actionLabel: 'العودة لمساحة العمل',
    actionRoute: ROUTES.M18_OVERVIEW,
  },
  server: {
    code: '500',
    title: 'توقف مؤقت في خدمة الخادم',
    description: 'يجري العمل على استعادة الخدمة وتحديث سجل البيانات، يرجى المحاولة بعد لحظات.',
    actionLabel: 'إعادة المحاولة',
    actionRoute: ROUTES.M18_OVERVIEW,
  },
  network: {
    code: 'شبكة',
    title: 'تعذر الاتصال بالشبكة',
    description: 'يرجى التحقق من اتصالك بالإنترنت وتحديث الصفحة للمتابعة.',
    actionLabel: 'إعادة المحاولة',
    actionRoute: ROUTES.M18_OVERVIEW,
  },
};

export function M18ErrorPage({ type = 'generic' }: { type?: string }) {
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
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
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
            onClick={() => navigate(ROUTES.M18_OVERVIEW)}
          >
            العودة لمساحة العمل
          </button>
        </div>
        <p className={styles.note}>إذا استمرت المشكلة، يرجى التواصل مع فريق الدعم الفني المباشر.</p>
      </div>
    </main>
  );
}

export default M18ErrorPage;
