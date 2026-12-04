<<<<<<< HEAD
import { FormEvent, useEffect, useState } from 'react';
import { ExternalLink, RefreshCw, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import { GithubIcon, LinkedinIcon } from '../../../components/ui';
import styles from '../ProfilePage.module.css';
import {
  fetchGitHubPublicSnapshot,
  GitHubPublicProfileSnapshot,
  normalizeGitHubProfileUrl,
  normalizeLinkedInProfileUrl,
  SocialProfilesService,
} from '../../../services/social-profiles.service';
import { QudraStore } from '../../../services/store';
import { GitHubService } from '../../../services/github.service';

export function SourcesTab() {
  const [githubUrl, setGithubUrl] = useState('');
  const [savedGitHubUrl, setSavedGitHubUrl] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [allowGitHubRead, setAllowGitHubRead] = useState(false);
  const [snapshot, setSnapshot] = useState<GitHubPublicProfileSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    SocialProfilesService.get()
      .then(profiles => {
        if (!active) return;
        setGithubUrl(profiles.github_profile_url || '');
        setSavedGitHubUrl(profiles.github_profile_url || '');
        setLinkedinUrl(profiles.linkedin_profile_url || '');
      })
      .catch(() => {
        if (active) setError('تعذر تحميل روابط الحسابات من الخادم. تحقق من اتصالك ثم أعد المحاولة.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const handleSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setNotice(null);
    setSnapshot(null);
    setSaving(true);

    try {
      const github = githubUrl.trim() ? normalizeGitHubProfileUrl(githubUrl) : null;
      const linkedin = linkedinUrl.trim() ? normalizeLinkedInProfileUrl(linkedinUrl) : null;
      const saved = await SocialProfilesService.save({
        github_profile_url: github,
        linkedin_profile_url: linkedin,
      });
      if ((saved.github_profile_url || '') !== savedGitHubUrl) clearCachedGitHubData();
      setGithubUrl(saved.github_profile_url || '');
      setSavedGitHubUrl(saved.github_profile_url || '');
      setLinkedinUrl(saved.linkedin_profile_url || '');
      setNotice('تم حفظ روابط الحسابات في ملفك.');

      if (allowGitHubRead && saved.github_profile_url) {
        setScanning(true);
        try {
          setSnapshot(await fetchGitHubPublicSnapshot(saved.github_profile_url));
        } catch (scanError) {
          setError(scanError instanceof Error ? scanError.message : 'تعذر قراءة بيانات GitHub العامة.');
        } finally {
          setScanning(false);
        }
      }
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'تعذر حفظ روابط الحسابات.');
    } finally {
      setSaving(false);
    }
  };

  const refreshGitHub = async () => {
    if (!githubUrl) return;
    setError(null);
    setNotice(null);
    setScanning(true);
    try {
      setSnapshot(await fetchGitHubPublicSnapshot(githubUrl));
      setNotice('تم تحديث ملخص GitHub من بياناته العامة.');
    } catch (scanError) {
      setError(scanError instanceof Error ? scanError.message : 'تعذر قراءة بيانات GitHub العامة.');
    } finally {
      setScanning(false);
    }
  };

  const clearGitHub = async () => {
    setError(null);
    setNotice(null);
    setSaving(true);
    try {
      const saved = await SocialProfilesService.save({ github_profile_url: null });
      clearCachedGitHubData();
      setGithubUrl(saved.github_profile_url || '');
      setSavedGitHubUrl(saved.github_profile_url || '');
      setSnapshot(null);
      setNotice('تم حذف رابط GitHub من ملفك.');
    } catch (removeError) {
      setError(removeError instanceof Error ? removeError.message : 'تعذر حذف الرابط.');
    } finally {
      setSaving(false);
    }
  };

  const clearLinkedIn = async () => {
    setError(null);
    setNotice(null);
    setSaving(true);
    try {
      const saved = await SocialProfilesService.save({ linkedin_profile_url: null });
      setLinkedinUrl(saved.linkedin_profile_url || '');
      setNotice('تم حذف رابط LinkedIn من ملفك.');
    } catch (removeError) {
      setError(removeError instanceof Error ? removeError.message : 'تعذر حذف الرابط.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="screen" id="u0" dir="rtl">
      <div className={styles.headrow}>
        <div>
          <span className={styles.eyebrow}>Evidence Sources</span>
          <h1 className={styles.scrt}>أضف مصادر ملفك المهني</h1>
          <p className={styles.scrp}>
            أضف روابطك حتى نستند إلى معلومات واضحة عند بناء ملف القدرات. يمكنك تعديلها أو حذفها لاحقاً.
=======
import { useState } from 'react'
import styles from '../ProfilePage.module.css'

interface SourceItem {
  name: string
  linked: boolean
  status: string
  action: string
  output: string
}

const SOURCES: SourceItem[] = [
  { name: 'GitHub', linked: true, status: 'متصل باسم qudra-org · فُحص قبل ساعتين', action: 'إدارة', output: 'أنتج 3 مستودعات موثّقة و12 التزامًا مفحوصًا.' },
  { name: 'LeetCode', linked: true, status: 'متصل باسم mash · محدّث في 2026-06', action: 'إدارة', output: 'أنتج تقييم خوارزميات بدرجة 70%.' },
  { name: 'مشاريع العملاء الفعلية', linked: true, status: 'موثقة عبر المنصة · مشروعان معتمدان', action: 'إدارة', output: 'أنتج أدلة في التكامل مع الواجهة وتسليم المواعيد.' },
  { name: 'الشهادات والتقييم الذاتي', linked: false, status: 'شهادة واحدة مسجلة · مستوى إثبات: ذاتي', action: 'إضافة', output: 'الشهادات القديمة تفقد وزنها تدريجيًا ما لم تُسند بمشروع عملي.' },
]

export function SourcesTab() {
  const [managingSource, setManagingSource] = useState<string | null>(null)
  const [addingSource, setAddingSource] = useState(false)

  const handleAction = (s: SourceItem) => {
    if (s.linked) {
      setManagingSource(s.name)
    } else {
      setAddingSource(true)
    }
  }

  return (
    <section className="screen" id="u0">
      <div className={styles.headrow}>
        <div>
          <span className={styles.eyebrow}>Evidence Sources</span>
          <h1 className={styles.scrt}>من أين تأتي أدلتك</h1>
          <p className={styles.scrp}>
            لا تكتب مهاراتك — اربط حساباتك ودع مشاريعك تتكلم. نفحص البنية ونحدّث ملفك آليًا.
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
          </p>
        </div>
      </div>

<<<<<<< HEAD
      {error && <div role="alert" style={messageStyle('error')}>{error}</div>}
      {notice && <div role="status" aria-live="polite" style={messageStyle('success')}>{notice}</div>}

      <form onSubmit={handleSave} className="box" style={cardStyle}>
        <h2 style={headingStyle}><GithubIcon size={20} /> حساب GitHub</h2>
        <label htmlFor="github-profile-url" style={labelStyle}>رابط الحساب العام</label>
        <input
          id="github-profile-url"
          type="url"
          inputMode="url"
          autoComplete="url"
          dir="ltr"
          placeholder="https://github.com/username"
          value={githubUrl}
          onChange={event => setGithubUrl(event.target.value)}
          maxLength={500}
          disabled={loading || saving}
          style={inputStyle}
        />
        <label style={consentStyle}>
          <input
            type="checkbox"
            checked={allowGitHubRead}
            onChange={event => setAllowGitHubRead(event.target.checked)}
            disabled={loading || saving || scanning}
          />
          <span>أوافق على الاتصال بـ GitHub وقراءة بيانات مستودعاتي العامة لعرض ملخصها هنا.</span>
        </label>
        <p className="note" style={noteStyle}>
          نقرأ عدد المستودعات العامة ولغاتها وتواريخ تحديثها ونجومها فقط. لا نطلب كلمة مرور GitHub أو رمز وصول، ولا نفتح المستودعات الخاصة.
        </p>
        <Link to={ROUTES.GITHUB_CONNECT} className="btn ghost" style={{ justifySelf: 'start', marginTop: '0.25rem' }}>
          اختيار مستودعات GitHub وعرض ملخصها
        </Link>
        <p className="note" style={noteStyle}>
          ملخص GitHub مؤقت لهذه الجلسة ولا يُحفظ في قاعدة البيانات؛ نطلب حتى آخر 100 مستودع حسب التحديث بسبب حد GitHub API.
        </p>

        <h2 style={{ ...headingStyle, marginTop: '1.5rem' }}><LinkedinIcon size={20} /> حساب LinkedIn</h2>
        <label htmlFor="linkedin-profile-url" style={labelStyle}>رابط ملفك العام</label>
        <input
          id="linkedin-profile-url"
          type="url"
          inputMode="url"
          autoComplete="url"
          dir="ltr"
          placeholder="https://www.linkedin.com/in/username"
          value={linkedinUrl}
          onChange={event => setLinkedinUrl(event.target.value)}
          maxLength={500}
          disabled={loading || saving}
          style={inputStyle}
        />
        <p className="note" style={noteStyle}>
          نحفظ الرابط الذي تقدمه فقط. LinkedIn لا يسمح لنا بقراءة تفاصيل الملف من الرابط وحده؛ أضف الخبرات أو السيرة من صفحة تعديل الملف عند رغبتك.
        </p>
        <Link to={ROUTES.PROFILE_EDIT} className="btn ghost" style={{ justifySelf: 'start', marginTop: '0.25rem' }}>
          إدخال خبراتي وسيرتي يدويًا
        </Link>

        <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap', marginTop: '1.25rem' }}>
          <button className="btn dark" type="submit" disabled={loading || saving || scanning}>
            {saving ? 'جارٍ الحفظ…' : allowGitHubRead && githubUrl ? 'حفظ وجلب ملخص GitHub' : 'حفظ الروابط'}
          </button>
          {githubUrl && <button className="btn ghost" type="button" onClick={clearGitHub} disabled={loading || saving || scanning}>حذف رابط GitHub</button>}
          {linkedinUrl && <button className="btn ghost" type="button" onClick={clearLinkedIn} disabled={loading || saving || scanning}>حذف رابط LinkedIn</button>}
        </div>
        {loading && <p className="note" style={noteStyle}>جارٍ تحميل روابطك المحفوظة…</p>}
        {!loading && !error && <p className="note" style={noteStyle}><ShieldCheck size={15} aria-hidden="true" /> تُحفظ الروابط على حسابك في قاعدة البيانات، ويمكنك حذف كل رابط بشكل مستقل.</p>}
      </form>

      {scanning && <div role="status" aria-live="polite" style={messageStyle('info')}>جارٍ جلب المعلومات العامة من GitHub…</div>}

      {snapshot && (
        <section className="box" aria-labelledby="github-summary-title" style={cardStyle}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <div>
              <h2 id="github-summary-title" style={headingStyle}>ملخص المعلومات العامة</h2>
              <a href={snapshot.profileUrl} target="_blank" rel="noreferrer" style={externalLinkStyle}>
                @{snapshot.username} <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
            <button className="btn ghost" type="button" onClick={refreshGitHub} disabled={scanning || saving}>
              <RefreshCw size={15} aria-hidden="true" /> تحديث البيانات
            </button>
          </div>
          <dl style={statsGridStyle}>
            <Stat label="المستودعات العامة" value={snapshot.publicRepos} />
            <Stat label="المتابعون" value={snapshot.followers} />
            <Stat label="يتابع" value={snapshot.following} />
            <Stat label="مستودعات يملكها دون forks" value={snapshot.repositories.length} />
          </dl>
          <h3 style={{ fontSize: '1rem', margin: '1rem 0 0.5rem' }}>اللغات الظاهرة في المستودعات العامة</h3>
          {snapshot.languages.length ? (
            <ul style={tagListStyle}>
              {snapshot.languages.map(language => <li key={language.name} style={tagStyle}>{language.name} · {language.repositories}</li>)}
            </ul>
          ) : <p className="note">لا توجد لغات مسجلة في مستودعات هذا الحساب.</p>}
          <h3 style={{ fontSize: '1rem', margin: '1rem 0 0.5rem' }}>أحدث المستودعات المملوكة</h3>
          {snapshot.repositories.length ? (
            <ul style={{ ...tagListStyle, display: 'grid' }}>
              {snapshot.repositories.slice(0, 5).map(repo => (
                <li key={repo.url} style={repoStyle}>
                  <a href={repo.url} target="_blank" rel="noreferrer" style={externalLinkStyle}>{repo.name}<ExternalLink size={13} aria-hidden="true" /></a>
                  <span>{repo.language || 'لغة غير محددة'} · {repo.stars} نجمة · آخر تحديث {new Date(repo.updatedAt).toLocaleDateString('ar')}</span>
                  {repo.description && <span>{repo.description}</span>}
                </li>
              ))}
            </ul>
          ) : <p className="note">لا توجد مستودعات عامة يملكها هذا الحساب؛ قد تظهر المستودعات المنسوخة (forks) في العدد الإجمالي فقط.</p>}
          <p className="note" style={{ ...noteStyle, marginTop: '1rem' }}>
            هذا ملخص لبيانات GitHub العامة، وليس درجة مهارة أو تحققاً من هوية صاحب الحساب. لا يحسب النظام حالياً درجة تقييم من هذه البيانات وحدها.
          </p>
        </section>
      )}
    </section>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return <div style={statStyle}><dt>{label}</dt><dd>{value.toLocaleString('ar')}</dd></div>;
}

function clearCachedGitHubData() {
  GitHubService.clearToken();
  QudraStore.setGitHubRepos([]);
  QudraStore.setGitHubConnected(false);
}

const cardStyle = { padding: '1.5rem', marginBottom: '1rem', display: 'grid', gap: '0.55rem' } as const;
const headingStyle = { display: 'flex', alignItems: 'center', gap: '0.55rem', margin: '0 0 0.35rem', fontSize: '1.1rem' } as const;
const labelStyle = { fontSize: '0.88rem', fontWeight: 600, marginTop: '0.35rem' } as const;
const inputStyle = { width: '100%', minHeight: '44px', border: '1px solid var(--line)', borderRadius: '8px', padding: '0.65rem 0.8rem', background: 'var(--surface-2)', color: 'var(--ink)', font: 'inherit' } as const;
const noteStyle = { display: 'flex', alignItems: 'flex-start', gap: '0.4rem', lineHeight: 1.6, margin: '0.2rem 0 0', fontSize: '0.82rem' } as const;
const consentStyle = { display: 'flex', gap: '0.55rem', alignItems: 'flex-start', marginTop: '0.65rem', fontSize: '0.86rem', lineHeight: 1.5, cursor: 'pointer' } as const;
const externalLinkStyle = { display: 'inline-flex', gap: '0.35rem', alignItems: 'center', direction: 'ltr', color: 'var(--proof-text)', textDecoration: 'none' } as const;
const statsGridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.65rem', margin: '1rem 0 0' } as const;
const statStyle = { background: 'var(--surface-2)', border: '1px solid var(--line-soft)', borderRadius: '10px', padding: '0.85rem' } as const;
const tagListStyle = { display: 'flex', flexWrap: 'wrap', gap: '0.5rem', listStyle: 'none', margin: 0, padding: 0 } as const;
const tagStyle = { border: '1px solid var(--line)', borderRadius: '999px', padding: '0.35rem 0.7rem', fontSize: '0.82rem' } as const;
const repoStyle = { display: 'grid', gap: '0.2rem', borderBottom: '1px solid var(--line-soft)', padding: '0.65rem 0', fontSize: '0.84rem' } as const;

function messageStyle(kind: 'error' | 'success' | 'info') {
  const colors = {
    error: { background: 'var(--danger-tint)', color: 'var(--danger)' },
    success: { background: 'var(--proof-tint)', color: 'var(--proof-text)' },
    info: { background: 'var(--surface-2)', color: 'var(--ink)' },
  };
  return { ...colors[kind], borderRadius: '8px', padding: '0.75rem 0.9rem', marginBottom: '0.8rem', lineHeight: 1.5 } as const;
=======
      <div className={styles.srcs}>
        {SOURCES.map((s) => (
          <div key={s.name} className={`${styles.srcCard} ${s.linked ? styles.linked : ''}`}>
            <div>
              <h4>{s.name}</h4>
              <p className={styles.st}>{s.status}</p>
            </div>
            <button className={styles.act} onClick={() => handleAction(s)}>
              {s.action}
            </button>
            <div className={styles.out}>{s.output}</div>
          </div>
        ))}
      </div>

      {managingSource && (
        <div className="modal-overlay" style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
        }} onClick={() => setManagingSource(null)}>
          <div className="box" style={{
            maxWidth: '32rem',
            width: '90%',
            padding: '2rem',
            background: 'var(--card)',
            borderRadius: '1rem',
          }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: '1rem' }}>إدارة {managingSource}</h3>
            <p className="note" style={{ marginBottom: '1.5rem' }}>
              {managingSource === 'GitHub'
                ? 'المصدر متصل حاليًا. يمكنك إعادة الفحص، تحديث المستودعات، أو قطع الاتصال.'
                : 'المصدر متصل حاليًا. يمكنك إعادة الفحص أو قطع الاتصال.'}
            </p>
            <div className="row" style={{ gap: '0.8rem', flexWrap: 'wrap' }}>
              <button className="btn dark" onClick={() => setManagingSource(null)}>
                إعادة الفحص الآن
              </button>
              <button className="btn ghost" onClick={() => setManagingSource(null)}>
                إغلاق
              </button>
            </div>
            <p className="note" style={{ marginTop: '1rem', fontSize: '0.8rem', color: 'var(--ink-3)' }}>
              إعادة الفحص تبحث عن تغييرات في المستودعات المرتبطة وتحدّث الأدلة تلقائيًا.
            </p>
          </div>
        </div>
      )}

      {addingSource && (
        <div className="modal-overlay" style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
        }} onClick={() => setAddingSource(false)}>
          <div className="box" style={{
            maxWidth: '32rem',
            width: '90%',
            padding: '2rem',
            background: 'var(--card)',
            borderRadius: '1rem',
          }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: '1rem' }}>إضافة شهادة أو تقييم ذاتي</h3>
            <p className="note" style={{ marginBottom: '1.5rem' }}>
              الشهادات والتقييمات الذاتية لها وزن أقل من الأدلة الموثّقة آليًا. اربطها بمشروع عملي لرفع وزنها.
            </p>
            <div className="row" style={{ gap: '0.8rem', flexWrap: 'wrap' }}>
              <button className="btn dark" onClick={() => setAddingSource(false)}>
                أضف شهادة
              </button>
              <button className="btn ghost" onClick={() => setAddingSource(false)}>
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
}
