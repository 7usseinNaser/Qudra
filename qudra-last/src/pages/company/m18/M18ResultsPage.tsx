import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { StatStrip } from '../../../components/patterns/Ledger';
import { Badge } from '../../../components/ui/Badge';
import styles from './M18ResultsPage.module.css';

interface MatchResult {
  id: string;
  name: string;
  title: string;
  matchScore: number;
  status: 'READY' | 'NEAR' | 'FAR';
  verifiedSkills: string[];
  gapSkills: string[];
  avatar: string;
}

const results: MatchResult[] = [
  {
    id: 'c1',
    name: 'سارة المطيري',
    title: 'مهندسة برمجيات أول — Backend',
    matchScore: 94,
    status: 'READY',
    verifiedSkills: ['FastAPI', 'PostgreSQL', 'Docker', 'Microservices'],
    gapSkills: [],
    avatar: 'س',
  },
  {
    id: 'c2',
    name: 'خالد العتيبي',
    title: 'مطور واجهات ونظم — Full-Stack',
    matchScore: 87,
    status: 'NEAR',
    verifiedSkills: ['React', 'TypeScript', 'Node.js'],
    gapSkills: ['PostgreSQL المتقدم'],
    avatar: 'خ',
  },
  {
    id: 'c3',
    name: 'نورة القحطاني',
    title: 'مهندسة بنية تحتية — DevOps',
    matchScore: 82,
    status: 'NEAR',
    verifiedSkills: ['Docker', 'Kubernetes', 'CI/CD', 'AWS'],
    gapSkills: ['FastAPI'],
    avatar: 'ن',
  },
  {
    id: 'c4',
    name: 'فهد الدوسري',
    title: 'مهندس أمن سيبراني',
    matchScore: 76,
    status: 'FAR',
    verifiedSkills: ['تدقيق الأمان البرمجي', 'اختبار الاختراق'],
    gapSkills: ['FastAPI', 'PostgreSQL'],
    avatar: 'ف',
  },
  {
    id: 'c5',
    name: 'ريم الشمري',
    title: 'مصممة واجهات وتجربة المستخدم',
    matchScore: 71,
    status: 'FAR',
    verifiedSkills: ['أبحاث المستخدمين', 'Figma', 'نظم التصميم'],
    gapSkills: ['FastAPI', 'PostgreSQL', 'Docker'],
    avatar: 'ر',
  },
];

const statusConfig: Record<MatchResult['status'], { label: string; variant: 'proof' | 'gap' | 'neutral' }> = {
  READY: { label: 'جاهز فوراً', variant: 'proof' },
  NEAR: { label: 'قريب من الجاهزية', variant: 'gap' },
  FAR: { label: 'يحتاج تطويراً', variant: 'neutral' },
};

export function M18ResultsPage() {
  const navigate = useNavigate();

  const readyCount = results.filter((r) => r.status === 'READY').length;
  const nearCount = results.filter((r) => r.status === 'NEAR').length;
  const avgScore = Math.round(results.reduce((a, b) => a + b.matchScore, 0) / results.length);

  // 3 إحصائيات مدمجة بحد أقصى وفق قواعد PageKit
  const compactStats = [
    {
      label: 'جاهزون فوراً بالأدلة',
      value: readyCount,
      hint: 'استوفوا كافة القدرات المطلوبة',
      emphasis: true,
    },
    {
      label: 'قريبون من الجاهزية',
      value: nearCount,
      hint: 'فجوة مهارية واحدة يمكن تغطيتها',
    },
    {
      label: 'متوسط درجة المطابقة',
      value: `${avgScore}%`,
      hint: `من بين ${results.length} مرشحين مفحوصين`,
    },
  ];

  return (
    <main id="main" className={styles.page} tabIndex={-1} dir="rtl">
      {/* ═══ الرأس القياسي مع زر الرجوع ═══ */}
      <PageHeader
        title="نتائج مطابقة الكفاءات"
        eyebrow="فحص الأدلة الموثقة"
        description={`تم العثور على ${results.length} مرشحين تتوافق أدلتهم مع متطلبات المشكلة التقنية.`}
        back={{
          label: 'العودة لمساحة العمل',
          onClick: () => navigate(ROUTES.M18_OVERVIEW),
        }}
        actions={
          <button
            type="button"
            className="btn dark"
            onClick={() => navigate(ROUTES.FIND_TALENT)}
          >
            بحث متقدم في الكفاءات
          </button>
        }
      />

      {/* ═══ شريط الإحصائيات المختصر ═══ */}
      <StatStrip stats={compactStats} label="ملخص نتائج المطابقة" />

      {/* ═══ قائمة المرشحين المطابقين ═══ */}
      <div className={styles.resultsList} role="region" aria-label="قائمة المرشحين المطابقين">
        {results.map((candidate) => (
          <article key={candidate.id} className={styles.candidateCard}>
            <div className={styles.candidateHeader}>
              <div className={styles.candidateIdentity}>
                <div className={styles.avatar} aria-hidden="true">{candidate.avatar}</div>
                <div className={styles.candidateInfo}>
                  <h2 className={styles.candidateName}>{candidate.name}</h2>
                  <p className={styles.candidateTitle}>{candidate.title}</p>
                </div>
              </div>
              <div className={styles.scoreBadgeGroup}>
                <span className={styles.matchScore}>{candidate.matchScore}%</span>
                <Badge variant={statusConfig[candidate.status].variant}>
                  {statusConfig[candidate.status].label}
                </Badge>
              </div>
            </div>

            {/* القدرات المُثبتة والفجوات */}
            <div className={styles.skillsContainer}>
              <div className={styles.skillGroup}>
                <span className={styles.skillGroupLabel}>مُثبتة:</span>
                <div className={styles.tags}>
                  {candidate.verifiedSkills.map((skill, idx) => (
                    <Badge key={idx} variant="proof">{skill}</Badge>
                  ))}
                </div>
              </div>
              {candidate.gapSkills.length > 0 && (
                <div className={styles.skillGroup}>
                  <span className={styles.skillGroupLabel}>فجوات:</span>
                  <div className={styles.tags}>
                    {candidate.gapSkills.map((skill, idx) => (
                      <Badge key={idx} variant="gap">{skill}</Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* الإجراءات */}
            <div className={styles.candidateActions}>
              <button
                type="button"
                className="btn ghost sm"
                onClick={() => navigate(`${ROUTES.CANDIDATE_DETAIL}/${candidate.id}`)}
              >
                عرض ملف الكفاءة
              </button>
              <button
                type="button"
                className="btn ghost sm"
                onClick={() => navigate(ROUTES.M19_OVERVIEW)}
              >
                إضافة للمسار
              </button>
              <button
                type="button"
                className="btn dark sm"
              >
                دعوة لتحدي برمجي
              </button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

export default M18ResultsPage;
