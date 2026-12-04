import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './m17.module.css';
import { ROUTES } from '../../../constants/routes';
import { ArrowRight, Plus, X, Sparkles, ShieldCheck, Target, AlertTriangle, Clock, List, FileText } from 'lucide-react';

type OpportunityType =
  | 'project'
  | 'challenge'
  | 'fulltime'
  | 'consulting'
  | 'job'
  | 'freelance'
  | 'internship'
  | 'scholarship'
  | 'grant'
  | 'hackathon'
  | 'company_challenge';

type OpportunityLocation = 'remote' | 'onsite' | 'hybrid';

const TYPE_LABEL: Record<OpportunityType, string> = {
  project: 'مشروع',
  challenge: 'تحدٍّ',
  fulltime: 'دوام كامل',
  consulting: 'استشارة',
  job: 'وظيفة',
  freelance: 'عمل حر',
  internship: 'تدريب',
  scholarship: 'منحة',
  grant: 'منحة بحثية',
  hackathon: 'هاكاثون',
  company_challenge: 'تحدي شركة',
};

const LOCATION_LABEL: Record<OpportunityLocation, string> = {
  remote: 'عن بُعد',
  onsite: 'حضوري',
  hybrid: 'هجين',
};

interface StructuredRequirement {
  skill: string;
  importance: 'critical' | 'preferred';
  level: string;
}

interface FormData {
  title: string;
  organization: string;
  type: OpportunityType;
  location: OpportunityLocation;
  field: string;
  city: string;
  experience: string;
  compensation: string;
  duration: string;
  description: string;
  requirements: string[];
  structuredRequirements: StructuredRequirement[];
  deadline: string;
  url: string;
  isVerifiedOrg: boolean;
}

const INITIAL_FORM: FormData = {
  title: '',
  organization: '',
  type: 'project',
  location: 'remote',
  field: '',
  city: '',
  experience: 'سنتان فأكثر',
  compensation: '',
  duration: '',
  description: '',
  requirements: [''],
  structuredRequirements: [{ skill: '', importance: 'critical', level: 'متقدم' }],
  deadline: '',
  url: '',
  isVerifiedOrg: false,
};

