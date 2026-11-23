/**
 * DeliveryReviewPage: مسار مراجعة التسليم وقبوله (حيث يتحول العمل إلى دليل).
 *
 * تغلق الفجوة الثانية الموثّقة في مساحة العمل (FRONTEND_HANDOFF.md §9):
 * - مراجعة المخرجات البرمجية المُسلّمة من أعضاء الفريق.
 * - خيارات اتخاذ القرار: قبول واعتماد الدليل / طلب تعديلات / رفض.
 * - معاينة فورية لـ «إيصال الدليل» (Evidence Receipt) الذي يصدر تلقائياً في ملف المهندس.
 */
import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { Badge } from '../../../components/ui/Badge';
import { ACTIVE } from '../projectsDemo';
import { hueFor } from '../../../components/domain/problemDemo';
import styles from './DeliveryReviewPage.module.css';
import {
  CheckCircle,
  ArrowLeft,
  ExternalLink,
  ShieldCheck,
  FileCheck,
  RotateCcw,
  XCircle,
  Award
} from 'lucide-react';

interface SubmissionItem {
  id: string;
  who: string;
  role: string;
  what: string;
  time: string;
  capabilities: string[];
  repoUrl: string;
  metrics: string;
  authorNotes: string;
  status: 'pending' | 'approved' | 'changes_requested' | 'rejected';
  receiptId?: string;
}

const INITIAL_SUBMISSIONS: SubmissionItem[] = [
  {
    id: 'r1',
    who: 'سارة المنصوري',
    role: 'قائدة الخدمات الخلفية',
    what: 'سلّمت مرحلة «خدمة التسجيل وعزل العمليات»',
    time: 'قبل ساعتين',
    capabilities: ['FastAPI & Microservices', 'PostgreSQL & Database Design'],
    repoUrl: 'https://github.com/almanara/course-registration-api',
    metrics: '8,214 تسجيلاً في يوم الذروة · زمن استجابة 42ms · صفر أخطاء سباق',
    authorNotes: 'تم الانتهاء من نقطة نهاية جدول الطالب بالكامل، مع فهارس جزئية في PostgreSQL لعزل العمليات ومنع أي تعارض زمني أو مكاني.',
    status: 'pending',
    receiptId: 'ev-sara-registration',
  },
  {
    id: 'r2',
    who: 'ريم القحطاني',
    role: 'مهندسة الواجهة',
    what: 'رفعت أول نسخة من «واجهة الجدول الأسبوعي»',
    time: 'أمس',
    capabilities: ['Frontend (React)'],
    repoUrl: 'https://github.com/almanara/calendar-ui',
    metrics: 'تقويم أسبوعي تفاعلي · استجابة سحب وإفلات سلسة 60fps · دعم كامل للشاشات',
    authorNotes: 'واجهة تقويم مرنة تدعم إعادة جدولة المحاضرات واكتشاف التعارض اللوني المباشر مع استيفاء متطلبات إمكانية الوصول.',
    status: 'pending',
    receiptId: 'ev-reem-calendar',
  },
];

const av = (name: string) => ({ '--hue': hueFor(name) }) as React.CSSProperties;

