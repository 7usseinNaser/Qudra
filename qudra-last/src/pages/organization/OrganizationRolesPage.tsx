import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import { PageHeader } from '../../components/patterns';
import pageKit from '../../components/patterns/PageKit.module.css';
import styles from './OrganizationRolesPage.module.css';

interface RoleInfo {
  id: string;
  title: string;
  description: string;
  permissions: string[];
  state: 'proven' | 'neutral' | 'gap';
}

const ROLES: RoleInfo[] = [
  {
    id: 'owner',
    title: 'المالك',
    description: 'صلاحيات كاملة وغير مقيدة على مستوى المنظمة وإعداداتها وحوكمتها.',
    state: 'proven',
    permissions: [
      'تعيين وتعديل الأدوار والصلاحيات',
      'إدارة ملف المنظمة والهوية وبيانات الاعتماد',
      'إدارة طلبات التحقق وتوثيق الجهة',
      'إدارة كامل عمليات التوظيف والمشكلات البرمجية وميزانيات العقود',
    ],
  },
  {
    id: 'admin',
    title: 'مدير',
    description: 'إدارة العمليات اليومية وفريق العمل ونشر الفرص والمراجعة.',
    state: 'neutral',
    permissions: [
      'إدارة أعضاء الفريق ودعوتهم',
      'نشر وتحديث الوظائف والتحديات البرمجية',
      'مراجعة المرشحين وتقييم الأدلة وسجلات الإثبات',
    ],
  },
  {
    id: 'manager',
    title: 'مشرف',
    description: 'إشراف مباشر على مشاريع وسير عمل محدد ودعوة الكفاءات.',
    state: 'gap',
    permissions: [
      'إدارة سير عمل ومشاريع تقنية محددة',
      'دعوة المرشحين للتحديات التقييمية',
      'متابعة إنجاز المهام المسندة والتواصل التقني',
    ],
  },
  {
    id: 'member',
    title: 'عضو',
    description: 'وصول مخصص للاطلاع والمشاركة في مهام تقنية محددة.',
    state: 'neutral',
    permissions: [
      'وصول محدود للقراءة والاطلاع على المشاريع',
      'عرض ملفات الوظائف والمشكلات البرمجية',
      'المشاركة في النقاشات الفنية ومراجعات الأداء',
    ],
  },
];

export function OrganizationRolesPage() {
  const navigate = useNavigate();

  return (
    <main id="main" className={pageKit.page} tabIndex={-1} dir="rtl">
      <PageHeader
        back={{ label: 'ملف الشركة', onClick: () => navigate(ROUTES.ORG_PROFILE) }}
        eyebrow="إدارة المنظمة"
        title="الأدوار والصلاحيات"
        description="توزيع المسؤوليات والصلاحيات بين أعضاء فريق الشركة لضمان الحوكمة وسلاسة العمل."
      />

      <div className={pageKit.cols2}>
        {ROLES.map((r) => (
          <section key={r.id} className={pageKit.card} aria-labelledby={`role-${r.id}`}>
            <div className={pageKit.cardHead}>
              <div>
                <h2 id={`role-${r.id}`} className={pageKit.h2}>{r.title}</h2>
                <p className={pageKit.sub}>{r.description}</p>
              </div>
              <span className={pageKit.stamp} data-state={r.state}>
                {r.title}
              </span>
            </div>

            <ul className={styles.permList}>
              {r.permissions.map((p, i) => (
                <li key={i} className={styles.permItem}>
                  <span className={styles.permCheck} aria-hidden="true">✓</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}

export default OrganizationRolesPage;
