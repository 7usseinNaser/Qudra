import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { PageHeader } from '../../../components/patterns/PageHeader';
import styles from './ProjectsPortfolio.module.css';

export const ProjectsErrorPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container} data-testid="screen-q-0511" dir="rtl">
      <PageHeader
        back={{
          label: 'الرجوع إلى سجل المشاريع',
          onClick: () => navigate('/projects/portfolio'),
        }}
        eyebrow="حالة تعذر الاتصال"
        title="تعذر استرجاع بيانات سجل المشاريع"
        description="واجهنا صعوبة مؤقتة في مزامنة البيانات مع محرك التحقق المستقل."
      />

      <div className={styles.stateCard} data-state="error">
        <div className={styles.stateIcon} data-tone="error">
          <AlertTriangle size={28} aria-hidden="true" />
        </div>
        <h2 className={styles.stateTitle}>
          خدمة التدقيق المستقل غير متاحة مؤقتاً
        </h2>
        <p className={styles.stateDesc}>
          تعذر تحميل بيانات المشاريع أو فحص مستودعات الكود المرتبطة في الوقت الحالي بسبب تحديثات في خدمة الفحص الآلي. جميع بياناتك ومشاريعك السابقة محفوظة بالكامل.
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
        </div>
      </div>
    </div>
  );
};
