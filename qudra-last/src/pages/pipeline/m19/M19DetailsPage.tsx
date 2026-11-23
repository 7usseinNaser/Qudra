import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { LedgerSection, LedgerList, LedgerRow } from '../../../components/patterns/Ledger';
import { Badge } from '../../../components/ui/Badge';
import styles from './M19DetailsPage.module.css';

interface PipelineCandidateDetail {
  id: string;
  name: string;
  title: string;
  email: string;
  phone: string;
  stage: string;
  matchScore: number;
  avatar: string;
  skills: { name: string; verified: boolean }[];
  timeline: { date: string; event: string; stage: string }[];
  notes: string;
}

const candidate: PipelineCandidateDetail = {
  id: 'c1',
  name: 'سارة المطيري',
  title: 'مهندسة برمجيات أول — Backend',
  email: 'sara.mutairi@example.com',
  phone: '+966 50 123 4567',
  stage: 'offer',
  matchScore: 94,
  avatar: 'س',
  skills: [
    { name: 'FastAPI', verified: true },
    { name: 'PostgreSQL', verified: true },
    { name: 'Docker', verified: true },
    { name: 'Microservices', verified: true },
    { name: 'Kubernetes', verified: false },
  ],
  timeline: [
    { date: '2026-09-10', event: 'تم استقطاب المرشحة وإضافتها للمسار', stage: 'sourced' },
    { date: '2026-09-12', event: 'اجتازت الفرز الأولي ومراجعة السيرة المهارية', stage: 'screening' },
    { date: '2026-09-15', event: 'اجتازت التقييم التقني البرمجي بنجاح', stage: 'technical' },
    { date: '2026-09-18', event: 'أكملت المقابلة التقنية مع الفريق الفني', stage: 'interview' },
    { date: '2026-09-20', event: 'تم إعداد وتقديم العرض الوظيفي', stage: 'offer' },
  ],
  notes: 'مرشحة متميزة تملك إثباتات خبرة كود موثقة في بيئات الإنتاج الحقيقية. جاهزة للانضمام والبدء الفوري.',
};

const stages = [
  { id: 'sourced', name: 'استقطاب' },
  { id: 'screening', name: 'فرز أولي' },
  { id: 'technical', name: 'تقييم تقني' },
  { id: 'interview', name: 'مقابلة' },
  { id: 'offer', name: 'تقديم عرض' },
  { id: 'hired', name: 'تم التعيين' },
];

const statusConfig: Record<string, { label: string; variant: 'proof' | 'gap' | 'neutral' }> = {
  sourced: { label: 'استقطاب', variant: 'neutral' },
  screening: { label: 'فرز أولي', variant: 'gap' },
  technical: { label: 'تقييم تقني', variant: 'proof' },
  interview: { label: 'مقابلة فنية', variant: 'proof' },
  offer: { label: 'عرض وظيفي', variant: 'proof' },
  hired: { label: 'تم التعيين', variant: 'proof' },
};

