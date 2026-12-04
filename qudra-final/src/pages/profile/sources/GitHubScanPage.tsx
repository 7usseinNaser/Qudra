import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Cpu, CheckCircle2, ArrowLeft } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { GitHubService } from '../../../services/github.service';
import { Bar } from '../../../components/ui/Bar';
import { Button } from '../../../components/ui/Button';

export const GitHubScanPage: React.FC = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('ابدأ لجلب لغات المستودعات وعناوين README المحددة.');
  const [isRunning, setIsRunning] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startReview = async () => {
    setIsRunning(true);
    setError(null);
    setProgress(0);
    GitHubService.scanSelectedRepos((p, msg) => {
      setProgress(p);
      setStatusMessage(msg);
    }).then(() => {
      setIsDone(true);
    }).catch((scanError: unknown) => {
      setError(scanError instanceof Error ? scanError.message : 'تعذر جلب ملخصات GitHub.');
    }).finally(() => {
      setIsRunning(false);
    });
  };

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1.25rem' }} dir="rtl">
      <div style={{
        maxWidth: '38rem',
        width: '100%',
        background: 'var(--surface)',
        border: '1px solid var(--line)',
        borderRadius: '16px',
        padding: '2.5rem 2rem',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1.75rem',
        boxShadow: 'var(--shadow)'
      }}>
        <div style={{
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          background: error ? 'var(--danger-tint)' : isDone ? 'var(--proof-tint)' : 'var(--surface-2)',
          color: error ? 'var(--danger)' : isDone ? 'var(--proof-text)' : 'var(--proof)',
          display: 'grid',
          placeItems: 'center',
          transition: 'all 0.3s ease'
        }}>
          {error ? <AlertCircle size={38} /> : isDone ? <CheckCircle2 size={40} /> : <Cpu size={38} className={isRunning ? 'spin-slow' : undefined} />}
        </div>

        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 700, margin: '0 0 0.5rem' }}>
            {error ? 'تعذر جلب بيانات GitHub' : isDone ? 'اكتمل جلب ملخص المستودعات' : isRunning ? 'جاري جلب بيانات المستودعات المحددة…' : 'ملخص GitHub العام'}
          </h1>
          <p role={error ? 'alert' : 'status'} aria-live="polite" style={{ color: error ? 'var(--danger)' : 'var(--ink-2)', fontSize: '0.92rem', margin: 0, minHeight: '1.5rem' }}>
            {error || statusMessage}
          </p>
        </div>

        {(isRunning || isDone || error) && <div style={{ width: '100%' }}><Bar value={error ? 0 : progress} showValue size="lg" variant={error ? 'gap' : 'proof'} /></div>}

        {!isRunning && !isDone && !error && <Button variant="proof" size="lg" fullWidth onClick={() => void startReview()}>بدء جلب الملخص</Button>}

        {isDone && !error && (
          <Button
            variant="proof"
            size="lg"
            fullWidth
            onClick={() => navigate(ROUTES.GITHUB_RESULTS)}
            rightIcon={<ArrowLeft size={18} />}
          >
            عرض ملخص بيانات المستودعات
          </Button>
        )}
        {error && <div style={{ display: 'flex', gap: '0.7rem', width: '100%', flexWrap: 'wrap' }}>
          <Button variant="proof" size="md" onClick={() => void startReview()}>المحاولة مجدداً</Button>
          <Button variant="ghost" size="md" onClick={() => navigate(ROUTES.GITHUB_SELECT)} leftIcon={<ArrowLeft size={16} />}>العودة لاختيار المستودعات</Button>
        </div>}
      </div>
    </div>
  );
};

export default GitHubScanPage;
