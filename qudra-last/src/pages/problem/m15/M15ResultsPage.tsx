import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Sparkles, FileText, CheckCircle, Search, Download, Copy } from 'lucide-react';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { ProofStrip, type ProofSegment } from '../../../components/domain/ProofStrip';
import { displayLabel } from '../../../constants/labels';
import { ProblemsService } from '../../../services/problems.service';
import { useProblem } from '../../../contexts/useProblem';
import styles from './m15.module.css';

interface AnalysisResult {
  problem_id: string;
  project_type: string | null;
  domain: string | null;
  problem_summary: string | null;
  solution_direction: string | null;
  target_users: string[];
  technical_requirements: string[];
  potential_features: string[];
  constraints: string[];
  required_capabilities: Array<{
    capability_id: string;
    name: string;
    category: string | null;
    importance: number | string;
    required_level: string | number;
    reason: string | null;
  }>;
  created_at: string;
}

const MOCK_ANALYSIS: AnalysisResult = {
  problem_id: 'prob_001',
  project_type: 'Mobile App',
  domain: 'Education',
  problem_summary: 'طالب جامعي يحتاج مكانًا مركزيًا لإدارة جدوله الدراسي والمواد.',
  solution_direction: 'تطبيق جوال بقدرات مزامنة سحابية وتنبيهات ذكية.',
  target_users: ['طلاب جامعة', 'طلاب دراسات عليا'],
  technical_requirements: ['React Native / Flutter', 'Node.js / Go Backend', 'PostgreSQL', 'Push Notifications'],
  potential_features: ['مزامنة مع نظام الجامعة', 'تنبيهات قبل المحاضرة', 'مشاركة الجدول مع زملاء'],
  constraints: ['ميزانية محددة', 'إطلاق خلال فصل دراسي واحد'],
  required_capabilities: [
    { capability_id: 'cap_1', name: 'تطوير تطبيقات الجوال (React Native / Flutter)', category: 'هندسة البرمجيات', importance: 5, required_level: 'ADVANCED', reason: 'بناء تطبيق جوال أصلي للطلاب' },
    { capability_id: 'cap_2', name: 'تصميم واجهة وتجربة المستخدم', category: 'تصميم', importance: 4, required_level: 'INTERMEDIATE', reason: 'واجهة سهلة وواضحة للطلاب' },
    { capability_id: 'cap_3', name: 'واجهات برمجة وتطبيقات وقواعد بيانات', category: 'هندسة البرمجيات', importance: 5, required_level: 'ADVANCED', reason: 'تخزين المواد والمواعيد وجدول المحاضرات' },
    { capability_id: 'cap_4', name: 'التفكير في المنتج', category: 'منتج', importance: 3, required_level: 'INTERMEDIATE', reason: 'تحديد الميزات الأساسية وتجربة الطالب' },
    { capability_id: 'cap_5', name: 'المصادقة والأمان', category: 'أمان', importance: 3, required_level: 'INTERMEDIATE', reason: 'تسجيل دخول موثق وآمن لبيانات الطلاب' },
  ],
  created_at: '2026-09-15T10:45:00Z',
};

const DOMAIN_AR: Record<string, string> = {
  Education: 'التعليم',
  'Customer Support': 'خدمة العملاء',
  'E-commerce': 'التجارة الإلكترونية',
  Healthcare: 'الرعاية الصحية',
  FinTech: 'التقنية المالية',
  General: 'عام',
};

