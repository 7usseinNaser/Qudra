import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import { PageHeader } from '../../../components/patterns/PageHeader';
import styles from './M18CreatePage.module.css';

interface FormData {
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  requiredSkills: string;
  budget: string;
  timeline: string;
}

const categories = [
  'هندسة البرمجيات والتطوير',
  'الذكاء الاصطناعي وتعلم الآلة',
  'علم وتحليل البيانات',
  'البنية التحتية والعمليات السحابية',
  'الأمن السيبراني وحماية النظم',
  'تصميم واجهات وتجربة المستخدم',
  'إدارة وتطوير المنتجات',
  'أخرى',
];

const priorities = [
  { value: 'low', label: 'منخفضة' },
  { value: 'medium', label: 'متوسطة' },
  { value: 'high', label: 'عالية' },
  { value: 'critical', label: 'حرجة' },
];

export function M18CreatePage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormData>({
    title: '',
    description: '',
    category: '',
    priority: 'medium',
    requiredSkills: '',
    budget: '',
    timeline: '',
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = () => {
    const newErrors: Partial<FormData> = {};
    if (!formData.title.trim()) newErrors.title = 'عنوان المشكلة مطلوب';
    if (!formData.description.trim()) newErrors.description = 'وصف المشكلة مطلوب';
    if (!formData.category) newErrors.category = 'يرجى اختيار التصنيف التقني';
    if (!formData.requiredSkills.trim()) newErrors.requiredSkills = 'القدرات المطلوبة مطلوبة';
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
    setTimeout(() => navigate(ROUTES.M18_RESULTS), 1500);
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
          <h1 className="scr-t">تم تسجيل المشكلة التقنية بنجاح</h1>
          <p style={{ color: 'var(--ink-2)', margin: 0 }}>
            جاري توجيهك إلى صفحة مطابقة الكفاءات وفحص الأدلة المتاحة...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main id="main" className={styles.page} tabIndex={-1} dir="rtl">
      {/* ═══ الرأس القياسي مع زر الرجوع ═══ */}
      <PageHeader
        title="طرح مشكلة تقنية جديدة"
        eyebrow="مطابقة الكفاءات بالأدلة"
        description="حدّد متطلبات المشكلة والقدرات المطلوبة ليقوم محرك قُدرة بمطابقة أفضل المرشحين بناءً على أدلتهم المُثبتة."
        back={{
          label: 'العودة لمساحة العمل',
          onClick: () => navigate(ROUTES.M18_OVERVIEW),
        }}
      />

      {/* ═══ نموذج المشكلة ═══ */}
      <form onSubmit={handleSubmit} className={styles.formCard} noValidate>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>المعلومات الأساسية للمشكلة</h2>
          <div className={styles.field}>
            <label htmlFor="title" className={styles.label}>
              عنوان المشكلة <span className={styles.required}>*</span>
            </label>
            <input
              type="text"
              id="title"
              className={`${styles.input} ${errors.title ? styles.error : ''}`}
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="مثال: بناء نظام توصيات ذكي للمسارات التعليمية"
              disabled={isSubmitting}
              aria-invalid={!!errors.title}
            />
            {errors.title && <span className={styles.errorMsg}>{errors.title}</span>}
          </div>

          <div className={styles.field}>
            <label htmlFor="description" className={styles.label}>
              وصف التحدي والنتيجة المتوقعة <span className={styles.required}>*</span>
            </label>
            <textarea
              id="description"
              className={`${styles.textarea} ${errors.description ? styles.error : ''}`}
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="صف المشكلة الفنية: ما هو التحدي؟ ما هي المخرجات المطلوبة؟ وما هي القيود التقنية؟"
              rows={4}
              disabled={isSubmitting}
              aria-invalid={!!errors.description}
            />
            {errors.description && <span className={styles.errorMsg}>{errors.description}</span>}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>التصنيف والأولوية</h2>
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="category" className={styles.label}>
                التصنيف التقني <span className={styles.required}>*</span>
              </label>
              <select
                id="category"
                className={`${styles.select} ${errors.category ? styles.error : ''}`}
                value={formData.category}
                onChange={(e) => handleChange('category', e.target.value)}
                disabled={isSubmitting}
                aria-invalid={!!errors.category}
              >
                <option value="">اختر التصنيف</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              {errors.category && <span className={styles.errorMsg}>{errors.category}</span>}
            </div>

            <div className={styles.field}>
              <span className={styles.label}>الأولوية</span>
              <div className={styles.priorityGroup} role="radiogroup" aria-label="أولوية المشكلة">
                {priorities.map((p) => (
                  <label
                    key={p.value}
                    className={`${styles.priorityOption} ${formData.priority === p.value ? styles.selectedPriority : ''}`}
                  >
                    <input
                      type="radio"
                      name="priority"
                      value={p.value}
                      checked={formData.priority === p.value}
                      onChange={() => handleChange('priority', p.value)}
                      disabled={isSubmitting}
                    />
                    {p.label}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>القدرات والمهارات المطلوبة</h2>
          <div className={styles.field}>
            <label htmlFor="requiredSkills" className={styles.label}>
              القدرات المستهدفة <span className={styles.required}>*</span>
            </label>
            <input
              type="text"
              id="requiredSkills"
              className={`${styles.input} ${errors.requiredSkills ? styles.error : ''}`}
              value={formData.requiredSkills}
              onChange={(e) => handleChange('requiredSkills', e.target.value)}
              placeholder="مثال: FastAPI, PostgreSQL, Docker, Microservices"
              disabled={isSubmitting}
              aria-invalid={!!errors.requiredSkills}
            />
            {errors.requiredSkills && <span className={styles.errorMsg}>{errors.requiredSkills}</span>}
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="budget" className={styles.label}>الميزانية التقديرية (اختياري)</label>
              <input
                type="text"
                id="budget"
                className={styles.input}
                value={formData.budget}
                onChange={(e) => handleChange('budget', e.target.value)}
                placeholder="مثال: 15,000 - 25,000 ر.س"
                disabled={isSubmitting}
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="timeline" className={styles.label}>المدى الزمني المستهدف (اختياري)</label>
              <input
                type="text"
                id="timeline"
                className={styles.input}
                value={formData.timeline}
                onChange={(e) => handleChange('timeline', e.target.value)}
                placeholder="مثال: خلال شهرين"
                disabled={isSubmitting}
              />
            </div>
          </div>
        </section>

        <div className={styles.actions}>
          <button
            type="button"
            className="btn ghost"
            onClick={() => navigate(ROUTES.M18_OVERVIEW)}
            disabled={isSubmitting}
          >
            إلغاء والعودة
          </button>
          <button
            type="submit"
            className="btn dark"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'جاري الحفظ...' : 'إنشاء المشكلة ومطابقة الكفاءات'}
          </button>
        </div>
      </form>
    </main>
  );
}

export default M18CreatePage;
