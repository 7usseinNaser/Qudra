/**
 * ProjectTasksPage: لوحة مهام المشروع النشط من الداخل (/workspace/m21/:id).
 *
 * تغلق أكبر فجوة موثّقة في مساحة العمل (FRONTEND_HANDOFF.md §9):
 * - لوحة مهام متكاملة مقسمة إلى 4 حالات قياسية: قيد الانتظار / قيد العمل / بانتظار المراجعة / مكتمل.
 * - كل مهمة تفتح لوحة تفاصيل توضح متطلبات الإنجاز والأدلة الناتجة.
 * - إجراء رئيسي واحد: «سلّم العمل» لرفع المخرجات وتحويلها لمسار التحقق والمراجعة.
 */
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { ProofStrip, type ProofSegment } from '../../../components/domain/ProofStrip';
import { StatStrip } from '../../../components/patterns/Ledger';
import { Badge } from '../../../components/ui/Badge';
import { ACTIVE } from '../projectsDemo';
import { hueFor } from '../../../components/domain/problemDemo';
import { ROUTES } from '../../../constants/routes';
import styles from './ProjectTasksPage.module.css';
import {
  Clock,
  Sparkles,
  FileText,
  CheckCircle,
  ExternalLink,
  X,
  Send,
} from 'lucide-react';

export type TaskColumn = 'todo' | 'in_progress' | 'review' | 'done';

export interface ProjectTask {
  id: string;
  title: string;
  description: string;
  column: TaskColumn;
  priority: 'low' | 'medium' | 'high' | 'critical';
  assignee: string;
  assigneeRole: string;
  capability: string;
  due: string;
  deliverableUrl?: string;
  evidenceGain: string;
}

const COLUMN_CONFIG: Record<TaskColumn, { label: string; variant: 'gap' | 'claimed' | 'neutral' | 'proof' }> = {
  todo: { label: 'قيد الانتظار', variant: 'gap' },
  in_progress: { label: 'قيد العمل', variant: 'claimed' },
  review: { label: 'بانتظار المراجعة', variant: 'neutral' },
  done: { label: 'مكتمل', variant: 'proof' },
};

const PRIORITY_LABEL: Record<string, string> = {
  low: 'منخفضة',
  medium: 'متوسطة',
  high: 'عالية',
  critical: 'حرجة',
};

const PRIORITY_VARIANT: Record<string, 'neutral' | 'claimed' | 'gap' | 'proof'> = {
  low: 'neutral',
  medium: 'claimed',
  high: 'gap',
  critical: 'proof',
};

const INITIAL_PROJECT_TASKS: ProjectTask[] = [
  {
    id: 'pt-1',
    title: 'نقطة نهاية جدول الطالب والتسجيل السريع',
    description: 'بناء واجهة REST API متزامنة لحجز المواد مع دعم استيعاب ضغط التسجيل اللحظي والتخزين المؤقت.',
    column: 'in_progress',
    priority: 'high',
    assignee: 'سارة المنصوري',
    assigneeRole: 'قائدة الخدمات الخلفية',
    capability: 'FastAPI & Microservices',
    due: 'اليوم',
    evidenceGain: 'إثبات معمارية الخدمات المصغرة ومقاومة الضغط العالي',
  },
  {
    id: 'pt-2',
    title: 'فهرس المواعيد في قاعدة PostgreSQL لمنع التعارض',
    description: 'إنشاء فهارس جزئية وقيود زمنية تمنع تسجيل طالب في مادتين متزامنتين في نفس القاعة أو الوقت.',
    column: 'todo',
    priority: 'medium',
    assignee: 'سارة المنصوري',
    assigneeRole: 'قائدة الخدمات الخلفية',
    capability: 'PostgreSQL & Database Design',
    due: 'غداً',
    evidenceGain: 'إثبات تصميم قواعد البيانات والعزل المتقدم',
  },
  {
    id: 'pt-3',
    title: 'واجهة الجدول الأسبوعي التفاعلية',
    description: 'مكوّن React تفاعلي يدعم سحب وإسقاط الشعب وعرض التعارضات اللونية مباشرة مع تحديث الحالة.',
    column: 'review',
    priority: 'high',
    assignee: 'ريم القحطاني',
    assigneeRole: 'مهندسة الواجهة',
    capability: 'Frontend (React)',
    due: 'أمس',
    deliverableUrl: 'https://github.com/almanara/calendar-ui',
    evidenceGain: 'إثبات بنية واجهات React التفاعلية وإمكانية الوصول',
  },
  {
    id: 'pt-4',
    title: 'إعداد حاويات Docker وسير النشر المستمر',
    description: 'عزل بيئة التشغيل وتجهيز ملفات Dockerfile مع فحص الثغرات الآلي وأتمتة النشر.',
    column: 'done',
    priority: 'medium',
    assignee: 'محمد الدوسري',
    assigneeRole: 'مهندس السحابة',
    capability: 'Docker & DevOps',
    due: 'الأسبوع الماضي',
    deliverableUrl: 'https://github.com/almanara/infra-deploy',
    evidenceGain: 'إثبات هندسة النشر السحابي والحاويات',
  },
  {
    id: 'pt-5',
    title: 'محاكاة اختبار الأحمال لـ 10,000 طالب متزامن',
    description: 'كتابة سيناريوهات Locust لاختبار ضغط الخوادم والتحقق من بقاء زمن الاستجابة دون 50 ميلي ثانية.',
    column: 'todo',
    priority: 'critical',
    assignee: 'محمد الدوسري',
    assigneeRole: 'مهندس السحابة',
    capability: 'Docker & DevOps',
    due: 'الخميس',
    evidenceGain: 'إثبات كفاءة الأداء والموثوقية تحت الضغط',
  },
];

