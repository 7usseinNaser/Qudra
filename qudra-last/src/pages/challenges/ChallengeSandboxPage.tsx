import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Play,
  Send,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  FileCode,
  Terminal,
  Cpu,
  Award
} from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import {
  ChallengesService,
  ChallengeDetail,
  SubmissionResult
} from '../../services/challenges.service';
import { Button } from '../../components/ui/Button';
import styles from './ChallengeSandboxPage.module.css';
import { displayLabel } from '../../constants/labels';

export const ChallengeSandboxPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [challenge, setChallenge] = useState<ChallengeDetail | null>(null);
  const [language, setLanguage] = useState<'python' | 'typescript'>('python');
  const [code, setCode] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [testResult, setTestResult] = useState<SubmissionResult | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    ChallengesService.getById(id || 'chal-backend-01').then(data => {
      if (data) {
        setChallenge(data);
        setCode(data.starterCode[language] || data.starterCode.python || '');
      }
    });
  }, [id]);

  const handleLanguageChange = (newLang: 'python' | 'typescript') => {
    setLanguage(newLang);
    if (challenge) {
      setCode(challenge.starterCode[newLang] || '');
    }
  };

  const handleRunTests = async () => {
    if (!challenge) return;
    setIsRunning(true);
    try {
      const res = await ChallengesService.runTests(challenge.id, code, language);
      setTestResult(res);
    } finally {
      setIsRunning(false);
    }
  };

  const handleSubmit = async () => {
    if (!challenge) return;
    setIsSubmitting(true);
    try {
      const res = await ChallengesService.submitChallenge(challenge.id, { code, language });
      setTestResult(res);
      setShowCelebration(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!challenge) {
    return (
      <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--ink-3)' }} dir="rtl" role="status">
        <p>جارٍ تحميل التحدي…</p>
      </div>
    );
  }

  const linesCount = Math.max(code.split('\n').length, 25);
  const lineNumbers = Array.from({ length: linesCount }, (_, i) => i + 1);

  return (
    <div className={styles.container} dir="rtl">
      {/* Top Bar */}
      <header className={styles.topBar}>
        <div className={styles.titleArea}>
          <button
            className={styles.backBtn}
            onClick={() => navigate(ROUTES.MASTER_PROFILE)}
          >
            <ArrowRight size={14} aria-hidden="true" /> ملفي
          </button>
          <h1 className={styles.challengeTitle}>{challenge.title}</h1>
          <div className={styles.metaPills}>
            <span className={`${styles.badge} ${styles.badgeDiff}`}>{displayLabel(String(challenge.difficulty))}</span>
            <span className={`${styles.badge} ${styles.badgeWeight}`}>
              وزنه في ملفك {challenge.practicalWeight}%
            </span>
          </div>
        </div>

        <div className={styles.actionsArea}>
          <select
            className={styles.langSelect}
            value={language}
            onChange={e => handleLanguageChange(e.target.value as 'python' | 'typescript')}
          >
            <option value="python">Python 3.12</option>
            <option value="typescript">TypeScript 5.4</option>
          </select>

          <Button
            variant="secondary"
            size="sm"
            onClick={handleRunTests}
            disabled={isRunning || isSubmitting}
            leftIcon={<Play size={14} />}
          >
            {isRunning ? 'جارٍ الفحص…' : 'شغّل الاختبارات'}
          </Button>

          <Button
            variant="proof"
            size="sm"
            onClick={handleSubmit}
            disabled={isRunning || isSubmitting}
            leftIcon={<Send size={14} />}
          >
            {isSubmitting ? 'جارٍ التسليم…' : 'سلّم الحل'}
          </Button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className={styles.workspace}>
        {/* Right Pane: Challenge Specifications */}
        <div className={styles.detailsPane}>
          <div className={styles.sectionBlock}>
            <h3>
              <FileCode size={16} /> المسألة
            </h3>
            <p className={styles.descText}>{challenge.description}</p>
          </div>

          <div className={styles.sectionBlock}>
            <h3>
              <Cpu size={16} /> المطلوب
            </h3>
            <ul className={styles.instructionList}>
              {challenge.instructions.map((inst, idx) => (
                <li key={idx}>{inst}</li>
              ))}
            </ul>
          </div>

          <div className={styles.sectionBlock}>
            <h3>
              <Clock size={16} /> القيود
            </h3>
            <ul className={styles.constraintsList}>
              {challenge.constraints.map((c, idx) => (
                <li key={idx}>{c}</li>
              ))}
            </ul>
          </div>

          <div className={styles.sectionBlock}>
            <h3>
              <ShieldCheck size={16} /> ماذا تكسب؟
            </h3>
            <div style={{
              background: 'var(--proof-tint)',
              border: '1px solid var(--proof-line)',
              borderRadius: '10px',
              padding: '0.85rem',
              fontSize: '0.84rem',
              color: 'var(--ink-2)'
            }}>
              النجاح هنا يحوّل «<strong><bdi dir="ltr">{challenge.capabilityName}</bdi></strong>» من ادعاء إلى مهارة مثبتة، بإيصال يظهر في ملفك.
            </div>
          </div>
        </div>

        {/* Left Pane: Code Editor & Terminal */}
        <div className={styles.editorPane}>
          <div className={styles.editorHeader}>
            <span>المحرر · <bdi dir="ltr">{language === 'python' ? 'Python' : 'TypeScript'}</bdi></span>
            <span style={{ fontSize: '0.75rem', color: 'var(--proof-text)' }}>بيئة معزولة</span>
          </div>

          <div className={styles.codeAreaWrapper}>
            <div className={styles.lineNumbers}>
              {lineNumbers.map(n => (
                <div key={n}>{n}</div>
              ))}
            </div>
            <textarea
              className={styles.codeTextarea}
              value={code}
              onChange={e => setCode(e.target.value)}
              spellCheck={false}
              autoCapitalize="none"
              autoComplete="off"
            />
          </div>

          {/* Test Results Terminal Bottom Pane */}
          <div className={styles.terminalPane}>
            <div className={styles.terminalHeader}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Terminal size={15} style={{ color: 'var(--proof-text)' }} />
                <span>نتائج الاختبارات</span>
              </div>
              {testResult && (
                <span style={{ color: 'var(--proof-text)', fontSize: '0.78rem' }}>
                  نجح {testResult.results.filter(r => r.passed).length} من {testResult.results.length}
                </span>
              )}
            </div>

            <div className={styles.testResultsGrid}>
              {!testResult && !isRunning && (
                <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--ink-3)' }}>
                  اضغط «شغّل الاختبارات» لترى أي الحالات ينجح فيها حلّك.
                </div>
              )}

              {isRunning && (
                <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--proof-text)' }}>
                  جارٍ تشغيل حلّك على الاختبارات…
                </div>
              )}

              {testResult && testResult.results.map((r, idx) => (
                <div
                  key={idx}
                  className={`${styles.testCaseCard} ${r.passed ? styles.passed : styles.failed}`}
                >
                  <div className={styles.testCaseTitle}>
                    {r.passed ? (
                      <CheckCircle2 size={16} style={{ color: 'var(--proof-text)' }} />
                    ) : (
                      <XCircle size={16} style={{ color: 'var(--danger)' }} />
                    )}
                    <span>{r.name}</span>
                  </div>

                  <div className={styles.testCaseMeta}>
                    <span>زمن التنفيذ: {r.executionTimeMs}ms</span>
                    <span style={{ color: r.passed ? 'var(--proof-text)' : 'var(--danger)' }}>
                      {r.passed ? 'نجح' : 'لم ينجح'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Success Celebration Modal */}
      {showCelebration && testResult && createPortal(
        <div className={styles.modalOverlay} dir="rtl">
          <div className={styles.celebrationCard}>
            <div className={styles.celebrationIcon}>
              <Award size={32} />
            </div>

            <h2 className={styles.celebrationTitle}>أثبتّ المهارة</h2>
            <p className={styles.celebrationDesc}>
              نجح حلّك في كل الاختبارات. «<strong><bdi dir="ltr">{challenge.capabilityName}</bdi></strong>» صارت مهارة مثبتة في ملفك.
            </p>

            <div className={styles.scoreImpactBox}>
              <div className={styles.impactMetric}>
                <span className={styles.impactVal}>+40%</span>
                <span className={styles.impactLabel}>للجانب العملي</span>
              </div>
              <div className={styles.impactMetric}>
                <span className={styles.impactVal}>مثبتة</span>
                <span className={styles.impactLabel}>حالة المهارة</span>
              </div>
              <div className={styles.impactMetric}>
                <span className={styles.impactVal}>100 / 100</span>
                <span className={styles.impactLabel}>الدرجة</span>
              </div>
            </div>

            <div style={{
              background: 'var(--surface-2)',
              padding: '0.6rem 0.8rem',
              borderRadius: '8px',
              fontFamily: 'monospace',
              fontSize: '0.72rem',
              color: 'var(--ink-2)',
              marginBottom: '1.5rem',
              wordBreak: 'break-all'
            }}>
              رقم الإيصال: <bdi dir="ltr">{testResult.verifiableHash}</bdi>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
              <Button
                variant="proof"
                onClick={() => navigate('/profile/passport')}
                leftIcon={<Sparkles size={16} />}
              >
                شاهد جوازك
              </Button>
              <Button
                variant="secondary"
                onClick={() => navigate(ROUTES.MASTER_PROFILE)}
              >
                ملفي
              </Button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};
