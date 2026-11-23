import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './m17.module.css';
import { ROUTES } from '../../../constants/routes';
import { ArrowRight, RefreshCw, AlertTriangle, WifiOff, Server, Compass } from 'lucide-react';

type ErrorType = 'api_failed' | 'network' | 'unknown';

interface ErrorInfo {
  title: string;
  description: string;
  icon: typeof Server;
  actionText: string;
}

const ERROR_DETAILS: Record<ErrorType, ErrorInfo> = {
  api_failed: {
    title: 'تعذر تحميل الفرص حالياً',
    description: 'واجه الخادم صعوبة مؤقتة في جلب أحدث الفرص. يمكنك إعادة المحاولة الآن.',
    icon: Server,
    actionText: 'إعادة المحاولة',
  },
  network: {
    title: 'انقطاع الاتصال بالشبكة',
    description: 'يرجى التحقق من اتصالك بالإنترنت والمحاولة مرة أخرى لتحديث قائمة الفرص.',
    icon: WifiOff,
    actionText: 'فحص الاتصال وإعادة المحاولة',
  },
  unknown: {
    title: 'حدث خطأ غير متوقع',
    description: 'لم نتمكن من إكمال معالجة الفرص. يمكنك العودة للقائمة أو إعادة المحاولة.',
    icon: AlertTriangle,
    actionText: 'إعادة المحاولة',
  },
};

export const M17ErrorPage: React.FC = () => {
  const navigate = useNavigate();
  const [errorType] = useState<ErrorType>('api_failed');
  const [retrying, setRetrying] = useState(false);

  const errorInfo = ERROR_DETAILS[errorType] || ERROR_DETAILS.unknown;
  const ErrorIcon = errorInfo.icon;

  const handleRetry = async () => {
    setRetrying(true);
    await new Promise((res) => setTimeout(res, 800));
    setRetrying(false);
    navigate(ROUTES.M17_OVERVIEW);
  };

  return (
    <div className={styles.container} dir="rtl">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <button
          type="button"
          className="btn ghost sm"
          onClick={() => navigate(ROUTES.M17_OVERVIEW)}
        >
          <ArrowRight size={15} aria-hidden="true" /> العودة للفرص
        </button>
      </div>

      <div className={styles.emptyState}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--gap-tint)', display: 'grid', placeItems: 'center', color: 'var(--gap-text)', margin: '0 auto 1.25rem' }}>
          <ErrorIcon size={28} aria-hidden="true" />
        </div>

        <h1 className={styles.emptyTitle}>{errorInfo.title}</h1>
        <p className={styles.emptyDesc}>{errorInfo.description}</p>

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.75rem' }}>
          <button
            type="button"
            className="btn"
            onClick={handleRetry}
            disabled={retrying}
          >
            <RefreshCw size={15} className={retrying ? 'spin' : ''} aria-hidden="true" />
            {retrying ? 'جاري التحميل...' : errorInfo.actionText}
          </button>
          <button
            type="button"
            className="btn ghost"
            onClick={() => navigate(ROUTES.M17_OVERVIEW)}
          >
            <Compass size={16} aria-hidden="true" /> تصفح الفرص المحفوظة
          </button>
        </div>
      </div>
    </div>
  );
};

export default M17ErrorPage;