const av = (name: string) => ({ '--hue': hueFor(name) }) as React.CSSProperties;

export const ProjectTasksPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const project = ACTIVE;
  const projectId = id || project.id;

  const [tasks, setTasks] = useState<ProjectTask[]>(INITIAL_PROJECT_TASKS);
  const [selectedTask, setSelectedTask] = useState<ProjectTask | null>(null);
  const [filterAssignee, setFilterAssignee] = useState<string>('all');
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);

  // نموذج تسليم العمل
  const [deliveryTaskId, setDeliveryTaskId] = useState<string>(tasks[0]?.id || '');
  const [deliveryUrl, setDeliveryUrl] = useState('');
  const [deliveryNotes, setDeliveryNotes] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const doneCount = tasks.filter((t) => t.column === 'done').length;
  const inProgressCount = tasks.filter((t) => t.column === 'in_progress').length;
  const reviewCount = tasks.filter((t) => t.column === 'review').length;
  const todoCount = tasks.filter((t) => t.column === 'todo').length;

  const proofSegments: ProofSegment[] = [
    { id: 'p1', label: 'FastAPI & Microservices', state: 'proven', weight: 3 },
    { id: 'p2', label: 'PostgreSQL Design', state: 'proven', weight: 2 },
    { id: 'p3', label: 'Frontend (React)', state: reviewCount > 0 ? 'claimed' : 'proven', weight: 2 },
    { id: 'p4', label: 'Docker & DevOps', state: 'proven', weight: 2 },
  ];

  const filteredTasks = tasks.filter(
    (t) => filterAssignee === 'all' || t.assignee === filterAssignee
  );

  const handleMoveTask = (taskId: string, newCol: TaskColumn) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, column: newCol } : t))
    );
    if (selectedTask?.id === taskId) {
      setSelectedTask((prev) => (prev ? { ...prev, column: newCol } : null));
    }
  };

  const handleDeliverSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deliveryTaskId) return;

    setTasks((prev) =>
      prev.map((t) =>
        t.id === deliveryTaskId
          ? {
              ...t,
              column: 'review',
              deliverableUrl: deliveryUrl || 'https://github.com/almanara/delivery',
              description: deliveryNotes
                ? `${t.description}\n\n[ملاحظات التسليم]: ${deliveryNotes}`
                : t.description,
            }
          : t
      )
    );
    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      setIsSubmitModalOpen(false);
      setDeliveryUrl('');
      setDeliveryNotes('');
    }, 1200);
  };

  return (
    <div className={styles.page} dir="rtl">
      {/* ═══ الرأس الموحد ═══ */}
      <PageHeader
        title={`لوحة مهام المشروع: ${project.title}`}
        description="إدارة المهام النشطة والتسليم المرحلي لتحويل المخرجات المعتمدة إلى أدلة مثبتة في ملفات المهندسين."
        eyebrow={`مساحة العمل · الأسبوع ${project.week} من ${project.weeks}`}
        back={{
          label: 'العودة للمشاريع',
          onClick: () => navigate(ROUTES.M21_OVERVIEW),
        }}
        actions={
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              type="button"
              className="btn ghost sm"
              onClick={() => navigate(`/workspace/m21/${projectId}/review`)}
            >
              <FileText size={15} aria-hidden="true" />
              مراجعة التسليمات ({reviewCount})
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => setIsSubmitModalOpen(true)}
            >
              <Send size={15} aria-hidden="true" />
              سلّم العمل
            </button>
          </div>
        }
      />

      {/* ═══ بطاقة سياق المشروع (السطح القوي الوحيد) ═══ */}
      <section className={styles.projectHero} aria-labelledby="hero-title">
        <div className={styles.heroHead}>
          <div>
            <div className={styles.heroMeta}>
              <span>مشروع نشط</span>
              <span>·</span>
              <span className={styles.heroCompany}>{project.company}</span>
              <span>·</span>
              <span>
                الأسبوع <b className="num">{project.week}</b> من <b className="num">{project.weeks}</b>
              </span>
            </div>
            <h2 id="hero-title" className={styles.heroTitle}>
              {project.title}
            </h2>
          </div>
          <Badge variant="proof" size="md">
            {doneCount} من {tasks.length} مهام منجزة
          </Badge>
        </div>

        <div>
          <ProofStrip
            segments={proofSegments}
            size="sm"
            legend
            label="مصفوفة قدرات المشروع"
          />
        </div>

        <div className={styles.heroTeam}>
          <span className={styles.heroTeamLabel}>فريق العمل:</span>
          <ul className={styles.heroTeamList}>
            {project.team.map((m) => (
              <li key={m.name} className={styles.teamMemberBadge}>
                <span className={styles.avSm} style={av(m.name)} aria-hidden="true">
                  {m.name.charAt(0)}
                </span>
                <span>{m.name}</span>
                <small style={{ color: 'var(--ink-3)', fontSize: '0.75rem' }}>({m.role})</small>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ═══ شريط الإحصائيات السريع ═══ */}
      <StatStrip
        stats={[
          { label: 'قيد الانتظار', value: todoCount },
          { label: 'قيد العمل', value: inProgressCount },
          { label: 'بانتظار المراجعة', value: reviewCount, hint: 'جاهز للاعتماد' },
          { label: 'مكتمل (أدلة مُحققة)', value: doneCount, emphasis: true },
        ]}
        label="إحصائيات إنجاز المهام"
      />

      {/* ═══ شريط الفلترة والتحكم ═══ */}
      <div className={styles.toolbar}>
        <div className={styles.filterChips} role="group" aria-label="تصفية حسب المسؤول">
          <button
            type="button"
            className={styles.filterChip}
            data-active={filterAssignee === 'all'}
            onClick={() => setFilterAssignee('all')}
          >
            جميع الأعضاء
            <span className={styles.chipCount}>{tasks.length}</span>
          </button>
          {project.team.map((m) => (
            <button
              key={m.name}
              type="button"
              className={styles.filterChip}
              data-active={filterAssignee === m.name}
              onClick={() => setFilterAssignee(m.name)}
            >
              {m.name.split(' ')[0]}
              <span className={styles.chipCount}>
                {tasks.filter((t) => t.assignee === m.name).length}
              </span>
            </button>
          ))}
        </div>

        <div className={styles.toolbarActions}>
          <span style={{ fontSize: '0.85rem', color: 'var(--ink-2)' }}>
            عرض 4 أعمدة تنفيذية
          </span>
        </div>
      </div>

      {/* ═══ شبكة الأعمدة الأربعة ═══ */}
      <div className={styles.boardGrid}>
        {(['todo', 'in_progress', 'review', 'done'] as TaskColumn[]).map((colKey) => {
          const colConf = COLUMN_CONFIG[colKey];
          const colTasks = filteredTasks.filter((t) => t.column === colKey);

          return (
            <section key={colKey} className={styles.column} aria-label={colConf.label}>
              <header className={styles.colHeader}>
                <h3 className={styles.colTitle}>
                  <span>{colConf.label}</span>
                  <Badge variant={colConf.variant} size="xs">
                    {colTasks.length}
                  </Badge>
                </h3>
              </header>

              <ul className={styles.taskList}>
                {colTasks.map((task) => (
                  <li key={task.id}>
                    <button
                      type="button"
                      className={styles.taskCard}
                      onClick={() => setSelectedTask(task)}
                    >
                      <div className={styles.taskHead}>
                        <h4 className={styles.taskTitle}>{task.title}</h4>
                        <Badge variant={PRIORITY_VARIANT[task.priority]} size="xs">
                          {PRIORITY_LABEL[task.priority]}
                        </Badge>
                      </div>

                      <p className={styles.taskDesc}>{task.description}</p>

                      <div className={styles.taskCaps}>
                        <span className={styles.capPill}>
                          <bdi dir="ltr">{task.capability}</bdi>
                        </span>
                      </div>

                      <div className={styles.taskFoot}>
                        <span className={styles.taskAssignee}>
                          <span
                            className={styles.avSm}
                            style={{ ...av(task.assignee), width: 18, height: 18, fontSize: '0.65rem' }}
                            aria-hidden="true"
                          >
                            {task.assignee.charAt(0)}
                          </span>
                          <span>{task.assignee.split(' ')[0]}</span>
                        </span>
                        <span className={styles.taskDue}>
                          <Clock size={11} aria-hidden="true" />
                          <span>{task.due}</span>
                        </span>
                      </div>
                    </button>
                  </li>
                ))}

                {colTasks.length === 0 && (
                  <li className={styles.emptyColumn}>
                    <Clock size={20} aria-hidden="true" style={{ opacity: 0.5 }} />
                    <span>لا توجد مهام في هذا العمود</span>
                  </li>
                )}
              </ul>
            </section>
          );
        })}
      </div>

      {/* ═══ نافذة تفاصيل المهمة (Task Detail Drawer/Modal) ═══ */}
      {selectedTask && (
        <div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby="task-detail-title"
          onClick={() => setSelectedTask(null)}
        >
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHead}>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--ink-3)', fontWeight: 600 }}>
                  تفاصيل المهمة والتنفيذ
                </span>
                <h3 id="task-detail-title" className={styles.modalTitle}>
                  {selectedTask.title}
                </h3>
              </div>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setSelectedTask(null)}
                aria-label="إغلاق"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <p style={{ color: 'var(--ink-2)', lineHeight: 1.8, margin: 0 }}>
              {selectedTask.description}
            </p>

            <div className={styles.evidenceBenefitBox}>
              <div className={styles.evidenceBenefitTitle}>
                <Sparkles size={16} aria-hidden="true" />
                <span>الأثر في ملف الإثبات:</span>
              </div>
              <p className={styles.evidenceBenefitText}>
                {selectedTask.evidenceGain} — عند اعتماد هذه المخرجات يُصدر إيصال دليل رسمي.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
              <div>
                <span className={styles.label}>المسؤول عن التنفيذ:</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '4px' }}>
                  <span className={styles.avSm} style={av(selectedTask.assignee)} aria-hidden="true">
                    {selectedTask.assignee.charAt(0)}
                  </span>
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--ink)' }}>{selectedTask.assignee}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--ink-3)' }}>{selectedTask.assigneeRole}</div>
                  </div>
                </div>
              </div>

              <div>
                <span className={styles.label}>القدرة المستهدفة:</span>
                <div style={{ marginTop: '4px' }}>
                  <span className={styles.capPill} style={{ fontSize: '0.85rem' }}>
                    <bdi dir="ltr">{selectedTask.capability}</bdi>
                  </span>
                </div>
              </div>
            </div>

            {selectedTask.deliverableUrl && (
              <div>
                <span className={styles.label}>رابط المخرجات المُسلّمة:</span>
                <div style={{ marginTop: '4px' }}>
                  <a
                    href={selectedTask.deliverableUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      color: 'var(--proof-text)',
                      fontSize: '0.85rem',
                      textDecoration: 'none',
                    }}
                  >
                    <ExternalLink size={14} aria-hidden="true" />
                    <bdi dir="ltr">{selectedTask.deliverableUrl}</bdi>
                  </a>
                </div>
              </div>
            )}

            <div>
              <span className={styles.label}>تغيير حالة المهمة:</span>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '6px' }}>
                {(['todo', 'in_progress', 'review', 'done'] as TaskColumn[]).map((col) => (
                  <button
                    key={col}
                    type="button"
                    className="btn sm ghost"
                    style={{
                      borderColor: selectedTask.column === col ? 'var(--border-selected)' : undefined,
                      background: selectedTask.column === col ? 'var(--bg-selected)' : undefined,
                      fontWeight: selectedTask.column === col ? 700 : 500,
                    }}
                    onClick={() => handleMoveTask(selectedTask.id, col)}
                  >
                    {COLUMN_CONFIG[col].label}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.modalFoot}>
              <button
                type="button"
                className="btn ghost sm"
                onClick={() => setSelectedTask(null)}
              >
                إغلاق
              </button>
              {selectedTask.column !== 'done' && (
                <button
                  type="button"
                  className="btn sm"
                  onClick={() => {
                    setDeliveryTaskId(selectedTask.id);
                    setSelectedTask(null);
                    setIsSubmitModalOpen(true);
                  }}
                >
                  <Send size={14} aria-hidden="true" />
                  تسليم هذه المهمة للمراجعة
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ═══ نافذة تسليم العمل (Submit Delivery Modal) ═══ */}
      {isSubmitModalOpen && (
        <div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-modal-title"
          onClick={() => !submitSuccess && setIsSubmitModalOpen(false)}
        >
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHead}>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--proof-text)', fontWeight: 600 }}>
                  تسليم مرحلي
                </span>
                <h3 id="submit-modal-title" className={styles.modalTitle}>
                  سلّم العمل ليتحول إلى دليل
                </h3>
              </div>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setIsSubmitModalOpen(false)}
                aria-label="إغلاق"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {submitSuccess ? (
              <div style={{ textAlign: 'center', padding: '2rem 1rem', display: 'grid', gap: '1rem', justifyItems: 'center' }}>
                <CheckCircle size={44} style={{ color: 'var(--proof-text)' }} />
                <h4 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--ink)' }}>تم تسليم العمل بنجاح!</h4>
                <p style={{ margin: 0, color: 'var(--ink-2)', fontSize: '0.9rem', maxWidth: '40ch' }}>
                  نُقلت المهمة إلى قائمة «بانتظار المراجعة». ستراجع الجهة المخرجات لإصدار الدليل المعتمد.
                </p>
              </div>
            ) : (
              <form onSubmit={handleDeliverSubmit} className={styles.formGrid}>
                <div className={styles.field}>
                  <label htmlFor="select-task" className={styles.label}>
                    المهمة المراد تسليمها:
                  </label>
                  <select
                    id="select-task"
                    className={styles.select}
                    value={deliveryTaskId}
                    onChange={(e) => setDeliveryTaskId(e.target.value)}
                  >
                    {tasks.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.title} ({t.assignee})
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="delivery-url" className={styles.label}>
                    رابط المستودع أو المخرجات (GitHub / Figma / Docs):
                  </label>
                  <input
                    id="delivery-url"
                    type="url"
                    dir="ltr"
                    className={styles.input}
                    placeholder="https://github.com/..."
                    value={deliveryUrl}
                    onChange={(e) => setDeliveryUrl(e.target.value)}
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="delivery-notes" className={styles.label}>
                    ملخص ما تم إنجازه والمقاييس المحققة:
                  </label>
                  <textarea
                    id="delivery-notes"
                    className={styles.textarea}
                    placeholder="مثال: تم إكمال الـ API واجتياز اختبارات الضغط بمعدل 8,200 طلب بالثانية وزمن استجابة 42ms..."
                    value={deliveryNotes}
                    onChange={(e) => setDeliveryNotes(e.target.value)}
                    required
                  />
                </div>

                <div className={styles.evidenceBenefitBox}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--ink-2)' }}>
                    <b>ملاحظة:</b> عند اعتماد التسليم من قِبل المشرف أو الجهة، يتحول هذا المخرج إلى إيصال دليل دائم
                    مربوط بهويتك المهنية.
                  </span>
                </div>

                <div className={styles.modalFoot}>
                  <button
                    type="button"
                    className="btn ghost sm"
                    onClick={() => setIsSubmitModalOpen(false)}
                  >
                    إلغاء
                  </button>
                  <button type="submit" className="btn sm">
                    تأكيد التسليم
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectTasksPage;
