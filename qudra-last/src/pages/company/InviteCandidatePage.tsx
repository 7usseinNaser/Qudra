import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import { PageHeader } from '../../components/patterns';
import pageKit from '../../components/patterns/PageKit.module.css';
import { PROBLEM_DEMO } from '../../components/domain/problemDemo';
import styles from './InviteCandidatePage.module.css';

const UNDO_SECONDS = 10;

export function InviteCandidatePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [challenge, setChallenge] = useState('');
  const [responseDate, setResponseDate] = useState('');
  // v4 D1: لا إجراء بنقرة واحدة يصل لشخص آخر — معاينة ← تأكيد ← مهلة تراجع 10 ثوانٍ
  const [stage, setStage] = useState<'edit' | 'preview' | 'undo' | 'sent'>('edit');
  const [secondsLeft, setSecondsLeft] = useState(UNDO_SECONDS);
  const [messageError, setMessageError] = useState<string | null>(null);

  // UIUX 2026-11-14: الاسم من العالم التوضيحي الواحد
  const person = [...PROBLEM_DEMO.candidates, ...PROBLEM_DEMO.pool].find((x) => x.id === id);
  const candidateName = person?.name ?? (id === 'lina' ? 'لينا الحربي' : 'المرشح');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      setMessageError('اكتب سطراً يعرّف المرشح بسبب دعوتك له.');
      return;
    }
    setStage('preview');
  };

  useEffect(() => {
    if (stage !== 'undo') return;
    if (secondsLeft <= 0) {
      setStage('sent');
      return;
    }
    const t = setTimeout(() => setSecondsLeft((n) => n - 1), 1000);
    return () => clearTimeout(t);
  }, [stage, secondsLeft]);

  const confirmSend = () => {
    setSecondsLeft(UNDO_SECONDS);
    setStage('undo');
  };

  if (stage === 'preview' || stage === 'undo') {
    return (
      <main id="main" className={`${pageKit.page} ${pageKit.narrow}`} tabIndex={-1} dir="rtl">
        <PageHeader
          back={{ label: 'تعديل الدعوة', onClick: () => setStage('edit') }}
          eyebrow={stage === 'undo' ? 'جارٍ الإرسال' : 'معاينة الدعوة'}
          title={stage === 'undo' ? 'جارٍ إرسال الدعوة' : 'راجع الدعوة قبل الإرسال'}
          description={
            stage === 'undo'
              ? 'تُرسل الدعوة بعد انتهاء المهلة. يمكنك التراجع في أي لحظة.'
              : `هذا ما سيراه ${candidateName} بالضبط. لن يُرسل شيء قبل أن تؤكد.`
          }
        />

        <section className={pageKit.card} aria-label={`معاينة ما يراه ${candidateName}`}>
          <div className={pageKit.cardHead}>
            <span className={pageKit.stamp} data-state="claimed">ما يراه المرشح</span>
            <p className={pageKit.sub}>دعتك جهة للمشاركة في مشكلة تطابق أدلتك البرهانية</p>
          </div>

          <blockquote className={styles.previewMsg}>{message}</blockquote>

          <ul className={pageKit.kv}>
            <li>
              <span>التحدي المرفق</span>
              <span>{challenge || 'بدون تحدٍّ'}</span>
            </li>
            <li>
              <span>الرد قبل</span>
              <span>{responseDate || 'بلا موعد محدد'}</span>
            </li>
          </ul>

          <div className={pageKit.note} data-state="neutral">
            يستطيع المرشح القبول أو الاعتذار، ولا يرى أي مرشح آخر في القائمة.
          </div>
        </section>

        {stage === 'undo' ? (
          <div className={styles.undoBar} role="status" aria-live="polite">
            <span>
              تُرسل الدعوة خلال <b className="num">{secondsLeft}</b> ثوانٍ
            </span>
            <button type="button" className="btn ghost" onClick={() => setStage('preview')}>
              تراجع الآن
            </button>
          </div>
        ) : (
          <div className={pageKit.formFoot}>
            <button type="button" className="btn ghost" onClick={() => setStage('edit')}>
              عدّل الدعوة
            </button>
            <button type="button" className="btn" onClick={confirmSend}>
              أكّد وأرسل
            </button>
          </div>
        )}
      </main>
    );
  }

  if (stage === 'sent') {
    return (
      <main id="main" className={`${pageKit.page} ${pageKit.narrow}`} tabIndex={-1} dir="rtl">
        <PageHeader
          eyebrow="تأكيد الإرسال"
          title="أُرسلت الدعوة بنجاح"
          description={`ستظهر الدعوة في إشعارات ${candidateName}. سنخبرك فور رده.`}
        />

        <div className={pageKit.card}>
          <ul className={pageKit.kv}>
            <li>
              <span>المرشح</span>
              <span>{candidateName}</span>
            </li>
            {challenge && (
              <li>
                <span>التحدي</span>
                <span>{challenge}</span>
              </li>
            )}
            {responseDate && (
              <li>
                <span>تاريخ الرد</span>
                <span>{responseDate}</span>
              </li>
            )}
          </ul>

          <div className={pageKit.formFoot}>
            <button
              type="button"
              className="btn ghost"
              onClick={() => navigate(ROUTES.COMPANY_CANDIDATES)}
            >
              رجوع للمرشحين
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => navigate(ROUTES.COMPANY_HOME)}
            >
              لوحة الشركة
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main id="main" className={`${pageKit.page} ${pageKit.narrow}`} tabIndex={-1} dir="rtl">
      <PageHeader
        back={{ label: 'المرشحون', onClick: () => navigate(ROUTES.COMPANY_CANDIDATES) }}
        eyebrow="دعوة مباشرة"
        title={`دعوة ${candidateName}`}
        description="ادعُ المرشح للمشروع أو الوظيفة مع رسالة مخصصة وتحدٍّ عملي اختياري."
      />

      <form className={pageKit.card} onSubmit={handleSubmit} noValidate>
        <div className={pageKit.field}>
          <label className={pageKit.label}>المرشح المحدد</label>
          <div className={styles.candidateChip}>
            <span className={pageKit.avatar} aria-hidden="true">{candidateName.charAt(0)}</span>
            <span className={styles.candidateName}>{candidateName}</span>
            <span className={pageKit.stamp} data-state="proven">موثّق</span>
          </div>
        </div>

        <div className={pageKit.field}>
          <label htmlFor="inv-message" className={pageKit.label}>رسالة الدعوة</label>
          <textarea
            id="inv-message"
            className={pageKit.textarea}
            value={message}
            onChange={(e) => { setMessage(e.target.value); setMessageError(null); }}
            placeholder="مثال: رأينا أدلتك في FastAPI ونودّ العمل معك على منصتنا التعليمية."
            rows={4}
            aria-invalid={!!messageError}
          />
          {messageError && (
            <span role="alert" className={pageKit.error}>{messageError}</span>
          )}
        </div>

        <div className={pageKit.cols2}>
          <div className={pageKit.field}>
            <label htmlFor="inv-challenge" className={pageKit.label}>
              أرفق تحدياً <span className={pageKit.muted}>(اختياري)</span>
            </label>
            <select
              id="inv-challenge"
              className={pageKit.select}
              value={challenge}
              onChange={(e) => setChallenge(e.target.value)}
            >
              <option value="">بدون تحدٍّ</option>
              <option value="بناء واجهة REST">بناء واجهة REST</option>
              <option value="تصميم قاعدة بيانات">تصميم قاعدة بيانات</option>
              <option value="تحدٌّ مخصّص">تحدٌّ مخصّص</option>
            </select>
          </div>

          <div className={pageKit.field}>
            <label htmlFor="inv-date" className={pageKit.label}>
              ننتظر الرد قبل <span className={pageKit.muted}>(اختياري)</span>
            </label>
            <input
              id="inv-date"
              type="date"
              className={pageKit.input}
              value={responseDate}
              onChange={(e) => setResponseDate(e.target.value)}
            />
          </div>
        </div>

        <div className={pageKit.formFoot}>
          <button
            type="button"
            className="btn ghost"
            onClick={() => navigate(ROUTES.COMPANY_CANDIDATES)}
          >
            إلغاء
          </button>
          <button type="submit" className="btn">
            معاينة الدعوة
          </button>
        </div>
      </form>
    </main>
  );
}

export default InviteCandidatePage;
