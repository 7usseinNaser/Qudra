import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import styles from './M23ErrorPage.module.css';
import { AlertTriangle, ArrowRight, Lock, RefreshCw, Server, WifiOff } from 'lucide-react';

interface ErrorConfig {
  title: string;
  description: string;
  icon: typeof AlertTriangle;
  actionLabel?: string;
  actionRoute?: string;
}

const ERROR_STATES: Record<string, ErrorConfig> = {
  generic: {
    title: 'حدث خطأ غير متوقع',
    description: 'واجه النظام مشكلة أثناء معالجة طلبك. يرجى إعادة المحاولة.',
    icon: AlertTriangle,
    actionLabel: 'إعادة المحاولة',
    actionRoute: ROUTES.M23_OVERVIEW,
  },
  notfound: {
    title: 'المحتوى غير موجود',
    description: 'المنشور أو المورد الذي تبحث عنه غير متوفر أو تم نقله.',
    icon: AlertTriangle,
    actionLabel: 'العودة للمجتمع',
    actionRoute: ROUTES.M23_OVERVIEW,
  },
  unauthorized: {
    title: 'تسجيل الدخول مطلوب',
    description: 'يرجى تسجيل الدخول للوصول إلى هذا القسم من المجتمع.',
    icon: Lock,
    actionLabel: 'تسجيل الدخول',
    actionRoute: ROUTES.LOGIN,
  },
  forbidden: {
    title: 'غير مصرح بالوصول',
    description: 'ليس لديك الصلاحيات الكافية لعرض هذا المحتوى.',
    icon: Lock,
    actionLabel: 'العودة للمجتمع',
    actionRoute: ROUTES.M23_OVERVIEW,
  },
  server: {
    title: 'تعذر الاتصال بخدمة المجتمع',
    description: 'الخدمة غير متاحة مؤقتاً. فريقنا يتابع استقرار الخدمة الآن.',
    icon: Server,
    actionLabel: 'إعادة المحاولة',
    actionRoute: ROUTES.M23_OVERVIEW,
  },
  network: {
    title: 'انقطاع الاتصال بالإنترنت',
    description: 'يرجى التحقق من اتصالك بالشبكة ثم إعادة المحاولة.',
    icon: WifiOff,
    actionLabel: 'إعادة المحاولة',
    actionRoute: ROUTES.M23_OVERVIEW,
  },
};

export function M23ErrorPage({ type = 'generic' }: { type?: string }) {
  const navigate = useNavigate();
  const config = ERROR_STATES[type] || ERROR_STATES.generic;
  const Icon = config.icon;

  const handleRetry = () => {
    if (config.actionRoute) {
      navigate(config.actionRoute);
    } else {
      window.location.reload();
    }
  };

  return (
    <main id="main" className="wrap" tabIndex={-1} dir="rtl" style={{ padding: 'clamp(2rem,5vw,4rem) 0', minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className={styles.error}>
        <div className={styles.icon} aria-hidden="true" style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--gap-tint)', display: 'grid', placeItems: 'center', color: 'var(--gap-text)', margin: '0 auto 1.25rem' }}>
          <Icon size={30} aria-hidden="true" />
        </div>
        <h1 className="scr-t">{config.title}</h1>
        <p className={styles.desc}>{config.description}</p>
        <div className={styles.actions} style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.5rem' }}>
          <button type="button" className="btn" onClick={handleRetry}>
            <RefreshCw size={15} aria-hidden="true" /> {config.actionLabel || 'إعادة المحاولة'}
          </button>
          <button type="button" className="btn ghost" onClick={() => navigate(ROUTES.M23_OVERVIEW)}>
            <ArrowRight size={15} aria-hidden="true" /> العودة للمجتمع
          </button>
        </div>
        <p className={styles.note} style={{ color: 'var(--ink-3)', fontSize: '0.82rem', marginTop: '1.25rem' }}>
          إذا استمرت المشكلة، يرجى تحديث الصفحة لاحقاً.
        </p>
      </div>
    </main>
  );
}

export default M23ErrorPage;
