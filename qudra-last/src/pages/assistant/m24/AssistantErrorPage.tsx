import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { PageHeader } from '../../../components/patterns/PageHeader';
import styles from './AssistantM24.module.css';

export const AssistantErrorPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container} data-testid="screen-q-0951" dir="rtl">
      <PageHeader
        back={{
          label: 'الرجوع إلى المساعد الذكي',
          onClick: () => navigate('/assistant'),
        }}
        eyebrow="حالة تعذر الاتصال"
        title="تعذر الوصول لمحرك التفسير والمساعد الذكي"
        description="واجهنا صعوبة مؤقتة في معالجة طلب التفسير أو جلب توصيات المساعد الذكي."
      />

      <div className={styles.stateCard} data-state="error">
        <div className={styles.stateIcon} data-tone="error">
          <AlertTriangle size={28} aria-hidden="true" />
        </div>
        <h2 className={styles.stateTitle}>
          خدمة التفسير والتحليل الذكي غير متاحة مؤقتاً
        </h2>
        <p className={styles.stateDesc}>
          تعذر الاتصال بمحرك التفسير والشفافية في الوقت الحالي بسبب صيانة مجدولة. لم تفقد أي بيانات استفسار أو سجلات أدلة سابقة، ويمكنك إعادة المحاولة أو الرجوع للمساعد لاحقاً.
        </p>
        <div className={styles.stateActions}>
          <button
            type="button"
            className={styles.primaryBtn}
            onClick={() => window.location.reload()}
          >
            <RefreshCw size={14} aria-hidden="true" />
            إعادة المحاولة
          </button>
          <Link to="/assistant" className={styles.secondaryBtn}>
            الرجوع لمركز التفسير
          </Link>
          <Link to="/profile/master" className={styles.ghostBtn}>
            ملف الكفاءة الشامل
          </Link>
        </div>
      </div>
    </div>
  );
};
