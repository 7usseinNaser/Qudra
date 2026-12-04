import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import { PageHeader } from '../../../components/patterns/PageHeader';
import styles from './M19CreatePage.module.css';

interface FormData {
  name: string;
  email: string;
  title: string;
  phone: string;
  stage: string;
  skills: string;
  notes: string;
}

const stages = [
  { value: 'sourced', label: 'استقطاب' },
  { value: 'screening', label: 'فرز أولي' },
  { value: 'technical', label: 'تقييم تقني' },
  { value: 'interview', label: 'مقابلة' },
  { value: 'offer', label: 'تقديم عرض' },
  { value: 'hired', label: 'تم التعيين' },
];

export function M19CreatePage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    title: '',
    phone: '',
    stage: 'sourced',
    skills: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = () => {
    const newErrors: Partial<FormData> = {};
    if (!formData.name.trim()) newErrors.name = 'اسم المرشح مطلوب';
    if (!formData.email.trim()) newErrors.email = 'البريد الإلكتروني مطلوب';
    if (!formData.title.trim()) newErrors.title = 'المسمى الوظيفي مطلوب';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    setSubmitSuccess(true);
    setTimeout(() => navigate(ROUTES.M19_OVERVIEW), 1500);
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  if (submitSuccess) {
    return (
      <main id="main" className={styles.page} tabIndex={-1} dir="rtl">
        <div className={styles.successCard} role="status">
          <div className={styles.successIcon} aria-hidden="true">✓</div>
          <h1 className="scr-t">تمت إضافة المرشح للمسار بنجاح</h1>
          <p style={{ color: 'var(--ink-2)', margin: 0 }}>
            جاري توجيهك إلى لوحة مسار التوظيف والتقييم...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main id="main" className={styles.page} tabIndex={-1} dir="rtl">
      {/* ═══ الرأس القياسي مع زر الرجوع ═══ */}
      <PageHeader
        title="إضافة مرشح جديد إلى المسار"
        eyebrow="تتبع الكفاءات في خط التوظيف"
        description="سجّل بيانات المرشح وحدد مرحلة دخوله الأولية لربط قدراته بأدلة الإثبات المتاحة."
        back={{
          label: 'العودة لمسار التوظيف',
          onClick: () => navigate(ROUTES.M19_OVERVIEW),
        }}
      />

      <form onSubmit={handleSubmit} className={styles.formCard} noValidate>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>معلومات المرشح الأساسية</h2>
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="name" className={styles.label}>
                الاسم الكامل <span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                id="name"
                className={`${styles.input} ${errors.name ? styles.error : ''}`}
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="مثال: سارة المطيري"
                disabled={isSubmitting}
                aria-invalid={!!errors.name}
              />
              {errors.name && <span className={styles.errorMsg}>{errors.name}</span>}
            </div>

            <div className={styles.field}>
              <label htmlFor="email" className={styles.label}>
                البريد الإلكتروني <span className={styles.required}>*</span>
              </label>
              <input
                type="email"
                id="email"
                className={`${styles.input} ${errors.email ? styles.error : ''}`}
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="sara@example.com"
                disabled={isSubmitting}
                aria-invalid={!!errors.email}
              />
              {errors.email && <span className={styles.errorMsg}>{errors.email}</span>}
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="title" className={styles.label}>
                المسمى الوظيفي <span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                id="title"
                className={`${styles.input} ${errors.title ? styles.error : ''}`}
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                placeholder="مثال: مهندسة برمجيات أول — Backend"
                disabled={isSubmitting}
                aria-invalid={!!errors.title}
              />
              {errors.title && <span className={styles.errorMsg}>{errors.title}</span>}
            </div>

            <div className={styles.field}>
              <label htmlFor="phone" className={styles.label}>رقم الهاتف</label>
              <input
                type="tel"
                id="phone"
                className={styles.input}
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="+966 50 123 4567"
                disabled={isSubmitting}
                dir="ltr"
              />
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>مرحلة المسار والقدرات</h2>
          <div className={styles.field}>
            <label htmlFor="stage" className={styles.label}>مرحلة الدخول في المسار</label>
            <select
              id="stage"
              className={styles.select}
              value={formData.stage}
              onChange={(e) => handleChange('stage', e.target.value)}
              disabled={isSubmitting}
            >
              {stages.map((stg) => (
                <option key={stg.value} value={stg.value}>{stg.label}</option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="skills" className={styles.label}>المهارات والقدرات المفحوصة (مفصولة بفواصل)</label>
            <input
              type="text"
              id="skills"
              className={styles.input}
              value={formData.skills}
              onChange={(e) => handleChange('skills', e.target.value)}
              placeholder="FastAPI, PostgreSQL, Docker, Microservices"
              disabled={isSubmitting}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="notes" className={styles.label}>ملاحظات لجنة التقييم الأولية</label>
            <textarea
              id="notes"
              className={styles.textarea}
              value={formData.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
              placeholder="أي ملاحظات حول سجل الخبرة أو الأدلة المقدمة..."
              rows={3}
              disabled={isSubmitting}
            />
          </div>
        </section>

        <div className={styles.actions}>
          <button
            type="button"
            className="btn ghost"
            onClick={() => navigate(ROUTES.M19_OVERVIEW)}
            disabled={isSubmitting}
          >
            إلغاء والعودة
          </button>
          <button
            type="submit"
            className="btn dark"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'جاري الإضافة...' : 'إضافة المرشح إلى المسار'}
          </button>
        </div>
      </form>
    </main>
  );
}

export default M19CreatePage;
