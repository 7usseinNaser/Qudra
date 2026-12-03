import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './m17.module.css';
import { ROUTES } from '../../../constants/routes';
import { ArrowRight, Target, CheckCircle, AlertCircle, Clock, Sparkles, AlertTriangle, Building, Briefcase, Swords, Building2 } from 'lucide-react';

interface MatchResult {
  id: string;
  opportunityId: string;
  opportunityTitle: string;
  organization: string;
  type: 'project' | 'challenge' | 'job';
  matchScore: number;
  status: 'READY' | 'NEAR' | 'FAR';
  provenCount: number;
  gapCount: number;
  summary: string;
  strengths: string[];
  gaps: string[];
  appliedAt: string;
}

const TYPE_CONFIG = {
  project: { label: 'مشروع', icon: Briefcase },
  challenge: { label: 'تحدٍّ', icon: Swords },
  job: { label: 'وظيفة', icon: Building2 },
};

const MOCK_RESULTS: MatchResult[] = [
  {
    id: 'mr_1',
    opportunityId: 'opp_1',
    opportunityTitle: 'تطوير بنية REST API لمعالجة الصوتيات',
    organization: 'مختبرات الابتكار الرقمي',
    type: 'project',
    matchScore: 92,
    status: 'READY',
    provenCount: 4,
    gapCount: 0,
    summary: 'ملفك يغطي جميع المتطلبات بأدلة مثبتة في كودك ومستودعاتك الحقيقية.',
    strengths: [
      'إثبات عملي لـ FastAPI مع اختبارات كود موثقة',
      'استعلامات PostgreSQL متقدمة موثقة بمشروع إنتاجي',
      'خبرة في إدارة الحاويات عبر ملفات إعداد حقيقية',
    ],
    gaps: [],
    appliedAt: '2026-09-10T10:00:00Z',
  },
  {
    id: 'mr_2',
    opportunityId: 'opp_2',
    opportunityTitle: 'هندسة واجهات نظام إدارة المسابقات',
    organization: 'حاضنة التكنولوجيا والابتكار',
    type: 'challenge',
    matchScore: 88,
    status: 'NEAR',
    provenCount: 3,
    gapCount: 1,
    summary: 'معمارية الواجهات وTypeScript مثبتان بقوة. فجوة واحدة في اختبارات الأداء يمكن سدّها بتحدٍّ عملي.',
    strengths: [
      'منصة واجهات موثقة بآلاف أسطر الكود المثبت',
      'معمارية مكونات نظيفة مع إمكانية وصول كاملة',
      'خبرة سابقة في لوحات تحكم تحليلية',
    ],
    gaps: ['اختبارات أداء الواجهة تحت الضغط'],
    appliedAt: '2026-09-12T14:00:00Z',
  },
  {
    id: 'mr_3',
    opportunityId: 'opp_3',
    opportunityTitle: 'بناء نظام البحث الدلالي للوثائق التقنية',
    organization: 'مركز أبحاث الذكاء الاصطناعي',
    type: 'project',
    matchScore: 71,
    status: 'FAR',
    provenCount: 1,
    gapCount: 3,
    summary: 'أساس متين في قواعد البيانات، مع فجوات في معالجة اللغات الطبيعية تحتاج أدلة جديدة.',
    strengths: ['استعلامات قواعد بيانات معقدة موثقة', 'فهم جيد لقواعد البيانات المتجهية'],
    gaps: [
      'معالجة اللغات الطبيعية — يتطلب مشروعاً إنتاجياً',
      'قواعد البيانات المتجهية — خبرة تطبيقية عملية',
      'واجهات البحث الدلالي — غير مثبتة بعد',
    ],
    appliedAt: '2026-09-15T09:00:00Z',
  },
];

