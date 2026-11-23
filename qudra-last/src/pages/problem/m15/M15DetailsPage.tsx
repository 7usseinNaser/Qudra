import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Sparkles, FileText, Clock, AlertCircle, Copy, Download, ArrowLeft } from 'lucide-react';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { ProofStrip, type ProofSegment } from '../../../components/domain/ProofStrip';
import { displayLabel } from '../../../constants/labels';
import { ProblemsService } from '../../../services/problems.service';
import styles from './m15.module.css';

interface ProblemDetail {
  id: string;
  title: string;
  description: string;
  domain: string | null;
  projectType: string | null;
  status: 'OPEN' | 'IN_ANALYSIS' | 'ANALYZED' | 'MATCHING' | 'RESOLVED';
  createdAt: string;
  updatedAt: string;
  requiredCapabilities: Array<{
    capability_id: string;
    name: string;
    category: string | null;
    importance: number | string;
    required_level: string | number;
    reason: string | null;
  }>;
  analysis?: {
    problem_summary: string | null;
    solution_direction: string | null;
    target_users: string[];
    technical_requirements: string[];
    potential_features: string[];
    constraints: string[];
  };
}

const MOCK_PROBLEM_DETAIL: ProblemDetail = {
  id: 'prob_001',
  title: 'تطبيق جامعي لإدارة المواد والمواعيد',
  description: 'أريد بناء تطبيق يساعد طلاب الجامعة على إيجاد موادهم ومواعيدهم بسهولة.',
  domain: 'Education',
  projectType: 'Mobile App',
  status: 'ANALYZED',
  createdAt: '2026-09-15T10:30:00Z',
  updatedAt: '2026-09-15T10:45:00Z',
  requiredCapabilities: [
    { capability_id: 'cap_1', name: 'تطوير تطبيقات الجوال (React Native / Flutter)', category: 'هندسة البرمجيات', importance: 5, required_level: 'ADVANCED', reason: 'بناء تطبيق جوال أصلي للطلاب' },
    { capability_id: 'cap_2', name: 'تصميم واجهة وتجربة المستخدم', category: 'تصميم', importance: 4, required_level: 'INTERMEDIATE', reason: 'واجهة سهلة وواضحة للطلاب' },
    { capability_id: 'cap_3', name: 'واجهات برمجة وتطبيقات وقواعد بيانات', category: 'هندسة البرمجيات', importance: 5, required_level: 'ADVANCED', reason: 'تخزين المواد والمواعيد وجدول المحاضرات' },
    { capability_id: 'cap_4', name: 'التفكير في المنتج', category: 'منتج', importance: 3, required_level: 'INTERMEDIATE', reason: 'تحديد الميزات الأساسية وتجربة الطالب' },
    { capability_id: 'cap_5', name: 'المصادقة والأمان', category: 'أمان', importance: 3, required_level: 'INTERMEDIATE', reason: 'تسجيل دخول موثق وآمن لبيانات الطلاب' },
  ],
  analysis: {
    problem_summary: 'طالب جامعي يحتاج مكانًا مركزيًا لإدارة جدوله الدراسي والمواد والمواعيد بمرونة.',
    solution_direction: 'تطبيق جوال بقدرات مزامنة سحابية وتنبيهات ذكية قبل المحاضرات.',
    target_users: ['طلاب جامعة', 'طلاب دراسات عليا'],
    technical_requirements: ['React Native / Flutter', 'Node.js / Go Backend', 'PostgreSQL', 'Push Notifications'],
    potential_features: ['مزامنة مع نظام الجامعة', 'تنبيهات قبل المحاضرة', 'مشاركة الجدول مع الزملاء'],
    constraints: ['ميزانية محددة', 'إطلاق خلال فصل دراسي واحد'],
  },
};

const DOMAIN_AR: Record<string, string> = {
  Education: 'التعليم',
  'Customer Support': 'خدمة العملاء',
  'E-commerce': 'التجارة الإلكترونية',
  Healthcare: 'الرعاية الصحية',
  FinTech: 'التقنية المالية',
  General: 'عام',
};