export const M15ResultsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { problemText, setProblemText } = useProblem();
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [showExplain, setShowExplain] = useState(false);
  const [copying, setCopying] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        if (id) {
          const data = await ProblemsService.getAnalysis(id);
          setAnalysis({
            problem_id: data.problem_id,
            project_type: data.project_type,
            domain: data.domain,
            problem_summary: data.problem_summary,
            solution_direction: data.solution_direction,
            target_users: data.target_users,
            technical_requirements: data.technical_requirements,
            potential_features: data.potential_features,
            constraints: data.constraints,
            required_capabilities: data.required_capabilities || [],
            created_at: data.created_at,
          });
        } else {
          setAnalysis(MOCK_ANALYSIS);
        }
      } catch {
        setAnalysis(MOCK_ANALYSIS);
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
    if (!analysis) return;
    const data = JSON.stringify(analysis, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analysis-${analysis.problem_id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleProceedToCapabilities = () => {
    if (analysis && problemText) {
      setProblemText(problemText);
      navigate('/capabilities');
    }
  };

  const handleStartMatching = () => {
    if (analysis) {
      navigate(`/matching/${analysis.problem_id}`);
    }
  };

  if (loading) {
    return (
      <div className={styles.page} dir="rtl">
        <div className={styles.loadingState}>
          <div className={styles.spinner} />
          <span>جاري تحميل نتائج التحليل...</span>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className={styles.page} dir="rtl">
        <div className={styles.errorState}>
          <div className={`${styles.stateIcon} ${styles.errorIcon}`}>
            <FileText size={28} aria-hidden="true" />
          </div>
          <h2 className={styles.stateTitle}>تعذر تحميل التحليل</h2>
          <p className={styles.stateDesc}>لم نتمكن من جلب مخرجات تحليل المشكلة المطلوبة.</p>
          <button type="button" className="btn" onClick={() => navigate('/problem')}>
            العودة للمشكلات
          </button>
        </div>
      </div>
    );
  }

  const domainText = analysis.domain ? (DOMAIN_AR[analysis.domain] ?? analysis.domain) : 'عام';

  const segments: ProofSegment[] = analysis.required_capabilities.map((cap, i) => ({
    id: cap.capability_id || `res-cap-${i}`,
    label: cap.name,
    state: i % 3 === 0 ? 'proven' : i % 3 === 1 ? 'claimed' : 'gap',
  }));

  return (
    <div className={styles.page} dir="rtl">
      <PageHeader
        back={{ label: 'العودة للمشكلات', onClick: () => navigate('/problem') }}
        eyebrow="نتائج التحليل الفني"
        title="مخرجات تحليل المشكلة"
        description="القدرات المطلوبة المستخرجة، اتجاه الحل المقترح، والمتطلبات الفنية المستنبطة."
        actions={
          <div className={styles.actionsRow}>
            <button
              type="button"
              className="btn sm ghost"
              onClick={() => setShowExplain(!showExplain)}
            >
              <Sparkles size={14} aria-hidden="true" />
              {showExplain ? 'إخفاء التفسير' : 'كيف نقرأ النتائج؟'}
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
        <section className={styles.drawer} aria-label="تفسير قراءة النتائج">
          <h3 className={styles.drawerTitle}>
            <Sparkles size={16} aria-hidden="true" />
            تفسير الذكاء الاصطناعي: قراءة نتائج التحليل
          </h3>
          <p style={{ margin: 0 }}>
            النتائج مقسمة إلى: <strong>القدرات المطلوبة</strong> (مع مستوى الإتقان، الأهمية، والسبب النصي المستخرج)،
            و<strong>اتجاه الحل والقيود</strong>. يمكنك الانتقال مباشرة للمطابقة للبحث عن أصحاب الأدلة الموثقة.
          </p>
        </section>
      )}

      {/* ═══ ملخص واضح واحد (One Clear Summary) ═══ */}
      <section className={styles.strongSummary} aria-labelledby="results-summary-title">
        <div className={styles.summaryHead}>
          <div>
            <h2 id="results-summary-title" className={styles.summaryTitle}>
              {analysis.problem_summary || 'ملخص تحليل المشكلة'}
            </h2>
            {analysis.solution_direction && (
              <p className={styles.summaryDesc}>{analysis.solution_direction}</p>
            )}
          </div>
          <span className={styles.badgeLevel} data-level="advanced">
            مُحللة بالكامل
          </span>
        </div>

        <div className={styles.summaryMeta}>
          <span>
            <b>النطاق:</b> {domainText}
          </span>
          {analysis.project_type && (
            <span>
              <b>نوع الحل:</b> {analysis.project_type}
            </span>
          )}
          <span>
            <b>القدرات:</b> <span className="num">{analysis.required_capabilities.length}</span> قدرات مستخرجة
          </span>
          <span>
            <b>تاريخ التحليل:</b>{' '}
            <span className="num">
              {new Date(analysis.created_at).toLocaleDateString('ar-u-nu-latn', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </span>
          </span>
        </div>
      </section>

      {/* ═══ سجل القدرات المستخرجة مع شريط الإثبات ═══ */}
      <section className={styles.card} aria-labelledby="results-caps-title">
        <div className={styles.cardHead}>
          <div>
            <h2 id="results-caps-title" className={styles.cardTitle}>
              <FileText size={18} aria-hidden="true" />
              القدرات المطلوبة المستخرجة
            </h2>
            <p className={styles.cardSub}>
              كل قدرة تم ربطها بسبب واضح من وصفك الأصلي.
            </p>
          </div>
          <span className="num" style={{ fontWeight: 700, color: 'var(--ink-2)' }}>
            {analysis.required_capabilities.length} قدرات
          </span>
        </div>

        {segments.length > 0 && (
          <ProofStrip segments={segments} label="تغطية قدرات المشكلة بدليل" legend />
        )}

        <ul className={styles.capabilityLedger} aria-label="قائمة القدرات المستخرجة">
          {analysis.required_capabilities.map((cap, idx) => {
            const rawLevel = String(cap.required_level || '').toUpperCase();
            const levelLabel = displayLabel(rawLevel);
            const levelKey = rawLevel.toLowerCase();

            return (
              <li key={cap.capability_id || idx} className={styles.capRow}>
                <span className={styles.capIndex} aria-hidden="true">
                  <span className="num">{idx + 1}</span>
                </span>

                <div className={styles.capMain}>
                  <div className={styles.capTitleRow}>
                    <span className={styles.capName}>{cap.name}</span>
                    {cap.category && <span className={styles.capCategory}>{cap.category}</span>}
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
                      onClick={() => handleCopy(cap.reason || '', `res-cap-${idx}`)}
                      aria-label={`نسخ سبب قدرة ${cap.name}`}
                    >
                      <Copy size={12} aria-hidden="true" />
                      {copying === `res-cap-${idx}` ? 'تم النسخ' : 'نسخ السبب'}
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ═══ تفاصيل المتطلبات الفنية والقيود ═══ */}
      <section className={styles.card} aria-labelledby="analysis-output-title">
        <h2 id="analysis-output-title" className={styles.cardTitle}>
          <Sparkles size={18} aria-hidden="true" />
          المتطلبات التقنية والقيود
        </h2>

        <div className={styles.analysisGrid}>
          {analysis.target_users.length > 0 && (
            <div className={styles.analysisBlock}>
              <h3 className={styles.analysisBlockTitle}>المستخدمون المستهدفون</h3>
              <ul className={styles.analysisBlockList}>
                {analysis.target_users.map((u, i) => (
                  <li key={i}>{u}</li>
                ))}
              </ul>
            </div>
          )}

          {analysis.technical_requirements.length > 0 && (
            <div className={styles.analysisBlock}>
              <h3 className={styles.analysisBlockTitle}>المتطلبات التقنية</h3>
              <ul className={styles.analysisBlockList}>
                {analysis.technical_requirements.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>
          )}

          {analysis.potential_features.length > 0 && (
            <div className={styles.analysisBlock}>
              <h3 className={styles.analysisBlockTitle}>الميزات المقترحة</h3>
              <ul className={styles.analysisBlockList}>
                {analysis.potential_features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          )}

          {analysis.constraints.length > 0 && (
            <div className={styles.analysisBlock}>
              <h3 className={styles.analysisBlockTitle}>القيود المحددة</h3>
              <ul className={styles.analysisBlockList}>
                {analysis.constraints.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* ═══ الإجراء الرئيسي الأوحد ═══ */}
      <footer className={styles.formFoot}>
        <button
          type="button"
          className="btn lg"
          onClick={handleStartMatching}
        >
          <Search size={16} aria-hidden="true" />
          بدء المطابقة مع المرشحين
        </button>
        <button
          type="button"
          className="btn lg ghost"
          onClick={handleProceedToCapabilities}
        >
          <CheckCircle size={16} aria-hidden="true" />
          متابعة للقدرات
        </button>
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

export default M15ResultsPage;
