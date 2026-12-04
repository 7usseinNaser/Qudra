<<<<<<< HEAD
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, RefreshCw } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { QudraStore } from '../../../services/store';
import { GitHubRepo } from '../../../services/types';
import { Button } from '../../../components/ui/Button';
import { SocialProfilesService } from '../../../services/social-profiles.service';
import { RemoteProfileAnalysis } from '../../../services/api';

export const GitHubResultsPage: React.FC = () => {
  const navigate = useNavigate();
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [consent, setConsent] = useState(false);
  const [linkedinContext, setLinkedinContext] = useState('');
  const [analysis, setAnalysis] = useState<RemoteProfileAnalysis | null>(null);
  const [analysisError, setAnalysisError] = useState('');
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    setRepos(QudraStore.getGitHubRepos().filter(repo => repo.isSelected && repo.publicReview));
  }, []);

  const languageTotals = new Map<string, number>();
  for (const repo of repos) {
    for (const language of repo.publicReview?.languages || []) {
      languageTotals.set(language.name, (languageTotals.get(language.name) || 0) + language.bytes);
    }
  }
  const languageSummary = [...languageTotals.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);

  const submitAnalysis = async () => {
    setAnalyzing(true);
    setAnalysisError('');
    setAnalysis(null);
    try {
      setAnalysis(await SocialProfilesService.analyzeGithub(repos.slice(0, 3).map(repo => repo.fullName), linkedinContext));
    } catch (error) {
      setAnalysisError(error instanceof Error ? error.message : 'تعذر إنشاء المراجعة. حاول لاحقاً.');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <main style={{ maxWidth: '54rem', margin: '0 auto', padding: '2rem 1.25rem 5rem' }} dir="rtl">
      <div style={{ marginBottom: '1.75rem' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'var(--surface-2)', color: 'var(--ink-2)', padding: '0.3rem 0.75rem', borderRadius: '999px', fontSize: '0.8rem', marginBottom: '0.75rem' }}>
          <RefreshCw size={15} aria-hidden="true" /> بيانات جُمعت من GitHub
        </span>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, margin: '0 0 0.35rem' }}>ملخص المستودعات المحددة</h1>
        <p style={{ color: 'var(--ink-2)', fontSize: '0.95rem', lineHeight: 1.6 }}>
          يعرض هذا الملخص لغات البرمجة وعناوين README التي جلبها التطبيق من مستودعاتك العامة المحددة.
        </p>
      </div>

      {!repos.length ? (
        <div role="status" style={cardStyle}>
          <p style={{ marginTop: 0 }}>لا توجد نتائج محفوظة في هذا المتصفح. ارجع واختر مستودعات ثم اجلب ملخصها.</p>
          <Button variant="proof" size="md" onClick={() => navigate(ROUTES.GITHUB_CONNECT)} leftIcon={<ArrowLeft size={16} />}>العودة إلى ربط GitHub</Button>
        </div>
      ) : (
        <>
          <section style={cardStyle} aria-labelledby="language-summary-title">
            <h2 id="language-summary-title" style={{ margin: '0 0 0.7rem', fontSize: '1.1rem' }}>لغات الملفات التي أبلغ عنها GitHub</h2>
            {languageSummary.length ? (
              <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', listStyle: 'none', padding: 0, margin: 0 }}>
                {languageSummary.map(([language, bytes]) => (
                  <li key={language} style={languageTagStyle}>{language} · {formatBytes(bytes)}</li>
                ))}
              </ul>
            ) : <p className="note">لم تتوفر بيانات لغات لهذه المستودعات.</p>}
          </section>

          <div style={{ display: 'grid', gap: '0.9rem' }}>
            {repos.map(repo => (
              <article key={repo.id} style={cardStyle}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
                  <div>
                    <h2 style={{ fontSize: '1.1rem', margin: '0 0 0.2rem' }}>{repo.name}</h2>
                    <a href={`https://github.com/${repo.fullName}`} target="_blank" rel="noreferrer" style={linkStyle}>
                      {repo.fullName} <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </div>
                  <button type="button" className="btn ghost" onClick={() => navigate(ROUTES.GITHUB_REPO_DETAIL.replace(':id', repo.id))}>
                    تفاصيل الملخص
                  </button>
                </div>
                {repo.description && <p style={{ margin: '0.65rem 0', color: 'var(--ink-2)', lineHeight: 1.55 }}>{repo.description}</p>}
                <p style={{ margin: '0.4rem 0', fontSize: '0.85rem' }}>
                  README: {repo.publicReview?.readmeAvailable ? 'موجود' : 'لم يُعثر عليه'} · {repo.publicReview?.languages.length || 0} لغات · {repo.starsCount} نجمة · آخر تحديث {new Date(repo.updatedAt).toLocaleDateString('ar')}
                </p>
                {!!repo.publicReview?.readmeHeadings.length && (
                  <details style={{ marginTop: '0.4rem' }}>
                    <summary style={{ cursor: 'pointer', fontSize: '0.86rem' }}>عناوين README التي تم جلبها ({repo.publicReview.readmeHeadings.length})</summary>
                    <ul style={{ lineHeight: 1.7, marginBottom: 0 }}>
                      {repo.publicReview.readmeHeadings.map((heading, index) => <li key={`${repo.id}-${index}`}>{heading}</li>)}
                    </ul>
                  </details>
                )}
              </article>
            ))}
          </div>

          <p style={{ ...cardStyle, marginTop: '1rem', fontSize: '0.88rem', lineHeight: 1.65 }}>
            هذه مؤشرات عن محتوى عام وليست تقييمًا لمستوى الشخص أو إثباتًا أن الحساب يعود إليه. لا تُنشأ قدرة مبرهنة أو درجة من هذه المعلومات وحدها.
          </p>
          <section style={{ ...cardStyle, marginTop: '1rem' }} aria-labelledby="ai-review-title">
            <h2 id="ai-review-title" style={{ marginTop: 0 }}>مسودة مراجعة أدلة بمساعدة Gemini</h2>
            <p style={{ lineHeight: 1.65, color: 'var(--ink-2)' }}>
              ستُرسل ملفات نصية من أول ثلاثة مستودعات محددة إلى Google Gemini لإنشاء ملخص بمراجع مقتبسة. لن تُرسل مستودعات خاصة، ولا تُحفظ الملفات أو المسودة على الخادم. هذه المسودة لا تثبت الهوية أو ملكية الحساب ولا تمنح درجة مهارة.
            </p>
            <label htmlFor="linkedin-context" style={{ display: 'block', marginBottom: '.45rem' }}>معلومات LinkedIn يدويًا (اختياري؛ تُرسل كما أدخلتها وليست موثقة)</label>
            <textarea id="linkedin-context" value={linkedinContext} maxLength={12000} onChange={event => setLinkedinContext(event.target.value)} rows={5} style={{ width: '100%', padding: '.7rem', borderRadius: '8px', border: '1px solid var(--line)', background: 'var(--surface)', color: 'var(--ink)' }} />
            <label style={{ display: 'flex', gap: '.55rem', alignItems: 'flex-start', margin: '1rem 0', lineHeight: 1.6 }}>
              <input type="checkbox" checked={consent} onChange={event => setConsent(event.target.checked)} />
              أوافق على إرسال الملفات العامة المختارة والنص اليدوي أعلاه إلى Google Gemini لإنشاء هذه المسودة.
            </label>
            <Button variant="proof" size="md" disabled={!consent || analyzing} onClick={submitAnalysis}>
              {analyzing ? 'جارٍ إعداد المسودة…' : 'إنشاء مسودة مراجعة الأدلة'}
            </Button>
            <p role="status" style={{ color: 'var(--danger, #b42318)' }}>{analysisError}</p>
            {analysis && <div style={{ marginTop: '1.2rem' }}>
              <h3>مسودة للمراجعة البشرية · {new Date(analysis.generated_at).toLocaleString('ar')}</h3>
              <p>{analysis.summary}</p>
              {analysis.findings.map((finding, index) => <article key={`${finding.capability}-${index}`} style={{ borderTop: '1px solid var(--line)', padding: '.8rem 0' }}>
                <h4 style={{ margin: '0 0 .3rem' }}>{finding.capability}</h4>
                <p>{finding.observation}</p>
                <ul>{finding.citations.map((citation, citationIndex) => <li key={citationIndex}>
                  <blockquote style={{ margin: '.4rem 0' }}>“{citation.excerpt}”</blockquote>
                  {citation.source_url ? <a href={citation.source_url} target="_blank" rel="noreferrer">{citation.source_label}</a> : citation.source_label}
                </li>)}</ul>
              </article>)}
              <h4>حدود المراجعة</h4><ul>{analysis.limitations.map((limitation, index) => <li key={index}>{limitation}</li>)}</ul>
            </div>}
          </section>
          <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap', marginTop: '1rem' }}>
            <Button variant="proof" size="md" onClick={() => navigate(ROUTES.SOURCES)} leftIcon={<ArrowLeft size={16} />}>العودة إلى مصادر الملف</Button>
            <Button variant="ghost" size="md" onClick={() => navigate(ROUTES.GITHUB_SELECT)}>مراجعة اختيار المستودعات</Button>
          </div>
        </>
      )}
    </main>
  );
};

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} بايت`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} كيلوبايت`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} ميغابايت`;
}

const cardStyle = { background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: '14px', padding: '1.2rem 1.35rem', boxShadow: 'var(--shadow)' } as const;
const languageTagStyle = { background: 'var(--surface-2)', border: '1px solid var(--line-soft)', borderRadius: '999px', padding: '0.4rem 0.7rem', fontSize: '0.83rem' } as const;
const linkStyle = { display: 'inline-flex', alignItems: 'center', gap: '0.3rem', direction: 'ltr', color: 'var(--proof-text)', fontSize: '0.84rem', textDecoration: 'none' } as const;

=======
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Sparkles, ArrowLeft } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { INITIAL_CAPABILITIES } from '../../../services/mock-data';
import { CapabilityCard } from '../../../components/domain/CapabilityCard';
import { Button } from '../../../components/ui/Button';

export const GitHubResultsPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: '54rem', margin: '0 auto', padding: '2rem 1.25rem 5rem' }} dir="rtl">
      <div style={{ marginBottom: '1.75rem' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          background: 'var(--proof-tint)',
          color: 'var(--proof-text)',
          padding: '0.3rem 0.75rem',
          borderRadius: '999px',
          fontSize: '0.8rem',
          fontWeight: 600,
          marginBottom: '0.75rem'
        }}>
          <CheckCircle2 size={16} />
          <span>تم اعتماد الأدلة بنجاح</span>
        </div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, margin: '0 0 0.35rem' }}>
          الكفاءات المبرهنة من مستودعاتك
        </h1>
        <p style={{ color: 'var(--ink-2)', fontSize: '0.95rem' }}>
          استخرج محرك التحليل 4 مهارات رئيسية مدعومة بـ 21,350 سطر برمجي ومراجعات كود حية.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.15rem', marginBottom: '2.5rem' }}>
        {INITIAL_CAPABILITIES.slice(0, 4).map(cap => (
          <CapabilityCard
            key={cap.id}
            capability={cap}
            onClick={() => navigate(`/profile/master/${cap.id}`)}
          />
        ))}
      </div>

      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--line)',
        borderRadius: '16px',
        padding: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        boxShadow: 'var(--shadow)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '10px',
            background: 'var(--proof-tint)',
            color: 'var(--proof-text)',
            display: 'grid',
            placeItems: 'center'
          }}>
            <Sparkles size={22} />
          </div>
          <div>
            <h4 style={{ margin: '0 0 0.2rem', fontSize: '1.05rem', fontWeight: 700 }}>
              تم تحديث الـ Master Profile الخاص بك
            </h4>
            <span style={{ fontSize: '0.84rem', color: 'var(--ink-2)' }}>
              أصبحت مهاراتك الآن قابلة للتفسير والمطابقة الدقيقة مع أصحاب المشكلات.
            </span>
          </div>
        </div>

        <Button
          variant="proof"
          size="md"
          onClick={() => navigate(ROUTES.MASTER_PROFILE)}
          rightIcon={<ArrowLeft size={16} />}
        >
          الانتقال إلى الـ Master Profile
        </Button>
      </div>
    </div>
  );
};

>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
export default GitHubResultsPage;