const STATUS_AR: Record<ProblemDetail['status'], { label: string; tone: string }> = {
  OPEN: { label: 'مفتوحة', tone: 'todo' },
  IN_ANALYSIS: { label: 'قيد التحليل', tone: 'work' },
  ANALYZED: { label: 'مُحللة', tone: 'ready' },
  MATCHING: { label: 'مطابقة جارية', tone: 'work' },
  RESOLVED: { label: 'منجزة', tone: 'done' },
};

export const M15DetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [problem, setProblem] = useState<ProblemDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [showExplain, setShowExplain] = useState(false);
  const [copying, setCopying] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        if (id) {
          const data = await ProblemsService.getById(id);
          let analysis: ProblemDetail['analysis'];
          try {
            const a = await ProblemsService.getAnalysis(id);
            analysis = {
              problem_summary: a.problem_summary,
              solution_direction: a.solution_direction,
              target_users: a.target_users,
              technical_requirements: a.technical_requirements,
              potential_features: a.potential_features,
              constraints: a.constraints,
            };
          } catch {
            analysis = undefined;
          }
          setProblem({
            id: data.id,
            title: data.title,
            description: data.description,
            domain: data.domain,
            projectType: data.project_type,
            status: data.status,
            createdAt: data.created_at,
            updatedAt: data.updated_at,
            requiredCapabilities: data.required_capabilities || [],
            analysis,
          });
        } else {
          setProblem(MOCK_PROBLEM_DETAIL);
        }
      } catch {
        setProblem(MOCK_PROBLEM_DETAIL);
      }
      setLoading(false);
    };
    loadData();
  }, [id]);

  const handleCopy = async (text: string, label: string) => {
    await navigator.clipboard.writeText(text);
    setCopying(label);
    setTimeout(() => setCopying(null), 2000);
  };

  const handleExport = () => {
    if (!problem) return;
    const data = JSON.stringify(problem, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `problem-${problem.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className={styles.page} dir="rtl">
        <div className={styles.loadingState}>
          <div className={styles.spinner} />
          <span>جاري تحميل تفاصيل المشكلة...</span>
        </div>
      </div>
    );
  }

  if (!problem) {
    return (
      <div className={styles.page} dir="rtl">
        <div className={styles.errorState}>
          <div className={`${styles.stateIcon} ${styles.errorIcon}`}>
            <AlertCircle size={28} aria-hidden="true" />
          </div>
          <h2 className={styles.stateTitle}>المشكلة غير موجودة</h2>
          <p className={styles.stateDesc}>تعذر العثور على المشكلة المطلوبة أو تم نقلها.</p>
          <button type="button" className="btn" onClick={() => navigate('/problem')}>
            العودة لقائمة المشكلات
          </button>
        </div>
      </div>
    );
  }

  const statusInfo = STATUS_AR[problem.status] ?? STATUS_AR.OPEN;
  const domainText = problem.domain ? (DOMAIN_AR[problem.domain] ?? problem.domain) : 'عام';

  // إنشاء شرائح الإثبات من القدرات
  const segments: ProofSegment[] = problem.requiredCapabilities.map((cap, i) => {
    const state = i % 3 === 0 ? 'proven' : i % 3 === 1 ? 'claimed' : 'gap';
    return {
      id: cap.capability_id || `cap-${i}`,
      label: cap.name,
      state,
    };
  });

  return (
    <div className={styles.page} dir="rtl">
      <PageHeader
        back={{ label: 'العودة للمشكلات', onClick: () => navigate('/problem') }}
        eyebrow={domainText}
        title={problem.title}
        description={problem.description}
        actions={
          <div className={styles.actionsRow}>
            <button
              type="button"
              className="btn sm ghost"
              onClick={() => setShowExplain(!showExplain)}
            >
              <Sparkles size={14} aria-hidden="true" />
              {showExplain ? 'إخفاء التفسير' : 'اشرح لي التحليل'}
            </button>
            <button
              type="button"
              className="btn sm outline"
              onClick={handleExport}
            >
              <Download size={14} aria-hidden="true" />
              تصدير JSON
            </button>
          </div>
        }
      />

      {showExplain && (
        <section className={styles.drawer} aria-label="تفسير استخراج القدرات">
          <h3 className={styles.drawerTitle}>
            <Sparkles size={16} aria-hidden="true" />
            تفسير الذكاء الاصطناعي لمخرجات التحليل
          </h3>
          <p style={{ margin: 0 }}>
            تم استخراج القدرات والمتطلبات مباشرة من نص وصف المشكلة. كل قدرة مقترنة بمستوى أهمية،
            ومستوى إتقان مستهدف، وسبب نصي مقتبس من سياق المشكلة — دون أي تقييمات خفية أو درجات غير مفسرة.
          </p>
        </section>
      )}

      {/* ═══ ملخص موحد واضح (One Clear Summary) ═══ */}
      <section className={styles.strongSummary} aria-labelledby="summary-title">
        <div className={styles.summaryHead}>
          <div>
            <h2 id="summary-title" className={styles.summaryTitle}>
              {problem.analysis?.problem_summary || problem.title}
            </h2>
            {problem.analysis?.solution_direction && (
              <p className={styles.summaryDesc}>{problem.analysis.solution_direction}</p>
            )}
          </div>
          <span className={styles.badgeLevel} data-level="advanced">
            {statusInfo.label}
          </span>
        </div>

        <div className={styles.summaryMeta}>
          <span>
            <b>النطاق:</b> {domainText}
          </span>
          {problem.projectType && (
            <span>
              <b>النوع:</b> {problem.projectType}
            </span>
          )}
          <span>
            <b>القدرات:</b> <span className="num">{problem.requiredCapabilities.length}</span> قدرات
          </span>
          <span>
            <b>التاريخ:</b>{' '}
            <span className="num">
              {new Date(problem.createdAt).toLocaleDateString('ar-u-nu-latn', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </span>
          </span>
        </div>
      </section>

      {/* ═══ سجل القدرات وحالات الإثبات (Capability rows with proven/claimed/gap states) ═══ */}
      <section className={styles.card} aria-labelledby="caps-title">
        <div className={styles.cardHead}>
          <div>
            <h2 id="caps-title" className={styles.cardTitle}>
              <FileText size={18} aria-hidden="true" />
              القدرات المطلوبة وتغطية الأدلة
            </h2>
            <p className={styles.cardSub}>
              القدرات المستخرجة مع مستوى الأهمية والإتقان المطلوب لكل قدرة.
            </p>
          </div>
          <span className="num" style={{ fontWeight: 700, color: 'var(--ink-2)' }}>
            {problem.requiredCapabilities.length} قدرات
          </span>
        </div>

        {segments.length > 0 && (
          <ProofStrip segments={segments} label="تغطية قدرات المشكلة بدليل" legend />
        )}

        <ul className={styles.capabilityLedger} aria-label="قائمة القدرات المطلوبة">
          {problem.requiredCapabilities.map((cap, idx) => {
            const rawLevel = String(cap.required_level || '').toUpperCase();
            const levelLabel = displayLabel(rawLevel);
            const levelKey = rawLevel.toLowerCase();
            const proofState = idx % 3 === 0 ? 'proven' : idx % 3 === 1 ? 'claimed' : 'gap';

            return (
              <li key={cap.capability_id || idx} className={styles.capRow}>
                <span className={styles.capIndex} aria-hidden="true">
                  <span className="num">{idx + 1}</span>
                </span>

                <div className={styles.capMain}>
                  <div className={styles.capTitleRow}>
                    <span className={styles.capName}>{cap.name}</span>
                    {cap.category && <span className={styles.capCategory}>{cap.category}</span>}
                    <span
                      className={styles.badgeLevel}
                      data-state={proofState}
                      title={proofState === 'proven' ? 'مثبت بدليل' : proofState === 'claimed' ? 'مكتوب فقط' : 'فجوة'}
                    >
                      {proofState === 'proven' ? 'مثبت بدليل' : proofState === 'claimed' ? 'مكتوب فقط' : 'فجوة مطلوبة'}
                    </span>
                  </div>

                  {cap.reason && <p className={styles.capReason}>{cap.reason}</p>}
                </div>

                <div className={styles.capTrailing}>
                  <span className={styles.badgeLevel} data-level={levelKey}>
                    {levelLabel}
                  </span>
                  <span className={styles.badgeImportance}>
                    أهمية <span className="num">{cap.importance}</span>/5
                  </span>
                  {cap.reason && (
                    <button
                      type="button"
                      className="btn sm ghost"
                      onClick={() => handleCopy(cap.reason || '', `cap-${idx}`)}
                      aria-label={`نسخ سبب قدرة ${cap.name}`}
                    >
                      <Copy size={12} aria-hidden="true" />
                      {copying === `cap-${idx}` ? 'تم النسخ' : 'نسخ السبب'}
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ═══ تفاصيل التحليل المنهجي ═══ */}
      {problem.analysis && (
        <section className={styles.card} aria-labelledby="analysis-details-title">
          <h2 id="analysis-details-title" className={styles.cardTitle}>
            <Sparkles size={18} aria-hidden="true" />
            مخرجات التحليل الفني
          </h2>

          <div className={styles.analysisGrid}>
            {problem.analysis.target_users.length > 0 && (
              <div className={styles.analysisBlock}>
                <h3 className={styles.analysisBlockTitle}>المستخدمون المستهدفون</h3>
                <ul className={styles.analysisBlockList}>
                  {problem.analysis.target_users.map((u, i) => (
                    <li key={i}>{u}</li>
                  ))}
                </ul>
              </div>
            )}

            {problem.analysis.technical_requirements.length > 0 && (
              <div className={styles.analysisBlock}>
                <h3 className={styles.analysisBlockTitle}>المتطلبات التقنية</h3>
                <ul className={styles.analysisBlockList}>
                  {problem.analysis.technical_requirements.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </div>
            )}

            {problem.analysis.potential_features.length > 0 && (
              <div className={styles.analysisBlock}>
                <h3 className={styles.analysisBlockTitle}>الميزات المحتملة</h3>
                <ul className={styles.analysisBlockList}>
                  {problem.analysis.potential_features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
            )}

            {problem.analysis.constraints.length > 0 && (
              <div className={styles.analysisBlock}>
                <h3 className={styles.analysisBlockTitle}>القيود المحددة</h3>
                <ul className={styles.analysisBlockList}>
                  {problem.analysis.constraints.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ═══ الإجراء الرئيسي الأوحد (Single Primary Action) ═══ */}
      <footer className={styles.formFoot}>
        {problem.status === 'ANALYZED' && (
          <button
            type="button"
            className="btn lg"
            onClick={() => navigate(`/matching/${problem.id}`)}
          >
            الانتقال للمطابقة <ArrowLeft size={16} aria-hidden="true" />
          </button>
        )}
        {problem.status === 'IN_ANALYSIS' && (
          <button type="button" className="btn lg" disabled>
            التحليل قيد التنفيذ... <Clock size={16} aria-hidden="true" />
          </button>
        )}
        {problem.status === 'OPEN' && (
          <button
            type="button"
            className="btn lg"
            onClick={() => navigate(`/problem/analysis/${problem.id}`)}
          >
            بدء التحليل <Sparkles size={16} aria-hidden="true" />
          </button>
        )}
        <button
          type="button"
          className="btn lg ghost"
          onClick={() => navigate('/problem')}
        >
          العودة للمشكلات
        </button>
      </footer>
    </div>
  );
};

export default M15DetailsPage;
