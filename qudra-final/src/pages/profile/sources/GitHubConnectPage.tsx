import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Lock, CheckCircle2, ArrowRight, Search } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { GitHubService } from '../../../services/github.service';
<<<<<<< HEAD
import { normalizeGitHubProfileUrl, SocialProfilesService } from '../../../services/social-profiles.service';
import { QudraStore } from '../../../services/store';
=======
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
import { Button } from '../../../components/ui/Button';
import { GithubIcon } from '../../../components/ui/GithubIcon';

export const GitHubConnectPage: React.FC = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [connecting, setConnecting] = useState(false);
<<<<<<< HEAD
  const [consent, setConsent] = useState(false);
=======
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
  const [error, setError] = useState<string | null>(null);

  const handleFetchRealRepos = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!username.trim()) {
      setError('يرجى كتابة اسم حسابك في GitHub أولاً.');
      return;
    }

    setConnecting(true);
    setError(null);
    try {
<<<<<<< HEAD
      const profileUrl = normalizeGitHubProfileUrl(username);
      await SocialProfilesService.save({ github_profile_url: profileUrl });
      QudraStore.setGitHubRepos([]);
      QudraStore.setGitHubConnected(false);
      await GitHubService.fetchPublicUserRepos(profileUrl);
=======
      await GitHubService.fetchRealUserRepos(username);
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
      navigate(ROUTES.GITHUB_SELECT);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('تعذر الاتصال بحساب GitHub. يرجى التحقق من الاسم والمحاولة مجدداً.');
      }
    } finally {
      setConnecting(false);
    }
  };

<<<<<<< HEAD
=======
  const handleConnectDemo = async () => {
    setConnecting(true);
    setError(null);
    try {
      await GitHubService.connect();
      navigate(ROUTES.GITHUB_SELECT);
    } finally {
      setConnecting(false);
    }
  };

>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
  return (
    <div style={{ maxWidth: '44rem', margin: '0 auto', padding: '2.5rem 1.25rem 5rem' }} dir="rtl">
      <div style={{ marginBottom: '1rem' }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--ink-2)',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontFamily: 'inherit',
            fontSize: '0.85rem'
          }}
        >
          <ArrowRight size={16} />
          <span>رجوع</span>
        </button>
      </div>

      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--line)',
        borderRadius: '16px',
        padding: '2.5rem 2rem',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1.5rem',
        boxShadow: 'var(--shadow)'
      }}>
        <div style={{
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          background: 'var(--ink)',
          color: '#fff',
          display: 'grid',
          placeItems: 'center'
        }}>
          <GithubIcon size={40} />
        </div>

        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 700, margin: '0 0 0.5rem' }}>
            ربط حساب GitHub واستخراج الأدلة الحقيقية
          </h1>
          <p style={{ color: 'var(--ink-2)', fontSize: '0.92rem', maxWidth: '48ch', margin: '0 auto', lineHeight: 1.6 }}>
<<<<<<< HEAD
            أدخل حسابك العام لجلب مستودعاتك وملخص بياناتها. ستختار أنت المستودعات التي تريد مراجعتها.
=======
            أدخل اسم حسابك في GitHub لجلب مستودعاتك البرمجية الفعلية وفحص كفاءاتك الحقيقية.
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
          </p>
        </div>

        {error && (
          <div style={{
            width: '100%',
            background: 'var(--danger-tint)',
            color: 'var(--danger)',
            border: '1px solid #F6B8B3',
            padding: '0.75rem 1rem',
            borderRadius: '8px',
            fontSize: '0.86rem',
            textAlign: 'right'
          }}>
            {error}
          </div>
        )}

        {/* Real Username Input */}
        <form onSubmit={handleFetchRealRepos} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'right' }}>
          <div>
            <label htmlFor="ghUser" style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, marginBottom: '0.4rem' }}>
              اسم المستخدم في GitHub (Username)
            </label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'var(--surface-2)',
              border: '1px solid var(--line)',
              borderRadius: '8px',
              padding: '0.6rem 0.85rem'
            }}>
              <span style={{ fontFamily: 'var(--fm)', color: 'var(--ink-3)', direction: 'ltr' }}>github.com/</span>
              <input
                id="ghUser"
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="اسم حسابك الفعلي (مثال: torvalds)"
                dir="ltr"
                style={{
                  border: 'none',
                  background: 'none',
                  outline: 'none',
                  width: '100%',
                  fontFamily: 'inherit',
                  fontSize: '0.92rem',
                  color: 'var(--ink)'
                }}
              />
            </div>
            <span style={{ fontSize: '0.78rem', color: 'var(--ink-3)', display: 'block', marginTop: '0.35rem' }}>
<<<<<<< HEAD
              نستخدم GitHub API العام من دون رمز وصول، ونحفظ رابط الحساب على ملفك.
            </span>
          </div>

          <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', fontSize: '0.84rem', lineHeight: 1.55, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={consent}
              onChange={event => setConsent(event.target.checked)}
              required
              style={{ marginTop: '0.2rem' }}
            />
            <span>أوافق على جلب بيانات مستودعاتي العامة وقراءة ملفات README للمستودعات التي أحددها لعرض ملخصها. لا يُحفظ محتوى README ولا يُرسل إلى Gemini.</span>
          </label>

=======
              سنقوم بالاتصال بـ GitHub API لجلب مستودعاتك الحقيقية وتصنيف مهاراتك منها.
            </span>
          </div>

>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8

          <Button
            type="submit"
            variant="proof"
            size="lg"
            fullWidth
            loading={connecting}
<<<<<<< HEAD
            disabled={!consent}
=======
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
            leftIcon={<Search size={18} />}
          >
            جلب مستودعاتي الحقيقية من GitHub
          </Button>
        </form>

        {/* Guarantees Box */}
        <div style={{
          background: 'var(--surface-2)',
          border: '1px solid var(--line-soft)',
          borderRadius: '12px',
          padding: '1.1rem 1.35rem',
          textAlign: 'right',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.65rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.84rem', color: 'var(--ink)' }}>
            <CheckCircle2 size={16} color="var(--proof)" />
<<<<<<< HEAD
            <span><strong>صلاحية قراءة فقط (Read-Only)</strong> — لا نغير أي مستودع أو ملف.</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.84rem', color: 'var(--ink)' }}>
            <Shield size={16} color="var(--proof)" />
            <span><strong>نحتفظ بملخص محدود</strong> — اللغات وعناوين README فقط؛ لا نخزن محتوى الكود أو README.</span>
=======
            <span><strong>صلاحية قراءة فقط (Read-Only)</strong> — قراءة عامة للبيانات والملفات.</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.84rem', color: 'var(--ink)' }}>
            <Shield size={16} color="var(--proof)" />
            <span><strong>الخصوصية مضمونة</strong> — لا نخزن الكود المصدري بل مخرجات التحليل الهندسي.</span>
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.84rem', color: 'var(--ink)' }}>
            <Lock size={16} color="var(--proof)" />
            <span><strong>أنت من يختار</strong> — تختار لاحقاً فقط المستودعات التي تريد مسحها.</span>
          </div>
        </div>

<<<<<<< HEAD
=======
        <button
          type="button"
          onClick={handleConnectDemo}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--ink-3)',
            fontSize: '0.84rem',
            cursor: 'pointer',
            textDecoration: 'underline'
          }}
        >
          أو المتابعة بالمستودعات التجريبية الحالية (Demo Mode)
        </button>
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
      </div>
    </div>
  );
};

export default GitHubConnectPage;
