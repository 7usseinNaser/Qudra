import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, PlusCircle, Sparkles, FileText, Clock, ArrowLeft } from 'lucide-react';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { ProblemsService, CreateProblemPayload } from '../../../services/problems.service';
import { useProblem } from '../../../contexts/useProblem';
import { M15EmptyPage } from './M15EmptyPage';
import styles from './m15.module.css';
import list from './ProblemsList.module.css';

interface ProblemSummary {
  id: string;
  title: string;
  description: string;
  domain: string | null;
  status: 'OPEN' | 'IN_ANALYSIS' | 'ANALYZED' | 'MATCHING' | 'RESOLVED';
  createdAt: string;
  updatedAt: string;
  requiredCapabilitiesCount: number;
}

const MOCK_PROBLEMS: ProblemSummary[] = [
  {
    id: 'prob_001',
    title: 'تطبيق جامعي لإدارة المواد والمواعيد',
    description: 'أريد بناء تطبيق يساعد طلاب الجامعة على إيجاد موادهم ومواعيدهم بسهولة.',
    domain: 'Education',
    status: 'ANALYZED',
    createdAt: '2026-09-15T10:30:00Z',
    updatedAt: '2026-09-15T10:45:00Z',
    requiredCapabilitiesCount: 5,
  },
  {
    id: 'prob_002',
    title: 'نظام تحليل مكالمات مركز الاتصال',
    description: 'عندنا مركز اتصال يستقبل 400 مكالمة عربية يوميًا، ونريد تحويلها إلى نص وتحليل الشكاوى.',
    domain: 'Customer Support',
    status: 'IN_ANALYSIS',
    createdAt: '2026-09-10T09:15:00Z',
    updatedAt: '2026-09-10T09:15:00Z',
    requiredCapabilitiesCount: 4,
  },
  {
    id: 'prob_003',
    title: 'متجر إلكتروني للمنتجات اليدوية',
    description: 'أريد متجرًا إلكترونيًا صغيرًا لبيع منتجات يدوية، مع دفع إلكتروني وتتبّع للطلبات.',
    domain: 'E-commerce',
    status: 'MATCHING',
    createdAt: '2026-09-05T16:45:00Z',
    updatedAt: '2026-09-08T11:30:00Z',
    requiredCapabilitiesCount: 6,
  },
];

const DOMAIN_AR: Record<string, string> = {
  Education: 'التعليم',
  'Customer Support': 'خدمة العملاء',
  'E-commerce': 'التجارة الإلكترونية',
  Healthcare: 'الرعاية الصحية',
  FinTech: 'التقنية المالية',
  General: 'عام',
};

const STAGES = ['الوصف', 'القدرات', 'المرشحون', 'الفريق'];

const STATUS_CONFIG: Record<ProblemSummary['status'], { label: string; done: number; tone: string; nextLabel: string }> = {
  OPEN: { label: 'مفتوحة', done: 0, tone: 'todo', nextLabel: 'بدء التحليل' },
  IN_ANALYSIS: { label: 'قيد التحليل', done: 1, tone: 'work', nextLabel: 'متابعة التحليل' },
  ANALYZED: { label: 'مُحللة', done: 2, tone: 'ready', nextLabel: 'بدء المطابقة' },
  MATCHING: { label: 'مطابقة جارية', done: 3, tone: 'work', nextLabel: 'عرض المرشحين' },
  RESOLVED: { label: 'منجزة', done: 4, tone: 'done', nextLabel: 'عرض النتائج' },
};

const FILTERS: { id: 'all' | ProblemSummary['status']; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'IN_ANALYSIS', label: 'قيد التحليل' },
  { id: 'ANALYZED', label: 'مُحللة' },
  { id: 'MATCHING', label: 'مطابقة جارية' },
  { id: 'RESOLVED', label: 'منجزة' },
];

