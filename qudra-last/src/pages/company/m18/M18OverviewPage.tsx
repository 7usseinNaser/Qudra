import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { LedgerSection, LedgerList, LedgerRow, StatStrip } from '../../../components/patterns/Ledger';
import { Badge } from '../../../components/ui/Badge';
import styles from './M18OverviewPage.module.css';

interface OpenRole {
  id: string;
  title: string;
  applicants: number;
  status: 'active' | 'draft' | 'closed';
}

interface ActivityItem {
  id: string;
  text: string;
  time: string;
}

interface SavedCandidate {
  id: string;
  name: string;
  title: string;
  matchScore: number;
}

export function M18OverviewPage() {
  const navigate = useNavigate();
  const [orgName] = useState('شركة المنارة التقنية');
  const [isVerified] = useState(true);

  const openRoles: OpenRole[] = [
    { id: 'role_01', title: 'مهندسة برمجيات أول — Backend', applicants: 12, status: 'active' },
    { id: 'role_02', title: 'مطورة واجهات أمامية — React', applicants: 8, status: 'active' },
    { id: 'role_03', title: 'قائد فريق منتج', applicants: 0, status: 'draft' },
    { id: 'role_04', title: 'مهندس DevOps', applicants: 23, status: 'closed' },
    { id: 'role_05', title: 'مصممة UX أول', applicants: 5, status: 'active' },
    { id: 'role_06', title: 'محلل بيانات', applicants: 15, status: 'active' },
  ];

  const problems = [
    { id: 'p1', title: 'تحسين أداء منصة البحث', status: 'active' },
    { id: 'p2', title: 'بناء نظام توصيات ذكي', status: 'active' },
    { id: 'p3', title: 'إعادة تصميم بنية الـ API', status: 'draft' },
    { id: 'p4', title: 'تطبيق لوحة تحكم تحليلية', status: 'active' },
  ];

  const candidateActivity: ActivityItem[] = [
    { id: 'a1', text: 'سارة المطيري أكملت تحدي FastAPI بنجاح', time: 'قبل ساعتين' },
    { id: 'a2', text: 'خالد العتيبي قدّم دليل خبرة جديد عبر GitHub', time: 'قبل 5 ساعات' },
    { id: 'a3', text: 'نورة القحطاني قبلت دعوة التحدي البرمجي', time: 'أمس' },
    { id: 'a4', text: 'فهد الدوسري حدّث سجل قدراته المُثبتة', time: 'أمس' },
    { id: 'a5', text: 'ريم الشمري أكملت التقييم العملي المباشر', time: 'قبل يومين' },
  ];

  const savedCandidates: SavedCandidate[] = [
    { id: 'c1', name: 'سارة المطيري', title: 'مهندسة Backend', matchScore: 91 },
    { id: 'c2', name: 'خالد العتيبي', title: 'مطور Full-Stack', matchScore: 86 },
    { id: 'c3', name: 'نورة القحطاني', title: 'مهندسة DevOps', matchScore: 82 },
    { id: 'c4', name: 'فهد الدوسري', title: 'مهندس أمن سيبراني', matchScore: 78 },
    { id: 'c5', name: 'ريم الشمري', title: 'مصممة UX', matchScore: 75 },
  ];

  const teamActivity: ActivityItem[] = [
    { id: 't1', text: 'أحمد نشر فرصة وظيفية: مطور تطبيقات هاتف', time: 'قبل ساعة' },
    { id: 't2', text: 'منى أرسلت 3 دعوات تحدٍّ لمرشحي الذكاء الاصطناعي', time: 'قبل 3 ساعات' },
    { id: 't3', text: 'يوسف أتمّ إغلاق وظيفة مهندس DevOps', time: 'أمس' },
    { id: 't4', text: 'ليلى صاغت متطلبات مشكلة نظام التوصيات', time: 'أمس' },
    { id: 't5', text: 'عمر أضاف 5 كفاءات إلى قائمة المرشحين المحفوظين', time: 'قبل يومين' },
  ];

  const statusLabel: Record<string, string> = { active: 'نشط', draft: 'مسودة', closed: 'مغلق' };
  const statusVariant: Record<string, 'proof' | 'gap' | 'neutral'> = { active: 'proof', draft: 'neutral', closed: 'gap' };

  const activeProblemsCount = problems.filter((p) => p.status === 'active').length;
  const activeRolesCount = openRoles.filter((r) => r.status === 'active').length;
  const totalApplicants = openRoles.reduce((sum, r) => sum + r.applicants, 0);

  // 3 إحصائيات مدمجة بحد أقصى وفق قواعد PageKit
  const compactStats = [
    {
      label: 'المشكلات التقنية النشطة',
      value: activeProblemsCount,
      hint: `من أصل ${problems.length} مسجلة`,
      emphasis: true,
    },
    {
      label: 'المرشحون المحفوظون',
      value: savedCandidates.length,
      hint: 'أعلى تطابق 91%',
    },
    {
      label: 'الوظائف المفتوحة',
      value: activeRolesCount,
      hint: `${totalApplicants} متقدم مسجل`,
    },
  ];

  return (
    <main id="main" className={styles.page} tabIndex={-1} dir="rtl">
      {/* ═══ الرأس القياسي (H1 واحد) ═══ */}
      <PageHeader
        title={orgName}
        eyebrow="مساحة عمل المنشأة"
        description={
          isVerified ? (
            <span className={styles.verifiedBadge}>✓ جهة عمل موثّقة في سجل قُدرة</span>
          ) : (
            'جهة عمل قيد استكمال التحقق'
          )
        }
        leading={<div className={styles.avatar} aria-hidden="true">{orgName.charAt(0)}</div>}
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
            <button
              type="button"
              className="btn ghost"
              onClick={() => navigate(ROUTES.M18_DETAILS)}
            >
              بيانات المنشأة
            </button>
          </>
        }
      />

      {/* ═══ شريط الإحصائيات (بحد أقصى 3 قيم مختصرة) ═══ */}
      <StatStrip stats={compactStats} label="ملخص مؤشرات المنشأة" />

      {/* ═══ بطاقة الإجراء التالي الموصى به (السطح القوي الوحيد) ═══ */}
      <section className={styles.nextAction} aria-label="الإجراء التالي الموصى به">
        <div className={styles.nextActionText}>
          <span className={styles.nextActionLabel}>الإجراء التالي الموصى به</span>
          <h2 className={styles.nextActionTitle}>مراجعة تسليم تحدي FastAPI للمرشحة سارة المطيري</h2>
          <p className={styles.nextActionDesc}>
            أكملت سارة التحدي البرمجي بنجاح لمشكلة «تحسين أداء منصة البحث» بنسبة تطابق 91% مع أدلة إثبات جاهزة للتدقيق.
          </p>
        </div>
        <button
          type="button"
          className="btn"
          onClick={() => navigate(ROUTES.M18_RESULTS)}
        >
          عرض تفاصيل المطابقة
        </button>
      </section>

      {/* ═══ التخطيط المنقسم: سجل المشكلات والوظائف + النشاط والمرشحين ═══ */}
      <div className={styles.split}>
        <div className={styles.mainCol}>
          {/* سجل المشكلات */}
          <LedgerSection
            title="المشكلات التقنية المطروحة"
            count={activeProblemsCount}
            action={
              <button
                type="button"
                className={styles.sectionActionBtn}
                onClick={() => navigate(ROUTES.PROBLEM_CREATION)}
              >
                + إنشاء مشكلة
              </button>
            }
          >
            <LedgerList label="قائمة المشكلات">
              {problems.map((p) => (
                <LedgerRow
                  key={p.id}
                  primary={p.title}
                  secondary={p.status === 'active' ? 'قيد مطابقة الكفاءات واستقبال الحلول الموثقة' : 'مسودة غير منشورة بعد'}
                  trailing={
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Badge variant={statusVariant[p.status]}>{statusLabel[p.status]}</Badge>
                      <button
                        type="button"
                        className={styles.rowAction}
                        onClick={() => navigate(ROUTES.M18_RESULTS)}
                      >
                        النتائج
                      </button>
                    </div>
                  }
                />
              ))}
            </LedgerList>
            <button
              type="button"
              className={`btn ghost ${styles.footerAction}`}
              onClick={() => navigate(ROUTES.PROBLEM_CREATION)}
            >
              إنشاء مشكلة تقنية جديدة
            </button>
          </LedgerSection>

          {/* سجل الوظائف */}
          <LedgerSection
            title="الوظائف المفتوحة"
            count={activeRolesCount}
            action={
              <button
                type="button"
                className={styles.sectionActionBtn}
                onClick={() => navigate(ROUTES.JOB_DEFINITION)}
              >
                + إضافة وظيفة
              </button>
            }
          >
            <LedgerList label="قائمة الوظائف المفتوحة">
              {openRoles.map((role) => (
                <LedgerRow
                  key={role.id}
                  primary={role.title}
                  secondary={`${role.applicants} متقدم مسجل بالمنصة`}
                  trailing={<Badge variant={statusVariant[role.status]}>{statusLabel[role.status]}</Badge>}
                />
              ))}
            </LedgerList>
          </LedgerSection>
        </div>

        <div className={styles.sideCol}>
          {/* المرشحون المحفوظون */}
          <LedgerSection
            title="المرشحون المحفوظون"
            count={savedCandidates.length}
            action={
              <button
                type="button"
                className={styles.sectionActionBtn}
                onClick={() => navigate(ROUTES.FIND_TALENT)}
              >
                بحث
              </button>
            }
          >
            <LedgerList label="قائمة المرشحين المحفوظين">
              {savedCandidates.map((c) => (
                <LedgerRow
                  key={c.id}
                  primary={c.name}
                  secondary={c.title}
                  trailing={<Badge variant="proof">{c.matchScore}% تطابق</Badge>}
                  onSelect={() => navigate(ROUTES.M18_RESULTS)}
                  selectLabel={`عرض ملف ${c.name}`}
                />
              ))}
            </LedgerList>
          </LedgerSection>

          {/* نشاط المرشحين */}
          <LedgerSection title="نشاط المرشحين الأخير">
            <LedgerList label="سجل نشاط المرشحين">
              {candidateActivity.map((a) => (
                <LedgerRow
                  key={a.id}
                  primary={a.text}
                  secondary={a.time}
                />
              ))}
            </LedgerList>
          </LedgerSection>

          {/* نشاط الفريق */}
          <LedgerSection title="نشاط فريق المنشأة">
            <LedgerList label="سجل نشاط الفريق">
              {teamActivity.map((t) => (
                <LedgerRow
                  key={t.id}
                  primary={t.text}
                  secondary={t.time}
                />
              ))}
            </LedgerList>
          </LedgerSection>
        </div>
      </div>
    </main>
  );
}

export default M18OverviewPage;