export const DeliveryReviewPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const project = ACTIVE;
  const projectId = id || project.id;

  const [submissions, setSubmissions] = useState<SubmissionItem[]>(INITIAL_SUBMISSIONS);
  const [selectedId, setSelectedId] = useState<string>(submissions[0]?.id || '');
  const [decision, setDecision] = useState<'approve' | 'request_changes' | 'reject'>('approve');
  const [reviewNotes, setReviewNotes] = useState('');
  const [actionDone, setActionDone] = useState(false);

  const currentItem = submissions.find((s) => s.id === selectedId) || submissions[0];

  const handleDecisionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentItem) return;

    const newStatus =
      decision === 'approve'
        ? 'approved'
        : decision === 'request_changes'
        ? 'changes_requested'
        : 'rejected';

    setSubmissions((prev) =>
      prev.map((s) => (s.id === currentItem.id ? { ...s, status: newStatus } : s))
    );

    setActionDone(true);
    setTimeout(() => {
      setActionDone(false);
    }, 2500);
  };

  return (
    <div className={styles.page} dir="rtl">
      {/* ═══ الرأس الموحد ═══ */}
      <PageHeader
        title="مراجعة وقبول التسليم"
        description="تدقيق المخرجات المُسلّمة واعتمادها لتحويل إنجاز المهندس إلى إيصال دليل مثبت ومسجل في سجل قُدرة."
        eyebrow={`مساحة العمل · ${project.company}`}
        back={{
          label: 'العودة للوحة المهام',
          onClick: () => navigate(`/workspace/m21/${projectId}`),
        }}
        actions={
          <button
            type="button"
            className="btn ghost sm"
            onClick={() => navigate(`/workspace/m21/${projectId}`)}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            لوحة مهام المشروع
          </button>
        }
      />

      {/* ═══ التخطيط المزدوج (Split) ═══ */}
      <div className={styles.split}>
        {/* العمود الأساسي: قائمة التسليمات ونموذج الاعتماد */}
        <main className={styles.main}>
          {actionDone && (
            <div className={styles.successNotice} role="alert">
              <CheckCircle size={20} aria-hidden="true" />
              <span>
                {decision === 'approve'
                  ? 'تم اعتماد التسليم وإصدار إيصال الدليل المثبت بنجاح! أُضيف الدليل إلى ملف المهندس.'
                  : decision === 'request_changes'
                  ? 'تم إرسال طلب التعديلات إلى المهندس مع الملاحظات المرفقة.'
                  : 'تم تسجيل رفض التسليم وإخطار الفريق.'}
              </span>
            </div>
          )}

          {/* قائمة التسليمات بانتظار المراجعة */}
          <section className={styles.submissionsCard} aria-labelledby="submissions-heading">
            <header className={styles.cardHead}>
              <h2 id="submissions-heading" className={styles.cardTitle}>
                التسليمات المنتظرة ({submissions.filter((s) => s.status === 'pending').length})
              </h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--ink-3)' }}>
                انقر على تسليم لمراجعته ومعاينة دليله
              </span>
            </header>

            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {submissions.map((sub) => {
                const isSelected = sub.id === currentItem?.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    className={styles.submissionItem}
                    data-selected={isSelected}
                    onClick={() => setSelectedId(sub.id)}
                  >
                    <div className={styles.submissionHead}>
                      <div className={styles.authorBlock}>
                        <span className={styles.av} style={av(sub.who)} aria-hidden="true">
                          {sub.who.charAt(0)}
                        </span>
                        <div className={styles.authorInfo}>
                          <b>{sub.who}</b>
                          <small>{sub.role} · {sub.time}</small>
                        </div>
                      </div>

                      <Badge
                        variant={
                          sub.status === 'approved'
                            ? 'proof'
                            : sub.status === 'changes_requested'
                            ? 'gap'
                            : sub.status === 'rejected'
                            ? 'neutral'
                            : 'claimed'
                        }
                        size="xs"
                      >
                        {sub.status === 'approved'
                          ? 'معتمد ✓'
                          : sub.status === 'changes_requested'
                          ? 'مطلوب تعديل'
                          : sub.status === 'rejected'
                          ? 'مرفوض'
                          : 'ينتظر المراجعة'}
                      </Badge>
                    </div>

                    <h3 className={styles.submissionTitle}>{sub.what}</h3>

                    <div className={styles.capsRow}>
                      {sub.capabilities.map((c) => (
                        <span key={c} className={styles.capTag}>
                          <bdi dir="ltr">{c}</bdi>
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* تفاصيل المخرج واتخاذ القرار */}
          {currentItem && (
            <section className={styles.decisionCard} aria-labelledby="decision-heading">
              <header className={styles.cardHead}>
                <h2 id="decision-heading" className={styles.cardTitle}>
                  مراجعة تسليم: {currentItem.who}
                </h2>
                <a
                  href={currentItem.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.85rem',
                    color: 'var(--proof-text)',
                    textDecoration: 'none',
                    fontWeight: 600,
                  }}
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  فحص الكود والمستودع
                </a>
              </header>

              <div style={{ display: 'grid', gap: '0.75rem' }}>
                <div>
                  <span className={styles.label}>ملاحظات المهندس عند التسليم:</span>
                  <p style={{ margin: '4px 0 0', color: 'var(--ink-2)', lineHeight: 1.7, fontSize: '0.9rem' }}>
                    {currentItem.authorNotes}
                  </p>
                </div>

                <div className={styles.receiptMetrics}>
                  <b style={{ color: 'var(--ink)', display: 'block', marginBottom: '2px' }}>
                    المقاييس المحققة والأثر التقني:
                  </b>
                  <span>{currentItem.metrics}</span>
                </div>
              </div>

              <form onSubmit={handleDecisionSubmit} style={{ display: 'grid', gap: '1rem', marginTop: '0.5rem' }}>
                <div>
                  <span className={styles.label}>قرار التحقق والاعتماد:</span>
                  <div className={styles.decisionOptions} role="radiogroup" aria-label="قرار المراجعة">
                    <label className={styles.decisionOption} data-active={decision === 'approve'}>
                      <input
                        type="radio"
                        name="decision"
                        value="approve"
                        checked={decision === 'approve'}
                        onChange={() => setDecision('approve')}
                      />
                      <div className={styles.optionText}>
                        <b>قبول التسليم واعتماد الدليل (إصدار الإيصال)</b>
                        <small>
                          يتحول العمل فوراً إلى إيصال دليل رسمي «مثبت بدليل» ويُسجل دائماً في ملف المهندس.
                        </small>
                      </div>
                    </label>

                    <label className={styles.decisionOption} data-active={decision === 'request_changes'}>
                      <input
                        type="radio"
                        name="decision"
                        value="request_changes"
                        checked={decision === 'request_changes'}
                        onChange={() => setDecision('request_changes')}
                      />
                      <div className={styles.optionText}>
                        <b>طلب تعديلات وتدقيق إضافي</b>
                        <small>
                          إعادة المهمة للمهندس مع توضيح الفجوات الواجب معالجتها قبل إعادة التسليم.
                        </small>
                      </div>
                    </label>

                    <label className={styles.decisionOption} data-active={decision === 'reject'}>
                      <input
                        type="radio"
                        name="decision"
                        value="reject"
                        checked={decision === 'reject'}
                        onChange={() => setDecision('reject')}
                      />
                      <div className={styles.optionText}>
                        <b>رفض التسليم</b>
                        <small>المخرجات لا تطابق معايير القبول المتفق عليها في المشروع.</small>
                      </div>
                    </label>
                  </div>
                </div>

                <div className={styles.feedbackField}>
                  <label htmlFor="review-feedback" className={styles.label}>
                    ملاحظات التدقيق والتقييم (تظهر في سجل المراجعة):
                  </label>
                  <textarea
                    id="review-feedback"
                    className={styles.textarea}
                    placeholder={
                      decision === 'approve'
                        ? 'أضف تعليق التوثيق (مثال: تم تدقيق الكود والتحقق من كفاءة زمن الاستجابة واجتياز اختبارات الضغط بنجاح)...'
                        : 'وضّح النقاط المطلوبة من المهندس لتعديلها...'
                    }
                    value={reviewNotes}
                    onChange={(e) => setReviewNotes(e.target.value)}
                  />
                </div>

                <div className={styles.actionFoot}>
                  <button
                    type="button"
                    className="btn ghost sm"
                    onClick={() => navigate(`/workspace/m21/${projectId}`)}
                  >
                    إلغاء
                  </button>
                  <button type="submit" className="btn sm">
                    {decision === 'approve' ? (
                      <>
                        <FileCheck size={16} aria-hidden="true" />
                        اعتماد التسليم وإصدار الدليل
                      </>
                    ) : decision === 'request_changes' ? (
                      <>
                        <RotateCcw size={16} aria-hidden="true" />
                        إرسال طلب التعديلات
                      </>
                    ) : (
                      <>
                        <XCircle size={16} aria-hidden="true" />
                        تأكيد الرفض
                      </>
                    )}
                  </button>
                </div>
              </form>
            </section>
          )}
        </main>

        {/* العمود الجانبي: معاينة إيصال الدليل الرسمي */}
        <aside className={styles.rail}>
          <div className={styles.receiptCard} aria-labelledby="receipt-heading">
            <div className={styles.receiptTop}>
              <h3 id="receipt-heading" className={styles.receiptHeading}>
                <Award size={18} style={{ color: 'var(--proof-text)' }} aria-hidden="true" />
                إيصال إثبات قدرة
              </h3>
              <span
                className={styles.receiptSeal}
                data-status={currentItem?.status === 'approved' ? 'proven' : 'pending'}
              >
                {currentItem?.status === 'approved' ? 'مثبت بدليل ✓' : 'بانتظار الاعتماد'}
              </span>
            </div>

            <div className={styles.receiptBody}>
              <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--ink-2)', lineHeight: 1.6 }}>
                هذه المعاينة توضح شكل الدليل الرقمي الرسمي المعتمد الذي يُوثق في سجل قُدرة بعد قبول التسليم.
              </p>

              <ul className={styles.receiptKv}>
                <li>
                  <span>صاحب الدليل:</span>
                  <span>{currentItem?.who}</span>
                </li>
                <li>
                  <span>الجهة الموثِّقة:</span>
                  <span>{project.company}</span>
                </li>
                <li>
                  <span>المشروع:</span>
                  <span>{project.title}</span>
                </li>
                <li>
                  <span>القدرات المثبتة:</span>
                  <span>{currentItem?.capabilities.join('، ')}</span>
                </li>
                <li>
                  <span>التاريخ:</span>
                  <span className="num">22 نوفمبر 2026</span>
                </li>
                <li>
                  <span>الرقم المرجعي:</span>
                  <span className="mono num" style={{ fontSize: '0.8rem' }}>
                    EV-2026-REG-0891
                  </span>
                </li>
              </ul>

              <div className={styles.receiptMetrics}>
                <b style={{ color: 'var(--ink)', display: 'block', fontSize: '0.8rem', marginBottom: '4px' }}>
                  الأثر المقاس المعتمد:
                </b>
                <span style={{ fontSize: '0.8rem' }}>{currentItem?.metrics}</span>
              </div>

              {currentItem?.status === 'approved' && currentItem.receiptId && (
                <div style={{ paddingTop: '0.5rem' }}>
                  <Link
                    to={`/evidence/${currentItem.receiptId}`}
                    className="btn sm"
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    عرض الإيصال العام المباشر
                  </Link>
                </div>
              )}
            </div>

            <footer className={styles.receiptFooter}>
              <span>سجل قُدرة للأدلة المثبتة</span>
              <ShieldCheck size={14} style={{ color: 'var(--proof-text)' }} aria-hidden="true" />
            </footer>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default DeliveryReviewPage;
