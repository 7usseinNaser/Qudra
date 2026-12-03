import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FolderGit2 } from 'lucide-react';
import { PageHeader } from '../../../components/patterns/PageHeader';
import styles from './ProjectsPortfolio.module.css';

export const ProjectsEmptyPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container} data-testid="screen-q-0509" dir="rtl">
      <PageHeader
        back={{
          label: 'الرجوع إلى ملف الكفاءة',
          onClick: () => navigate('/profile/master'),
        }}
        eyebrow="سجل المشاريع"
        title="سجل المشاريع وإثبات الملكية"
        description="توثيق المشروعات البرمجية المسندة كأدلة كفاءة مثبتة."
      />

      <div className={styles.stateCard}>
        <div className={styles.stateIcon}>
          <FolderGit2 size={28} aria-hidden="true" />
        </div>
        <h2 className={styles.stateTitle}>
          لم تقم بإضافة أي مشروع في سجل الأدلة حتى الآن
        </h2>
        <p className={styles.stateDesc}>
          المشاريع البرمجية الحقيقية هي الدعامة الأساسية لإثبات خبرتك الهندسية أمام الجهات الشريكة دون ادعاءات غير موثقة. أضف أول مشروع مع رابط المستودع لبدء تدقيق الكفاءات واستخلاصها آلياً.
        </p>
        <div className={styles.stateActions}>
          <Link to="/projects/portfolio/new" className={styles.primaryBtn}>
            + توثيق أول مشروع الآن
          </Link>
        </div>
      </div>
    </div>
  );
};
