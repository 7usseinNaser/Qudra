import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Loader2, ShieldCheck, Sparkles } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { PageHeader } from '../../../components/patterns/PageHeader';
import styles from './m25.module.css';
import k from '../../../components/patterns/PageKit.module.css';
import { PrivacyService } from '../../../services/privacy.service';

const SCOPES = [
  { id: 'matching', name: 'الظهور في نتائج المطابقة', desc: 'عرض ملفك العام في نتائج مطابقة أصحاب المشكلات للفرص المتوافقة.' },
  { id: 'product-analytics', name: 'تحليلات المنصة المجهولة', desc: 'إحصاءات استخدام مجهولة الهوية بالكامل لتحسين تجربة النظام.' },
  { id: 'ai-training', name: 'تدريب النماذج العامة', desc: 'استخدام البيانات لتحسين وتدريب النماذج — يتطلب موافقة صريحة.' },
  { id: 'marketing', name: 'التحديثات والإشعارات البريدية', desc: 'رسائل إشعارات حول الميزات والتحديثات الجديدة فقط.' },
  { id: 'sharing', name: 'مشاركة أطراف ثالثة', desc: 'مشاركة بيانات محددة مع شركاء موثوقين لغرض التوظيف والتحقق.' },
];

export const M25CreatePage: React.FC = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [purpose, setPurpose] = useState('');
  const [selectedScopes, setSelectedScopes] = useState<string[]>(['matching']);
  const [expiry, setExpiry] = useState('12m');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showExplain, setShowExplain] = useState(false);

  const toggleScope = (id: string) =>
    setSelectedScopes((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || selectedScopes.length === 0) {
      setError('يرجى تحديد اسم الإذن واختيار نطاق واحد على الأقل.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const existingConsents = await PrivacyService.getConsents();
      for (const scopeId of selectedScopes) {
        const existing = existingConsents.find((c) => c.scope === scopeId);
        if (existing) {
          await PrivacyService.setConsent(existing.id, true);
        }
      }
      navigate(ROUTES.M25_RESULTS, {
        state: {
          granted: {
            name: name.trim(),
            purpose: purpose.trim(),
            scopes: selectedScopes,
            expiry,
          },
        },
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر حفظ الإذن. يرجى المحاولة ثانية.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <main id="main" className={`${k.page} ${styles.narrow}`} dir="rtl" tabIndex={-1}>
      <PageHeader
        eyebrow="إدارة الصلاحيات"
        title="منح إذن بيانات جديد"
        description="حدد اسم الإذن، ونطاقه، والغرض منه، ومدة صلاحيته. كل إذن قابل للسحب الفوري لاحقاً."
        back={{ label: 'الخصوصية', onClick: () => navigate(ROUTES.M25_OVERVIEW) }}
        actions={
          <button
            type="button"
            className="btn ghost sm"
            onClick={() => setShowExplain(!showExplain)}
          >
            <Sparkles size={15} aria-hidden="true" />
            {showExplain ? 'إخفاء التفسير' : 'شرح مفاهيم الأذونات'}
          </button>
        }
      />

      {showExplain && (
        <div className={styles.explainBox}>
          الإذن يحدد المعادلة الثلاثية: <strong>النطاق + الغرض + المدة الزمنية</strong>. النطاقات الحساسة مثل تدريب النماذج ومشاركة الأطراف الثالثة تكون معطلة افتراضياً ولا تُفعل إلا بطلب صريح منك.
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.formCard}>
        <div className={styles.formGroup}>
          <label htmlFor="pname" className={styles.label}>
            اسم الإذن <span style={{ color: 'var(--gap-text)' }}>*</span>
          </label>
          <input
            id="pname"
            className={styles.input}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="مثال: إذن الظهور في مطابقة مشاريع التقنية المالية"
            maxLength={100}
            disabled={saving}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="ppurpose" className={styles.label}>
            الغرض من الإذن
          </label>
          <textarea
            id="ppurpose"
            className={styles.textarea}
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            placeholder="لماذا تمنح هذا الإذن؟ مثال: لإتاحة استعراض الأدلة الموثقة للشركات المطابقة."
            rows={3}
            maxLength={500}
            disabled={saving}
          />
        </div>

        <div className={styles.formGroup}>
          <span className={styles.label}>
            النطاقات المشمولة <span style={{ color: 'var(--gap-text)' }}>*</span> (اختر نطاقاً واحداً على الأقل)
          </span>
          <div className={styles.checkList}>
            {SCOPES.map((s) => (
              <label key={s.id} className={styles.checkItem}>
                <input
                  type="checkbox"
                  checked={selectedScopes.includes(s.id)}
                  onChange={() => toggleScope(s.id)}
                  disabled={saving}
                />
                <div className={styles.checkItemContent}>
                  <span className={styles.checkItemTitle}>{s.name}</span>
                  <span className={styles.checkItemDesc}>{s.desc}</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="pexpiry" className={styles.label}>
            مدة الصلاحية
          </label>
          <select
            id="pexpiry"
            className={styles.select}
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            disabled={saving}
          >
            <option value="1m">شهر واحد</option>
            <option value="3m">3 أشهر</option>
            <option value="6m">6 أشهر</option>
            <option value="12m">12 شهراً</option>
            <option value="indefinite">غير محددة المدة (تستمر حتى السحب اليدوي)</option>
          </select>
          <p className={styles.hint}>عند انتهاء المدة المحددة، يُعامل الإذن كمسحوب تلقائياً دون أي إجراء منك.</p>
        </div>

        {error && (
          <div className={styles.inlineNotice} role="alert">
            <AlertCircle size={16} aria-hidden="true" style={{ color: 'var(--gap-text)' }} />
            <span>{error}</span>
          </div>
        )}

        <div className={styles.actionsRow}>
          <button
            type="submit"
            className="btn"
            disabled={saving}
          >
            {saving ? (
              <Loader2 size={16} className={styles.spin} aria-hidden="true" />
            ) : (
              <ShieldCheck size={16} aria-hidden="true" />
            )}
            {saving ? 'جارٍ حفظ الإذن…' : 'منح الإذن وتأكيده'}
          </button>

          <button
            type="button"
            className="btn ghost sm"
            onClick={() => navigate(ROUTES.M25_OVERVIEW)}
            disabled={saving}
          >
            إلغاء
          </button>
        </div>
      </form>
    </main>
  );
};

export default M25CreatePage;
