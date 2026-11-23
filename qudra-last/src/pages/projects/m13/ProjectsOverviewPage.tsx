import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, ExternalLink, GitBranch, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../../../components/patterns/PageHeader';
import styles from './ProjectsPortfolio.module.css';

interface ProjectItem {
  id: string;
  title: string;
  role: string;
  description: string;
  repoUrl: string;
  liveUrl?: string;
  techStack: string[];
  verificationTier: 'TIER_1' | 'TIER_2' | 'TIER_3';
  evidenceStatus: 'UNDER_REVIEW' | 'VERIFIED' | 'CLAIMED';
  evidenceCount: number;
}

const SAMPLE_PROJECTS: ProjectItem[] = [
  {
    id: 'prj-01',
    title: 'نظام إدارة التدفقات المالية عالي الموثوقية (FinStream)',
    role: 'معماري برمجيات متكامل رئيسي',
    description: 'بنية تحتية لمعالجة التحويلات اللحظية واحتساب التسويات البنكية دون أي تفاوت حسابي مع نظام تدقيق شامل.',
    repoUrl: 'https://github.com/qudra/finstream-core',
    liveUrl: 'https://finstream.qudra.io',
    techStack: ['FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    verificationTier: 'TIER_3',
    evidenceStatus: 'VERIFIED',
    evidenceCount: 4,
  },
  {
    id: 'prj-02',
    title: 'محرك توصيات ومطابقة الكفاءات البرمجية بالذكاء الاصطناعي',
    role: 'مهندس ذكاء اصطناعي ونظم خلفية',
    description: 'خوارزمية ذكية لاستخلاص القدرات التقنية من مستودعات GitHub واحتساب المسافات الدلالية بين المتطلبات والمشاريع.',
    repoUrl: 'https://github.com/qudra/ai-skill-matcher',
    techStack: ['Python', 'LangChain', 'pgvector', 'React'],
    verificationTier: 'TIER_2',
    evidenceStatus: 'CLAIMED',
    evidenceCount: 3,
  },
  {
    id: 'prj-03',
    title: 'لوحة تحكم تفاعلية لمراقبة استهلاك الموارد الموزعة',
    role: 'أخصائي واجهات أمامية وتجربة مستخدم',
    description: 'واجهة مستخدم متطورة مبنية بـ React و Motion لمراقبة الخوادم والخدمات المصغرة مع رسوم بيانية فورية.',
    repoUrl: 'https://github.com/qudra/cloud-monitor-ui',
    liveUrl: 'https://cloud-monitor.qudra.io',
    techStack: ['TypeScript', 'React', 'Motion', 'TailwindCSS'],
    verificationTier: 'TIER_1',
    evidenceStatus: 'UNDER_REVIEW',
    evidenceCount: 2,
  },
];

const TIER_LABELS: Record<ProjectItem['verificationTier'], string> = {
  TIER_1: 'المستوى الأول: فحص البيانات',
  TIER_2: 'المستوى الثاني: تدقيق آلي',
  TIER_3: 'المستوى الثالث: مراجعة معتمدة',
};

const STATUS_LABELS: Record<ProjectItem['evidenceStatus'], { text: string; code: 'verified' | 'review' | 'claimed' }> = {
  VERIFIED: { text: 'دليل مثبت وموثّق', code: 'verified' },
  UNDER_REVIEW: { text: 'قيد التدقيق المستقل', code: 'review' },
  CLAIMED: { text: 'مسند ذاتياً بانتظار التحقق', code: 'claimed' },
};

export const ProjectsOverviewPage: React.FC = () => {
  return (
    <div className={styles.container} data-testid="screen-q-0481" dir="rtl">
      <PageHeader
        eyebrow="معرض المشاريع البرمجية"
        title="سجل المشاريع وإثبات الملكية"
        description="المشاريع البرمجية الحقيقية المسندة كأدلة كفاءة مثبتة ومصنفة وفق مستويات التدقيق المستقلة لمنصة قُدرة."
        actions={
          <div style={{ display: 'flex', gap: 'var(--s-2)', alignItems: 'center', flexWrap: 'wrap' }}>
            <Link to="/projects/portfolio/empty" className={styles.ghostBtn} title="معاينة حالة الفراغ">
              حالة الفراغ
            </Link>
            <Link to="/projects/portfolio/error" className={styles.ghostBtn} title="معاينة حالة الخطأ">
              حالة الخطأ
            </Link>
            <Link to="/projects/portfolio/new" className={styles.primaryBtn} data-testid="add-project-btn">
              + توثيق مشروع جديد كدليل
            </Link>
          </div>
        }
      />

      {/* ═══ شريط الإحصائيات الهادئ للسجل ═══ */}
      <section className={styles.statsStrip} aria-label="ملخص إحصائيات المشاريع">
        <div className={styles.statItem}>
          <span className={styles.statLabel}>إجمالي المشاريع في السجل</span>
          <span className={styles.statVal}>3</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>أعلى مستوى تدقيق محقق</span>
          <span className={styles.statVal} data-tone="proof">مراجعة معتمدة</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>أدلة كفاءات برمجية مسندة</span>
          <span className={styles.statVal}>8</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>جاهزية الروابط للفحص</span>
          <span className={styles.statVal} data-tone="proof">100%</span>
        </div>
      </section>

      {/* ═══ قائمة السجل (Ledger Rows) ═══ */}
      <section className={styles.ledgerSection}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>
            قائمة المشاريع الموثقة
            <span className={styles.badgeCount}>3</span>
          </h2>
          <span style={{ fontSize: 'var(--t-small)', color: 'var(--ink-3)' }}>
            مرتبة حسب قوة الإثبات وتاريخ الإسناد
          </span>
        </div>

        <ul className={styles.ledgerList}>
          {SAMPLE_PROJECTS.map((item) => {
            const statusInfo = STATUS_LABELS[item.evidenceStatus];
            return (
              <li key={item.id} className={styles.ledgerRow}>
                <div className={styles.rowMain}>
                  <div className={styles.rowTitleGroup}>
                    <h3 className={styles.rowTitle}>{item.title}</h3>
                    <span className={styles.statusStamp} data-status={statusInfo.code}>
                      {statusInfo.code === 'verified' && <ShieldCheck size={13} aria-hidden="true" />}
                      {statusInfo.code === 'review' && <Clock size={13} aria-hidden="true" />}
                      {statusInfo.text}
                    </span>
                    <span className={styles.tierBadge}>
                      {TIER_LABELS[item.verificationTier]}
                    </span>
                  </div>

                  <div className={styles.rowRole}>
                    الدور الهندسي: <strong>{item.role}</strong>
                  </div>

                  <p className={styles.rowDesc}>{item.description}</p>

                  <div className={styles.rowMeta}>
                    <span style={{ fontSize: 'var(--t-micro)', color: 'var(--ink-3)', fontWeight: 600 }}>
                      أدلة الكفاءة المستخلصة: {item.evidenceCount} قدرات
                    </span>
                    <div className={styles.tagList}>
                      {item.techStack.map((tech) => (
                        <span key={tech} className={styles.tag}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className={styles.rowActions}>
                  <Link
                    to={`/projects/portfolio/${item.id}`}
                    className={styles.ghostBtn}
                    style={{ fontWeight: 700, color: 'var(--ink)' }}
                  >
                    عرض التفاصيل والدليل
                    <ArrowLeft size={14} aria-hidden="true" />
                  </Link>
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.ghostBtn}
                    title="مستودع الكود المصدري"
                  >
                    <GitBranch size={13} aria-hidden="true" />
                    المستودع ↗
                  </a>
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.ghostBtn}
                      title="المعاينة الحية للمشروع"
                    >
                      <ExternalLink size={13} aria-hidden="true" />
                      المعاينة ↗
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
};