export const M17CreatePage: React.FC = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: keyof FormData, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleReqChange = (index: number, value: string) => {
    const newReqs = [...form.requirements];
    newReqs[index] = value;
    setForm((prev) => ({ ...prev, requirements: newReqs }));
  };

  const addReq = () => {
    setForm((prev) => ({ ...prev, requirements: [...prev.requirements, ''] }));
  };

  const removeReq = (index: number) => {
    setForm((prev) => ({
      ...prev,
      requirements: prev.requirements.filter((_, i) => i !== index),
    }));
  };

  const handleStructReqChange = (
    index: number,
    field: keyof StructuredRequirement,
    value: string
  ) => {
    const newReqs = [...form.structuredRequirements];
    newReqs[index] = { ...newReqs[index], [field]: value };
    setForm((prev) => ({ ...prev, structuredRequirements: newReqs }));
  };

  const addStructReq = () => {
    setForm((prev) => ({
      ...prev,
      structuredRequirements: [
        ...prev.structuredRequirements,
        { skill: '', importance: 'preferred', level: 'متوسط' },
      ],
    }));
  };

  const removeStructReq = (index: number) => {
    setForm((prev) => ({
      ...prev,
      structuredRequirements: prev.structuredRequirements.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.organization.trim()) {
      setErrorMsg('يرجى ملء الحقول الإلزامية: عنوان الفرصة واسم الجهة.');
      return;
    }
    setErrorMsg(null);
    setLoading(true);
    await new Promise((res) => setTimeout(res, 800));
    setSubmitted(true);
    setLoading(false);
  };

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
      </div>

      <header className={styles.head}>
        <h1 className={styles.title}>نشر فرصة جديدة</h1>
        <p className={styles.subtitle}>
          حدد بيانات الفرصة والقدرات المطلوبة ليطابقها المحرك مباشرة مع أصحاب الأدلة الحقيقية.
        </p>
      </header>

      {errorMsg && (
        <div style={{ background: 'color-mix(in srgb, var(--danger) 8%, transparent)', border: '1px solid color-mix(in srgb, var(--danger) 30%, transparent)', color: 'var(--danger)', borderRadius: '10px', padding: '0.85rem 1.15rem', fontSize: '0.88rem', marginBlock: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <AlertTriangle size={18} aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      {submitted ? (
        <div className={styles.card} style={{ marginBlock: '1.5rem', borderColor: 'color-mix(in srgb, var(--proof) 40%, transparent)', background: 'color-mix(in srgb, var(--proof) 5%, transparent)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <ShieldCheck size={28} style={{ color: 'var(--proof-text)' }} aria-hidden="true" />
            <div>
              <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--ink)' }}>تم إنشاء الفرصة بنجاح</div>
              <div style={{ fontSize: '0.9rem', color: 'var(--ink-2)', marginTop: '0.25rem' }}>
                الحالة: <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--proof-text)' }}><Clock size={13} aria-hidden="true" /> نشطة ومتاحة للمطابقة</span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn" onClick={() => navigate(ROUTES.M17_RESULTS)}>
              عرض نتائج المطابقة
            </button>
            <button type="button" className="btn ghost" onClick={() => navigate(ROUTES.M17_OVERVIEW)}>
              العودة للفرص
            </button>
            <button type="button" className="btn ghost" onClick={() => { setSubmitted(false); setForm(INITIAL_FORM); }}>
              <Plus size={16} aria-hidden="true" /> إضافة فرصة أخرى
            </button>
          </div>
        </div>
      ) : (
        <div className={styles.card} style={{ marginBlock: '1rem' }}>
          <form onSubmit={handleSubmit}>
            <div className={styles.formSection}>
              <h2 className={styles.sectionTitle}>
                <Target size={18} style={{ color: 'var(--proof)', marginInlineEnd: '0.5rem' }} aria-hidden="true" />
                المعلومات الأساسية
              </h2>

              <div className={styles.formGroup}>
                <label htmlFor="opp-title">عنوان الفرصة *</label>
                <input
                  id="opp-title"
                  className={styles.input}
                  placeholder="مثال: تطوير بنية REST API لمعالجة الصوتيات"
                  value={form.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="opp-org">اسم الجهة أو الشركة *</label>
                <input
                  id="opp-org"
                  className={styles.input}
                  placeholder="مثال: مختبرات الابتكار الرقمي"
                  value={form.organization}
                  onChange={(e) => handleChange('organization', e.target.value)}
                  required
                />
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="opp-type">نوع الفرصة *</label>
                  <select
                    id="opp-type"
                    className={styles.input}
                    value={form.type}
                    onChange={(e) => handleChange('type', e.target.value as OpportunityType)}
                  >
                    {Object.entries(TYPE_LABEL).map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="opp-loc">نمط العمل *</label>
                  <select
                    id="opp-loc"
                    className={styles.input}
                    value={form.location}
                    onChange={(e) => handleChange('location', e.target.value as OpportunityLocation)}
                  >
                    {Object.entries(LOCATION_LABEL).map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="opp-field">المجال / التخصص</label>
                  <input
                    id="opp-field"
                    className={styles.input}
                    placeholder="مثال: هندسة النظم الخلفية"
                    value={form.field}
                    onChange={(e) => handleChange('field', e.target.value)}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="opp-city">المدينة</label>
                  <input
                    id="opp-city"
                    className={styles.input}
                    placeholder="مثال: الرياض"
                    value={form.city}
                    onChange={(e) => handleChange('city', e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="opp-comp">التعويض أو الميزانية</label>
                  <input
                    id="opp-comp"
                    className={styles.input}
                    placeholder="مثال: 12,000 ر.س"
                    value={form.compensation}
                    onChange={(e) => handleChange('compensation', e.target.value)}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="opp-dur">المدة المتوقعة</label>
                  <input
                    id="opp-dur"
                    className={styles.input}
                    placeholder="مثال: شهران"
                    value={form.duration}
                    onChange={(e) => handleChange('duration', e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="opp-deadline">الموعد النهائي للتقديم</label>
                  <input
                    id="opp-deadline"
                    className={styles.input}
                    type="date"
                    value={form.deadline}
                    onChange={(e) => handleChange('deadline', e.target.value)}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="opp-url">رابط الفرصة الأصلي (اختياري)</label>
                  <input
                    id="opp-url"
                    className={styles.input}
                    type="url"
                    placeholder="https://example.com/..."
                    value={form.url}
                    onChange={(e) => handleChange('url', e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={form.isVerifiedOrg}
                    onChange={(e) => handleChange('isVerifiedOrg', e.target.checked)}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--proof)' }}
                  />
                  <span>جهة موثقة بسجل تجاري معتمد</span>
                </label>
              </div>
            </div>

            <div className={styles.formSection}>
              <h2 className={styles.sectionTitle}>
                <FileText size={18} style={{ color: 'var(--proof)', marginInlineEnd: '0.5rem' }} aria-hidden="true" />
                وصف الفرصة *
              </h2>
              <div className={styles.formGroup}>
                <textarea
                  className={styles.textarea}
                  placeholder="صف تفاصيل الفرصة: السياق، الأهداف التقنية، الأدوار المطلوبة، وبيئة التسليم..."
                  value={form.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  rows={5}
                />
              </div>
            </div>

            <div className={styles.formSection}>
              <h2 className={styles.sectionTitle}>
                <List size={18} style={{ color: 'var(--proof)', marginInlineEnd: '0.5rem' }} aria-hidden="true" />
                المتطلبات العامة
              </h2>
              {form.requirements.map((req, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <input
                    className={styles.input}
                    placeholder="مثال: خبرة عملية في بناء REST APIs"
                    value={req}
                    onChange={(e) => handleReqChange(idx, e.target.value)}
                    style={{ flex: 1 }}
                  />
                  {form.requirements.length > 1 && (
                    <button
                      type="button"
                      className="btn ghost sm"
                      onClick={() => removeReq(idx)}
                      aria-label="حذف المتطلب"
                    >
                      <X size={14} aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
              <button type="button" className="btn ghost sm" onClick={addReq}>
                <Plus size={14} aria-hidden="true" /> إضافة متطلب عام
              </button>
            </div>

            <div className={styles.formSection}>
              <h2 className={styles.sectionTitle}>
                <Sparkles size={18} style={{ color: 'var(--proof)', marginInlineEnd: '0.5rem' }} aria-hidden="true" />
                المتطلبات المهارية المنظمة
              </h2>
              <p className={styles.hint} style={{ marginBottom: '0.75rem' }}>
                المحرك يقارن هذه المهارات مباشرة مع الأدلة المثبتة في ملفات المرشحين.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {form.structuredRequirements.map((req, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <input
                      className={styles.input}
                      placeholder="القدرة المطلوبة (مثل: FastAPI)"
                      value={req.skill}
                      onChange={(e) => handleStructReqChange(idx, 'skill', e.target.value)}
                      style={{ flex: 2, minWidth: '180px' }}
                    />
                    <select
                      className={styles.input}
                      value={req.importance}
                      onChange={(e) => handleStructReqChange(idx, 'importance', e.target.value as 'critical' | 'preferred')}
                      style={{ flex: 1, minWidth: '120px' }}
                    >
                      <option value="critical">حرج (أساسي)</option>
                      <option value="preferred">مفضل (إضافي)</option>
                    </select>
                    <input
                      className={styles.input}
                      placeholder="المستوى (مبتدئ / متوسط / متقدم / خبير)"
                      value={req.level}
                      onChange={(e) => handleStructReqChange(idx, 'level', e.target.value)}
                      style={{ flex: 1, minWidth: '120px' }}
                    />
                    {form.structuredRequirements.length > 1 && (
                      <button
                        type="button"
                        className="btn ghost sm"
                        onClick={() => removeStructReq(idx)}
                        aria-label="حذف المهارة المنظمة"
                      >
                        <X size={14} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                ))}
                <button type="button" className="btn ghost sm" onClick={addStructReq} style={{ alignSelf: 'flex-start' }}>
                  <Plus size={14} aria-hidden="true" /> إضافة مهارة منظمة
                </button>
              </div>
            </div>

            <div className={styles.actionRow} style={{ justifyContent: 'flex-end', marginTop: '1.5rem', gap: '0.75rem' }}>
              <button
                type="button"
                className="btn ghost"
                onClick={() => navigate(ROUTES.M17_OVERVIEW)}
              >
                إلغاء
              </button>
              <button
                type="submit"
                className="btn"
                disabled={loading}
              >
                {loading ? 'جاري النشر...' : 'نشر الفرصة'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default M17CreatePage;