export const M17ResultsPage: React.FC = () => {
  const navigate = useNavigate();
  const [results, setResults] = useState<MatchResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadResults = async () => {
      setLoading(true);
      await new Promise((res) => setTimeout(res, 300));
      setResults(MOCK_RESULTS);
      setLoading(false);
    };
    loadResults();
  }, []);

  const readyCount = results.filter((r) => r.status === 'READY').length;
  const nearCount = results.filter((r) => r.status === 'NEAR').length;
  const farCount = results.filter((r) => r.status === 'FAR').length;

  return (
    <div className={styles.container} dir="rtl">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <button
          type="button"
          className="btn ghost sm"
          onClick={() => navigate(ROUTES.M17_OVERVIEW)}
        >
          <ArrowRight size={15} aria-hidden="true" /> العودة للفرص
        </button>

        <button
          type="button"
          className="btn ghost sm"
          onClick={() => navigate(ROUTES.M17_CREATE)}
        >
          نشر فرصة جديدة
        </button>
      </div>

      <header className={styles.head}>
        <h1 className={styles.title}>نتائج مطابقة الفرص</h1>
        <p className={styles.subtitle}>
          بطاقات المطابقة مع أسباب التقييم الدقيق لكل فرصة بناءً على أدلتك المثبتة.
        </p>
      </header>

      {/* ═══ بطاقات الإحصاء ═══ */}
      <div className={styles.grid3} style={{ marginBlock: '1.5rem' }}>
        <div className={styles.metricBox}>
          <span className={styles.metricLabel}>جاهز للتقديم</span>
          <span className={styles.metricValue} style={{ color: 'var(--proof-text)' }}>
            <span className="num">{readyCount}</span>
          </span>
          <span className={styles.metricHint}>تغطية كاملة للمتطلبات بأدلة مثبتة</span>
        </div>
        <div className={styles.metricBox}>
          <span className={styles.metricLabel}>قريب من الاكتمال</span>
          <span className={styles.metricValue} style={{ color: 'var(--gap-text)' }}>
            <span className="num">{nearCount}</span>
          </span>
          <span className={styles.metricHint}>فجوات بسيطة يمكن سدها سريعاً</span>
        </div>
        <div className={styles.metricBox}>
          <span className={styles.metricLabel}>يحتاج تطوير قدرات</span>
          <span className={styles.metricValue} style={{ color: 'var(--ink-3)' }}>
            <span className="num">{farCount}</span>
          </span>
          <span className={styles.metricHint}>تتطلب بناء قدرات وتقديم أدلة جديدة</span>
        </div>
      </div>

      {loading ? (
        <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--ink-2)' }}>
          جاري تحميل النتائج...
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {results.map((result) => {
            const TypeIcon = TYPE_CONFIG[result.type]?.icon || Briefcase;
            const typeLabel = TYPE_CONFIG[result.type]?.label || 'فرصة';

            return (
              <div key={result.id} className={styles.resultCard}>
                <div className={styles.resultCardHeader}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.35rem', flexWrap: 'wrap' }}>
                      <span className={styles.kind}>
                        <TypeIcon size={12} aria-hidden="true" /> {typeLabel}
                      </span>
                      <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700, color: 'var(--ink)' }}>
                        {result.opportunityTitle}
                      </h2>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          fontSize: 'var(--t-micro)',
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: 'var(--r-pill)',
                          background:
                            result.status === 'READY'
                              ? 'var(--proof-tint)'
                              : result.status === 'NEAR'
                              ? 'var(--gap-tint)'
                              : 'var(--surface-2)',
                          color:
                            result.status === 'READY'
                              ? 'var(--proof-text)'
                              : result.status === 'NEAR'
                              ? 'var(--gap-text)'
                              : 'var(--ink-2)',
                        }}
                      >
                        {result.status === 'READY' && <CheckCircle size={12} aria-hidden="true" />}
                        {result.status === 'NEAR' && <Clock size={12} aria-hidden="true" />}
                        {result.status === 'FAR' && <AlertCircle size={12} aria-hidden="true" />}
                        {result.status === 'READY' && 'جاهز للتقديم'}
                        {result.status === 'NEAR' && 'قريب'}
                        {result.status === 'FAR' && 'يحتاج أدلة'}
                      </span>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.85rem', color: 'var(--ink-2)' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Building size={13} aria-hidden="true" /> {result.organization}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Target size={13} aria-hidden="true" /> مطابقة: <strong className="num">{result.matchScore}%</strong>
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--proof-text)' }}>
                        <CheckCircle size={13} aria-hidden="true" /> مثبت: <strong className="num">{result.provenCount}</strong>
                      </span>
                      {result.gapCount > 0 && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--gap-text)' }}>
                          <AlertTriangle size={13} aria-hidden="true" /> ينقصك: <strong className="num">{result.gapCount}</strong>
                        </span>
                      )}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <button
                      type="button"
                      className="btn ghost sm"
                      onClick={() => navigate(ROUTES.M17_DETAILS.replace(':id', result.opportunityId))}
                    >
                      عرض التفاصيل
                    </button>
                    {result.status === 'READY' && (
                      <button
                        type="button"
                        className="btn sm"
                        onClick={() => navigate(ROUTES.M17_DETAILS.replace(':id', result.opportunityId))}
                      >
                        قدّم بأدلتك
                      </button>
                    )}
                    {result.status === 'NEAR' && (
                      <button
                        type="button"
                        className="btn ghost sm"
                        onClick={() => navigate('/next/overview')}
                      >
                        سد الفجوات
                      </button>
                    )}
                  </div>
                </div>

                <div style={{ marginBlock: '0.75rem' }}>
                  <p style={{ margin: 0, color: 'var(--ink-2)', lineHeight: 1.6, fontSize: '0.9rem' }}>
                    {result.summary}
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem', marginTop: '0.75rem' }}>
                  {result.strengths.length > 0 && (
                    <div style={{ background: 'var(--surface-2)', border: '1px solid var(--line-soft)', borderRadius: '8px', padding: '0.75rem' }}>
                      <div style={{ fontWeight: 700, color: 'var(--proof-text)', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem' }}>
                        <CheckCircle size={14} aria-hidden="true" /> نقاط القوة المثبتة ({result.strengths.length})
                      </div>
                      <ul style={{ margin: 0, paddingInlineStart: '1.2rem', fontSize: '0.82rem', color: 'var(--ink-2)', lineHeight: 1.7 }}>
                        {result.strengths.map((s, i) => <li key={i}>{s}</li>)}
                      </ul>
                    </div>
                  )}
                  {result.gaps.length > 0 && (
                    <div style={{ background: 'var(--surface-2)', border: '1px solid var(--line-soft)', borderRadius: '8px', padding: '0.75rem' }}>
                      <div style={{ fontWeight: 700, color: 'var(--gap-text)', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem' }}>
                        <AlertTriangle size={14} aria-hidden="true" /> الفجوات ({result.gaps.length})
                      </div>
                      <ul style={{ margin: 0, paddingInlineStart: '1.2rem', fontSize: '0.82rem', color: 'var(--ink-2)', lineHeight: 1.7 }}>
                        {result.gaps.map((g, i) => <li key={i}>{g}</li>)}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ═══ الخطوات التالية ═══ */}
      <div className={styles.card} style={{ marginTop: '1.5rem' }}>
        <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--ink)', margin: '0 0 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles size={18} style={{ color: 'var(--proof-text)' }} aria-hidden="true" />
          الخطوات المقترحة
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
          <div style={{ padding: '1rem', background: 'var(--surface-2)', border: '1px solid var(--line-soft)', borderRadius: '10px' }}>
            <div style={{ fontWeight: 700, color: 'var(--ink)', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem' }}>
              <CheckCircle size={16} style={{ color: 'var(--proof-text)' }} aria-hidden="true" />
              الفرص الجاهزة
            </div>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--ink-2)', lineHeight: 1.6 }}>
              لديك {readyCount} فرص مؤكدة المطابقة. قدّم طلبك بأدلتك الموثقة مباشرة.
            </p>
          </div>
          <div style={{ padding: '1rem', background: 'var(--surface-2)', border: '1px solid var(--line-soft)', borderRadius: '10px' }}>
            <div style={{ fontWeight: 700, color: 'var(--ink)', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem' }}>
              <Clock size={16} style={{ color: 'var(--gap-text)' }} aria-hidden="true" />
              الفرص القريبة
            </div>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--ink-2)', lineHeight: 1.6 }}>
              {nearCount} فرص تفصلك عنها فجوة واحدة فقط. اطلع على المسار المقترح لسدها.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default M17ResultsPage;
