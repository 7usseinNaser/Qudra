import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Lightbulb, UserCheck, ArrowLeft, Users, Swords } from 'lucide-react';
import { useRole } from '../../contexts/useRole';
import { ROUTES } from '../../constants/routes';
import { Badge } from '../../components/ui/Badge';
import { GithubIcon } from '../../components/ui/GithubIcon';
import styles from './FirstIntentPage.module.css';

interface IntentOption {
  id: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  badge?: string;
  isFeatured?: boolean;
  route: string;
}

export const FirstIntentPage: React.FC = () => {
  const navigate = useNavigate();

  // UIUX: خيارات البداية حسب الدور. مسار الشركة مستقل تماماً ولا يعرض خيارات المهندسين.
  const { role } = useRole();

  const companyOptions: IntentOption[] = [
    {
      id: 'problem',
      icon: <Lightbulb size={22} />,
      title: 'اطرح مشكلتك الأولى',
      desc: 'صف ما تريد حلّه بلغتك الطبيعية، ونستخرج القدرات المطلوبة ونرتّب من يملك دليلاً موثقاً عليها.',
      badge: 'الخيار المقترح',
      isFeatured: true,
      route: ROUTES.PROBLEM_CREATION
    },
    {
      id: 'talent',
      icon: <Users size={22} />,
      title: 'تصفّح الكفاءات بالدليل',
      desc: 'ابحث في قاعدة المهندسين بالقدرة المنجزة والأدلة الموثقة، لا بالمسميات الوظيفية العامة.',
      route: ROUTES.FIND_TALENT
    },
    {
      id: 'home',
      icon: <UserCheck size={22} />,
      title: 'الانتقال إلى لوحة الشركة',
      desc: 'إدارة مشكلاتك التقنية ومتابعة المرشحين والمطابقات المنجزة في مساحة واحدة.',
      route: ROUTES.COMPANY_HOME
    }
  ];

  const talentOptions: IntentOption[] = [
    {
      id: 'github',
      icon: <GithubIcon size={22} />,
      title: 'اربط GitHub وأثبت قدراتك',
      desc: 'أسرع طريق لملف قدرات موثوق: نقرأ مستودعاتك ونستخرج المهارات التي يثبتها الكود المكتوب.',
      badge: 'الخيار المقترح',
      isFeatured: true,
      route: ROUTES.GITHUB_CONNECT
    },
    {
      id: 'challenge',
      icon: <Swords size={22} />,
      title: 'حلّ تحدياً عملياً',
      desc: 'التحديات العملية أقوى دليل في قُدرة، وتمنحك وزناً بنسبة 40% من درجة القدرة المعتمدة.',
      route: '/challenges/practice'
    },
    {
      id: 'profile',
      icon: <UserCheck size={22} />,
      title: 'استعراض ملفي وجواز القدرات',
      desc: 'استعراض ملفك الشامل، وأدلتك البرمجية الموثقة، والخطوة العملية التالية المقترحة.',
      route: ROUTES.MASTER_PROFILE
    }
  ];

  const options = role === 'c' ? companyOptions : talentOptions;

  return (
    <div className={styles.container} dir="rtl">
      <div className={styles.card}>
        <span className={styles.stepTag} aria-current="step">الخطوة 3 من 3 • تحديد مسار البداية</span>

        <div>
          <h1 className={styles.title}>ما هي خطوتك التالية في قُدرة؟</h1>
          <p className={styles.description}>
            اختر كيف تفضل البدء اليوم. يمكنك دائماً الوصول لجميع الخيارات والأدوات لاحقاً من قائمتك الرئيسية.
          </p>
        </div>

        <div className={styles.optionsList} role="list" aria-label="خيارات البداية">
          {options.map(opt => (
            <button
              key={opt.id}
              className={`${styles.optionCard} ${opt.isFeatured ? styles.featured : ''}`}
              onClick={() => navigate(opt.route)}
              aria-label={`اختيار: ${opt.title}`}
            >
              <div className={styles.iconBox}>{opt.icon}</div>
              <div className={styles.textGroup}>
                <h3 className={styles.optTitle}>
                  <span>{opt.title}</span>
                  {opt.badge && <Badge variant="proof">{opt.badge}</Badge>}
                </h3>
                <p className={styles.optDesc}>{opt.desc}</p>
              </div>
              <ArrowLeft size={18} color="var(--ink-3)" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FirstIntentPage;
