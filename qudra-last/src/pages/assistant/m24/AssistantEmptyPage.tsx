import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { PageHeader } from '../../../components/patterns/PageHeader';
import styles from './AssistantM24.module.css';

export const AssistantEmptyPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container} data-testid="screen-q-0949" dir="rtl">
      <PageHeader
        back={{
          label: 'الرجوع إلى ملف الكفاءة',
          onClick: () => navigate('/profile/master'),
        }}
        eyebrow="مركز التفسير والشفافية"
        title="مساعد يراجع أدلتك ويقترح الخطوة التالية"
        description="تدقيق القرارات الآلية، استخلاص الكفاءات، وكفالة حق الاعتراض والمراجعة البشرية المستقلة."
      />

      <div className={styles.stateCard}>
        <div className={styles.stateIcon}>
          <Sparkles size={28} aria-hidden="true" />
        </div>
        <h2 className={styles.stateTitle}>
          لا توجد تفسيرات أو استفسارات مسجلة بعد
        </h2>
        <p className={styles.stateDesc}>
          كل قرار أو تصنيف يصدره النظام في قُدرة مصحوب بتفسير كامل يوضح الأدلة واليقين والمجاهيل. ابدأ بطرح استفسار جديد أو طلب مراجعة دليل ليقوم المساعد بفحص ملف أدلتك وتوجيهك نحو الخطوة الأنسب.
        </p>
        <div className={styles.stateActions}>
          <Link to="/assistant/new" className={styles.primaryBtn}>
            + طرح استفسار ومراجعة الأدلة
          </Link>
          <Link to="/profile/master" className={styles.secondaryBtn}>
            ملف الكفاءة الشامل
          </Link>
        </div>
      </div>
    </div>
  );
};
