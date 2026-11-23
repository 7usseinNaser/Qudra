import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { LedgerSection, LedgerList, LedgerRow, StatStrip } from '../../../components/patterns/Ledger';
import { Badge } from '../../../components/ui/Badge';
import styles from './M18DetailsPage.module.css';

interface CompanyDetail {
  id: string;
  name: string;
  description: string;
  industry: string;
  size: string;
  location: string;
  website: string;
  verified: boolean;
  foundedYear: number;
  employeeCount: number;
  openRoles: number;
  totalCandidates: number;
  matchRate: number;
}

const companyDetail: CompanyDetail = {
  id: 'comp_01',
  name: 'شركة المنارة التقنية',
  description: 'نبني حلولاً تقنية تخدم قطاع التعليم والتدريب، مع تركيز على الذكاء الاصطناعي وتحليل البيانات. فريقنا يضم كفاءات هندسية وبحثية متخصصة في حل المشكلات المعقدة بالأدلة العملية.',
  industry: 'تقنية التعليم والتدريب',
  size: '51-200 موظف',
  location: 'الرياض، المملكة العربية السعودية',
  website: 'https://manara-tech.example.com',
  verified: true,
  foundedYear: 2020,
  employeeCount: 127,
  openRoles: 6,
  totalCandidates: 342,
  matchRate: 87,
};

const teamMembers = [
  { id: 'tm1', name: 'أحمد السعيد', role: 'المدير التقني', avatar: 'أ', verified: true },
  { id: 'tm2', name: 'منى القحطاني', role: 'قائدة فريق استقطاب الكفاءات', avatar: 'م', verified: true },
  { id: 'tm3', name: 'يوسف الدوسري', role: 'كبير مهندسي الحلول', avatar: 'ي', verified: false },
  { id: 'tm4', name: 'ليلى الحربي', role: 'مديرة منتج', avatar: 'ل', verified: true },
];

const recentProblems = [
  { id: 'p1', title: 'نظام توصيات ذكي للمسارات التعليمية', status: 'active', candidates: 45 },
  { id: 'p2', title: 'تحسين خوارزمية مطابقة المهارات', status: 'active', candidates: 32 },
  { id: 'p3', title: 'بنية تحتية قابلة للتوسع للوحة التحكم', status: 'draft', candidates: 0 },
];

export function M18DetailsPage() {
  const navigate = useNavigate();

  // 3 إحصائيات مدمجة بحد أقصى وفق قواعد PageKit
  const compactStats = [
    {
      label: 'معدل مطابقة الكفاءات',
      value: `${companyDetail.matchRate}%`,
      hint: 'توافق الأدلة الموثقة مع المتطلبات',
      emphasis: true,
    },
    {
      label: 'إجمالي المرشحين',
      value: companyDetail.totalCandidates,
      hint: `${companyDetail.employeeCount} موظف حالي بالمنشأة`,
    },
    {
      label: 'الوظائف المفتوحة',
      value: companyDetail.openRoles,
      hint: 'شواغر تقنية نشطة',
    },
  ];

  return (
    <main id="main" className={styles.page} tabIndex={-1} dir="rtl">
      {/* ═══ الرأس الموحد مع زر الرجوع ═══ */}
      <PageHeader
        title={companyDetail.name}
        eyebrow="ملف المنشأة والاعتماد"
        description={`${companyDetail.industry} • ${companyDetail.size} • ${companyDetail.location}`}
        back={{
          label: 'العودة لمساحة العمل',
          onClick: () => navigate(ROUTES.M18_OVERVIEW),
        }}
        actions={
          <>
            <button
              type="button"
              className="btn dark"
              onClick={() => navigate(ROUTES.FIND_TALENT)}
            >
              بحث عن مواهب
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => navigate(ROUTES.JOB_DEFINITION)}
            >
              نشر وظيفة
            </button>
          </>
        }
      />

      {/* ═══ شريط الإحصائيات المختصر ═══ */}
      <StatStrip stats={compactStats} label="إحصائيات المنشأة" />

      {/* ═══ تخطيط المحتوى ═══ */}
      <div className={styles.split}>
        <div className={styles.mainCol}>
          {/* نبذة عن المنشأة */}
          <section className={styles.aboutCard} aria-labelledby="about-heading">
            <h2 id="about-heading" className={styles.aboutTitle}>عن المنشأة</h2>
            <p className={styles.aboutDesc}>{companyDetail.description}</p>
            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>سنة التأسيس</span>
                <span className={styles.infoValue}>{companyDetail.foundedYear}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>الموقع الإلكتروني</span>
                <a
                  href={companyDetail.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.infoValue}
                >
                  {companyDetail.website.replace('https://', '')}
                </a>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>حالة الاعتماد</span>
                <Badge variant={companyDetail.verified ? 'proof' : 'gap'}>
                  {companyDetail.verified ? 'موثّقة في سجل قُدرة' : 'قيد المراجعة'}
                </Badge>
              </div>
            </div>
          </section>

          {/* المشكلات التقنية */}
          <LedgerSection
            title="المشكلات التقنية الحديثة"
            count={recentProblems.length}
            action={
              <button
                type="button"
                className="btn ghost sm"
                onClick={() => navigate(ROUTES.PROBLEM_CREATION)}
              >
                + إنشاء مشكلة
              </button>
            }
          >
            <LedgerList label="سجل المشكلات التقنية">
              {recentProblems.map((p) => (
                <LedgerRow
                  key={p.id}
                  primary={p.title}
                  secondary={p.candidates > 0 ? `${p.candidates} مرشحاً تم فحصهم` : 'بانتظار استقبال أول دليل إثبات'}
                  trailing={
                    <Badge variant={p.status === 'active' ? 'proof' : p.status === 'draft' ? 'neutral' : 'gap'}>
                      {p.status === 'active' ? 'نشط' : p.status === 'draft' ? 'مسودة' : 'مغلق'}
                    </Badge>
                  }
                  onSelect={() => navigate(ROUTES.M18_RESULTS)}
                  selectLabel={`عرض نتائج ${p.title}`}
                />
              ))}
            </LedgerList>
          </LedgerSection>
        </div>

        <div className={styles.sideCol}>
          {/* فريق العمل المسؤول */}
          <LedgerSection title="فريق العمل المعتمد" count={teamMembers.length}>
            <LedgerList label="قائمة مسؤولي التوظيف والتقييم">
              {teamMembers.map((m) => (
                <LedgerRow
                  key={m.id}
                  leading={<div className={styles.memberAvatar} aria-hidden="true">{m.avatar}</div>}
                  primary={m.name}
                  secondary={m.role}
                  trailing={m.verified ? <Badge variant="proof">موثّق</Badge> : undefined}
                />
              ))}
            </LedgerList>
          </LedgerSection>
        </div>
      </div>
    </main>
  );
}

export default M18DetailsPage;