export const M15OverviewPage: React.FC = () => {
  const navigate = useNavigate();
  const { setProblemText } = useProblem();
  const [problems, setProblems] = useState<ProblemSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [usedMock, setUsedMock] = useState(false);
  const [filter, setFilter] = useState<'all' | ProblemSummary['status']>('all');

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const data = await ProblemsService.getAll();
        setProblems(
          data.map((p) => ({
            id: p.id,
            title: p.title,
            description: p.description,
            domain: p.domain,
            status: p.status,
            createdAt: p.created_at,
            updatedAt: p.updated_at,
            requiredCapabilitiesCount: p.required_capabilities?.length || 0,
          }))
        );
      } catch {
        setProblems(MOCK_PROBLEMS);
        setUsedMock(true);
      }
      setLoading(false);
    };
    loadData();
  }, []);

  const handleCreateProblem = async (title: string, description: string, domain?: string) => {
    setCreating(true);
    try {
      const payload: CreateProblemPayload = { title, description, domain };
      const result = await ProblemsService.create(payload);
      setProblemText(description);
      navigate(`/problem/analysis/${result.id}`);
    } catch {
      const newProblem: ProblemSummary = {
        id: `prob_${Date.now()}`,
        title,
        description,
        domain: domain || 'General',
        status: 'OPEN',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        requiredCapabilitiesCount: 0,
      };
      setProblems((prev) => [newProblem, ...prev]);
      setProblemText(description);
      navigate(`/problem/analysis/${newProblem.id}`);
    }
    setCreating(false);
  };

  const handleQuickCreate = (example: string) => {
    const title = example.slice(0, 50) + (example.length > 50 ? '...' : '');
    handleCreateProblem(title, example);
  };

  if (loading) {
    return (
      <div className={styles.page} dir="rtl">
        <div className={styles.loadingState}>
          <div className={styles.spinner} />
          <span>جاري تحميل المشكلات...</span>
        </div>
      </div>
    );
  }

  if (problems.length === 0) {
    return (
      <div className={styles.page} dir="rtl">
        <M15EmptyPage onCreateClick={() => navigate('/problem/create')} />
      </div>
    );
  }

  const count = (st: ProblemSummary['status']) => problems.filter((p) => p.status === st).length;
  const shown = problems.filter((p) => filter === 'all' || p.status === filter);

  return (
    <div className={list.page} dir="rtl">
      <PageHeader
        eyebrow={usedMock ? <span className={list.demo}>بيانات توضيحية</span> : undefined}
        title="المشكلات"
        description={
          <>
            لديك <span className="num">{problems.length}</span> مشكلات مسجلة. افتح أي مشكلة لمراجعة تفاصيلها والقدرات المطلوبة ومن يملك دليلاً عليها.
          </>
        }
        actions={
          <button
            type="button"
            className="btn"
            onClick={() => navigate('/problem/create')}
            disabled={creating}
          >
            <PlusCircle size={16} aria-hidden="true" />
            {creating ? 'جارٍ الإنشاء…' : 'مشكلة جديدة'}
          </button>
        }
      />

      <div className={list.filters} role="group" aria-label="تصفية المشكلات">
        {FILTERS.map((f) => {
          const n = f.id === 'all' ? problems.length : count(f.id);
          return (
            <button
              key={f.id}
              type="button"
              className={list.chip}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label} <span className="num">{n}</span>
            </button>
          );
        })}
      </div>

      <ul className={list.rows} aria-label="سجل المشكلات">
        {shown.map((problem) => {
          const st = STATUS_CONFIG[problem.status] ?? STATUS_CONFIG.OPEN;
          const targetUrl = problem.status === 'ANALYZED'
            ? `/matching/${problem.id}`
            : `/problem/analysis/${problem.id}`;

          return (
            <li key={problem.id}>
              <button
                type="button"
                className={list.row}
                onClick={() => navigate(`/problem/analysis/${problem.id}`)}
                aria-label={`فتح تفاصيل مشكلة ${problem.title}`}
              >
                <span className={list.main}>
                  <b>{problem.title}</b>
                  <small>{problem.description}</small>
                </span>

                <span className={list.stage}>
                  <span className={list.track} aria-label={`${st.done} من ${STAGES.length} مراحل مكتملة`}>
                    {STAGES.map((s2, k) => (
                      <i key={s2} data-state={k < st.done ? 'done' : k === st.done ? 'current' : 'todo'} />
                    ))}
                  </span>
                  <span className={list.status} data-tone={st.tone}>{st.label}</span>
                </span>

                <span className={list.meta}>
                  {problem.domain && (
                    <span className={list.domain}>{DOMAIN_AR[problem.domain] ?? problem.domain}</span>
                  )}
                  <span>
                    <FileText size={13} aria-hidden="true" />
                    <span className="num">{problem.requiredCapabilitiesCount}</span> قدرات
                  </span>
                  <span>
                    <Clock size={13} aria-hidden="true" />
                    {new Date(problem.updatedAt).toLocaleDateString('ar-u-nu-latn', { day: 'numeric', month: 'short' })}
                  </span>
                </span>

                <ChevronLeft size={18} className={list.chev} aria-hidden="true" />
              </button>

              <div className={list.nextAction}>
                <button
                  type="button"
                  className="btn sm ghost"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(targetUrl);
                  }}
                >
                  {st.nextLabel} <ArrowLeft size={13} aria-hidden="true" />
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {shown.length === 0 && <p className={list.empty}>لا توجد مشكلات بهذه الحالة.</p>}

      <section className={list.examples} aria-labelledby="ex-title">
        <h2 id="ex-title" className={list.h2}>ابدأ من مثال</h2>
        <div className={list.exList}>
          {[
            'أريد بناء تطبيق يساعد طلاب الجامعة على إيجاد موادهم ومواعيدهم بسهولة.',
            'عندنا مركز اتصال يستقبل 400 مكالمة عربية يوميًا، ونريد تحويلها إلى نص وتحليل الشكاوى.',
            'أريد متجرًا إلكترونيًا صغيرًا لبيع منتجات يدوية، مع دفع إلكتروني وتتبّع للطلبات.',
          ].map((ex, i) => (
            <button
              key={i}
              type="button"
              className={list.exBtn}
              onClick={() => handleQuickCreate(ex)}
              disabled={creating}
            >
              <Sparkles size={14} aria-hidden="true" />
              <span>{ex}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

export default M15OverviewPage;