export function M19DetailsPage() {
  const navigate = useNavigate();
  const currentStageIndex = stages.findIndex((s) => s.id === candidate.stage);

  return (
    <main id="main" className={styles.page} tabIndex={-1} dir="rtl">
      {/* ═══ الرأس الموحد مع زر الرجوع ═══ */}
      <PageHeader
        title={candidate.name}
        eyebrow="ملف المرشح في مسار التوظيف"
        description={`${candidate.title} • تطابق موثق بالأدلة`}
        back={{
          label: 'العودة لمسار التوظيف',
          onClick: () => navigate(ROUTES.M19_OVERVIEW),
        }}
        actions={
          <button
            type="button"
            className="btn dark"
            onClick={() => navigate(`${ROUTES.CANDIDATE_DETAIL}/${candidate.id}`)}
          >
            عرض الملف الكامل بالأدلة
          </button>
        }
      />

      <div className={styles.split}>
        <div className={styles.mainCol}>
          {/* بطاقة الملف الأساسي وتدفق المراحل */}
          <section className={styles.profileCard} aria-label="بيانات المرشح والمرحلة الحالية">
            <div className={styles.profileTop}>
              <div className={styles.identity}>
                <div className={styles.avatar} aria-hidden="true">{candidate.avatar}</div>
                <div className={styles.nameBlock}>
                  <h2 className={styles.candidateName}>{candidate.name}</h2>
                  <p className={styles.candidateTitle}>{candidate.title}</p>
                </div>
              </div>
              <span className={styles.matchBadge}>{candidate.matchScore}% تطابق</span>
            </div>

            {/* مؤشر تدفق المراحل (Process Stepper) */}
            <div className={styles.stageStepper} role="list" aria-label="مراحل المسار">
              {stages.map((stg, idx) => {
                const isCompleted = idx < currentStageIndex;
                const isCurrent = idx === currentStageIndex;
                return (
                  <div
                    key={stg.id}
                    className={`${styles.stepItem} ${isCompleted ? styles.stepCompleted : ''} ${isCurrent ? styles.stepCurrent : ''}`}
                    role="listitem"
                  >
                    <span className={styles.stepDot} aria-hidden="true" />
                    <span>{stg.name}</span>
                  </div>
                );
              })}
            </div>

            {/* معلومات الاتصال */}
            <div className={styles.contactRow}>
              <div className={styles.contactItem}>
                <span className={styles.contactLabel}>البريد:</span>
                <a href={`mailto:${candidate.email}`} className={styles.contactValue}>{candidate.email}</a>
              </div>
              <div className={styles.contactItem}>
                <span className={styles.contactLabel}>الهاتف:</span>
                <a href={`tel:${candidate.phone}`} className={styles.contactValue} dir="ltr">{candidate.phone}</a>
              </div>
            </div>
          </section>

          {/* القدرات والمهارات */}
          <LedgerSection title="القدرات والمهارات المفحوصة" count={candidate.skills.length}>
            <div style={{ padding: 'var(--s-3) 0' }}>
              <div className={styles.tags}>
                {candidate.skills.map((skill, idx) => (
                  <Badge key={idx} variant={skill.verified ? 'proof' : 'gap'}>
                    {skill.verified ? `✓ ${skill.name}` : `قيد الإثبات: ${skill.name}`}
                  </Badge>
                ))}
              </div>
            </div>
          </LedgerSection>

          {/* الملاحظات الفنية */}
          <section className={styles.notesCard} aria-labelledby="notes-title">
            <h2 id="notes-title" className={styles.notesTitle}>ملاحظات لجنة التقييم</h2>
            <p className={styles.notesBody}>{candidate.notes}</p>
          </section>

          {/* الجدول الزمني وسجل الأحداث */}
          <LedgerSection title="الجدول الزمني وسجل المسار" count={candidate.timeline.length}>
            <LedgerList label="سجل حركة المرشح بالمسار">
              {candidate.timeline.slice().reverse().map((item, idx) => (
                <LedgerRow
                  key={idx}
                  primary={item.event}
                  secondary={item.date}
                  trailing={<Badge variant="neutral">{statusConfig[item.stage]?.label ?? item.stage}</Badge>}
                />
              ))}
            </LedgerList>
          </LedgerSection>
        </div>

        <div className={styles.sideCol}>
          {/* إجراءات المرحلة الحالية */}
          <section className={styles.sideActionCard} aria-labelledby="stage-action-title">
            <h2 id="stage-action-title" className={styles.sideActionTitle}>المرحلة الحالية</h2>
            <Badge variant={statusConfig[candidate.stage].variant}>
              {statusConfig[candidate.stage].label}
            </Badge>

            <div className={styles.btnStack}>
              <button type="button" className="btn dark">
                إرسال العرض الوظيفي
              </button>
              <button type="button" className="btn ghost">
                تغيير مرحلة المرشح
              </button>
              <button
                type="button"
                className="btn ghost"
                onClick={() => navigate(`${ROUTES.CANDIDATE_DETAIL}/${candidate.id}`)}
              >
                عرض الملف الكامل بالأدلة
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default M19DetailsPage;
