import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Scale } from 'lucide-react';
import { PageHeader } from '../../../components/patterns/PageHeader';
import styles from './AssistantM24.module.css';

type DisputeType = 'CAPABILITY' | 'MATCH' | 'EVIDENCE' | 'TEAM' | 'TASK_ALLOCATION';

const TYPE_TRANSLATIONS: Record<DisputeType, string> = {
  CAPABILITY: 'تصنيف الكفاءة',
  MATCH: 'درجة المطابقة',
  EVIDENCE: 'قوة الدليل',
  TEAM: 'تركيبة الفريق',
  TASK_ALLOCATION: 'تخصيص المهام',
};

export const AssistantDisputePage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const targetId = searchParams.get('targetId') || 'exp-01';
  const targetType = (searchParams.get('type') as DisputeType) || 'CAPABILITY';

  const [reason, setReason] = useState('');
  const [additionalEvidence, setAdditionalEvidence] = useState('');
  const [contactEmail, setContactEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      alert('تم تقديم الاعتراض بنجاح. سيتم مراجعته من قبل فريق التدقيق البشري المستقل خلال 3-5 أيام عمل.');
      navigate('/assistant');
    }, 1000);
  };

  return (
    <div className={styles.container} data-testid="screen-q-0925" dir="rtl">
      <PageHeader
        back={{
          label: 'الرجوع إلى المساعد الذكي',
          onClick: () => navigate('/assistant'),
        }}
        eyebrow="ضمان الشفافية والعدالة"
        title="الاعتراض على قرار الذكاء الاصطناعي"
        description="تمارس حقك في الاعتراض على أي تصنيف أو تقييم. سيتم تحويل طلبك مباشرة للمراجعة البشرية المعتمدة مع حفظ حقوقك في السجل."
      />

      {/* ═══ إشعار ضمان حق الاعتراض ═══ */}
      <div className={styles.noticeBox}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)', marginBottom: 'var(--s-1)' }}>
          <Scale size={16} aria-hidden="true" />
          <strong>آلية الاعتراض والمراجعة البشرية المستقلة:</strong>
        </div>
        عند تقديم اعتراض، يُعلَّم القرار المستهدف فوراً بحالة <strong>«قيد المراجعة البشرية»</strong>. لا يتم تعديل الدرجة أو التصنيف الأصلي إلا بعد مراجعة بشرية معتمدة من قبل فريق التدقيق الهندسي لضمان النزاهة وحفظ حقك في الدفاع عن أدلتك.
      </div>

      <div className={styles.formCard}>
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label className={styles.label}>القرار المعترض عليه *</label>
            <div style={{ display: 'flex', gap: 'var(--s-2)', flexWrap: 'wrap', alignItems: 'center' }}>
              <span className={styles.typeBadge}>
                النوع: {TYPE_TRANSLATIONS[targetType] || targetType}
              </span>
              <span style={{ fontFamily: 'var(--f-mono)', fontSize: 'var(--t-small)', color: 'var(--ink-3)' }}>
                المعرف: {targetId}
              </span>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="dispute-reason" className={styles.label}>
              سبب الاعتراض التفصيلي *
            </label>
            <textarea
              id="dispute-reason"
              className={styles.textarea}
              rows={4}
              placeholder="اشرح بالتفصيل لماذا ترى أن هذا القرار أو التقييم غير دقيق، وما هي الأدلة أو الجوانب الهندسية التي لم تؤخذ بالحسبان..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
              data-testid="dispute-reason-input"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="dispute-evidence" className={styles.label}>
              أدلة إضافية تدعم اعتراضك (اختياري)
            </label>
            <textarea
              id="dispute-evidence"
              className={styles.textarea}
              rows={3}
              placeholder="روابط لمشاريع، مستودعات كود، مراجع فنية، أو أي مستندات تدعم موقفك..."
              value={additionalEvidence}
              onChange={(e) => setAdditionalEvidence(e.target.value)}
              data-testid="dispute-evidence-input"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="dispute-email" className={styles.label}>
              بريد إلكتروني للتواصل وإشعارك بنتيجة المراجعة *
            </label>
            <input
              id="dispute-email"
              type="email"
              className={`${styles.input} ${styles.inputLtr}`}
              placeholder="your@email.com"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              required
              data-testid="dispute-email-input"
            />
          </div>

          <div className={styles.formActions}>
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => navigate('/assistant')}
            >
              إلغاء
            </button>
            <button
              type="submit"
              className={styles.primaryBtn}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'جاري إرسال الاعتراض...' : 'إرسال طلب الاعتراض للتدقيق'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
