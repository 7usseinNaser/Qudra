import { useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, RefreshCw } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import k from '../../../components/patterns/PageKit.module.css';
import styles from './M26ErrorPage.module.css';

interface ErrorConfig {
  title: string;
  description: string;
  actionLabel?: string;
  actionRoute?: string;
}

const ERROR_STATES: Record<string, ErrorConfig> = {
  generic: {
    title: 'تعذر تحميل بيانات الفوترة',
    description: 'واجه النظام صعوبة مؤقتة في جلب تفاصيل الفواتير والاشتراك. يرجى إعادة المحاولة.',
    actionLabel: 'إعادة المحاولة',
    actionRoute: ROUTES.M26_OVERVIEW,
  },
  notfound: {
    title: 'الصفحة غير موجودة',
    description: 'الصفحة أو المورد المطلوب غير متاح حالياً أو تم نقله.',
    actionLabel: 'العودة للاشتراك والفوترة',
    actionRoute: ROUTES.M26_OVERVIEW,
  },
  unauthorized: {
    title: 'مطلوب تسجيل الدخول',
    description: 'يرجى تسجيل الدخول بحسابك أولاً للوصول إلى تفاصيل الفواتير والاشتراك.',
    actionLabel: 'تسجيل الدخول',
    actionRoute: ROUTES.LOGIN,
  },
  forbidden: {
    title: 'غير مصرح بالوصول',
    description: 'هذا القسم مخصص لمدراء الحساب أو أصحاب صلاحيات إدارة الفوترة فقط.',
    actionLabel: 'العودة للاشتراك والفوترة',
    actionRoute: ROUTES.M26_OVERVIEW,
  },
  server: {
    title: 'تعذر الاتصال بالخادم',
    description: 'حدث خطأ غير متوقع أثناء معالجة الطلب. فريقنا يعمل على معالجته فوراً.',
    actionLabel: 'إعادة المحاولة',
    actionRoute: ROUTES.M26_OVERVIEW,
  },
  network: {
    title: 'انقطاع الاتصال بالإنترنت',
    description: 'تعذر الاتصال بالخادم. يرجى التحقق من اتصالك بالشبكة ثم إعادة المحاولة.',
    actionLabel: 'إعادة المحاولة',
    actionRoute: ROUTES.M26_OVERVIEW,
  },
};

export function M26ErrorPage({ type = 'generic' }: { type?: string }) {
  const navigate = useNavigate();
  const config = ERROR_STATES[type] || ERROR_STATES.generic;

  return (
    <main id="main" className={`${k.page} ${k.narrow}`} dir="rtl" tabIndex={-1}>
      <div className={styles.errorWrap}>
        <div className={k.empty} style={{ width: '100%', maxWidth: '600px', padding: 'var(--s-10) var(--s-6)' }}>
          <AlertCircle size={56} style={{ color: 'var(--gap-text)' }} aria-hidden="true" />
          <h1 className={k.h2}>{config.title}</h1>
          <p className={k.muted} style={{ maxWidth: '45ch', lineHeight: 1.8 }}>
            {config.description}
          </p>

          <div style={{ display: 'flex', gap: 'var(--s-3)', marginTop: 'var(--s-3)', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              type="button"
              className="btn"
              onClick={() => {
                if (config.actionRoute) {
                  navigate(config.actionRoute);
                } else {
                  window.location.reload();
                }
              }}
            >
              <RefreshCw size={15} aria-hidden="true" />
              {config.actionLabel || 'إعادة المحاولة'}
            </button>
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

export default M26ErrorPage;
