import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, Link2, Lock, Mail, UserRound, Users } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { PageHeader } from '../../../components/patterns/PageHeader';
import k from '../../../components/patterns/PageKit.module.css';
import styles from './M26CreatePage.module.css';

interface ConfigOption {
  icon: typeof UserRound;
  title: string;
  desc: string;
  route: string;
}

const OPTIONS: ConfigOption[] = [
  {
    icon: UserRound,
    title: 'تعديل الملف الشخصي',
    desc: 'تحديث الاسم، الصورة، النبذة المهنية، ومعلومات الاتصال الموثوقة.',
    route: ROUTES.PROFILE_EDIT,
  },
  {
    icon: Lock,
    title: 'الخصوصية وإدارة الأذونات',
    desc: 'إدارة ظهور ملفك، مفاتيح الأذونات، وتصدير أو سحب بياناتك.',
    route: ROUTES.M25_OVERVIEW,
  },
  {
    icon: Bell,
    title: 'تفضيلات الإشعارات',
    desc: 'تخصيص قنوات التنبيه للدعوات، والتحديات، والملخص الأسبوعي.',
    route: ROUTES.NOTIFICATIONS,
  },
  {
    icon: Link2,
    title: 'ربط حساب متصل',
    desc: 'ربط مصادر الأدلة مثل حساب GitHub لاستيراد وتوثيق الإنجازات.',
    route: ROUTES.CONNECTED_ACCOUNTS,
  },
  {
    icon: Mail,
    title: 'تفضيلات التواصل',
    desc: 'إدارة النشرات البريدية وقنوات التواصل مع أصحاب المشكلات.',
    route: ROUTES.COMM_SETTINGS,
  },
  {
    icon: Users,
    title: 'دعوة عضو فريق',
    desc: 'إضافة أعضاء جدد لمساحة عمل شركتك وتعيين الأدوار والصلاحيات.',
    route: ROUTES.ORG_MEMBERS,
  },
];

export function M26CreatePage() {
  const navigate = useNavigate();

  return (
    <main id="main" className={k.page} dir="rtl" tabIndex={-1}>
      <PageHeader
        eyebrow="الإعدادات"
        title="إضافة وتخصيص إعداد جديد"
        description="اختر القسم الذي تريد تخصيصه أو ترقيته في مساحة عملك."
        back={{ label: 'الإعدادات والفوترة', onClick: () => navigate(ROUTES.M26_OVERVIEW) }}
      />

      <div className={styles.grid}>
        {OPTIONS.map((opt) => {
          const Icon = opt.icon;
          return (
            <article
              key={opt.title}
              className={styles.itemCard}
              onClick={() => navigate(opt.route)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  navigate(opt.route);
                }
              }}
            >
              <div className={styles.itemIcon} aria-hidden="true">
                <Icon size={22} />
              </div>
              <h2 className={styles.itemTitle}>{opt.title}</h2>
              <p className={styles.itemDesc}>{opt.desc}</p>
              <span className={styles.itemLink}>
                تخصيص الآن <ArrowLeft size={14} aria-hidden="true" />
              </span>
            </article>
          );
        })}
      </div>
    </main>
  );
}

export default M26CreatePage;
