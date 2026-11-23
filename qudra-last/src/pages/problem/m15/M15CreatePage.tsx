import React, { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, FileText, AlertCircle, Loader2 } from 'lucide-react';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { ProblemsService, CreateProblemPayload } from '../../../services/problems.service';
import { useProblem } from '../../../contexts/useProblem';
import styles from './m15.module.css';

const EXAMPLES = [
  { title: 'تطبيق جامعي', text: 'أريد بناء تطبيق يساعد طلاب الجامعة على إيجاد موادهم ومواعيدهم بسهولة.' },
  { title: 'تحليل مكالمات', text: 'عندنا مركز اتصال يستقبل 400 مكالمة عربية يوميًا، ونريد تحويلها إلى نص وتحليل الشكاوى.' },
  { title: 'متجر إلكتروني', text: 'أريد متجرًا إلكترونيًا صغيرًا لبيع منتجات يدوية، مع دفع إلكتروني وتتبّع للطلبات.' },
];

const DOMAINS: { value: string; label: string }[] = [
  { value: 'General', label: 'عام' },
  { value: 'Education', label: 'التعليم' },
  { value: 'E-commerce', label: 'التجارة الإلكترونية' },
  { value: 'Healthcare', label: 'الرعاية الصحية' },
  { value: 'FinTech', label: 'التقنية المالية' },
  { value: 'Customer Support', label: 'خدمة العملاء' },
  { value: 'SaaS', label: 'البرمجيات كخدمة' },
  { value: 'Logistics', label: 'الخدمات اللوجستية' },
  { value: 'Real Estate', label: 'العقارات' },
  { value: 'Media', label: 'الإعلام والمحتوى' },
  { value: 'Gaming', label: 'الألعاب' },
  { value: 'AI/ML', label: 'الذكاء الاصطناعي وتعلم الآلة' },
  { value: 'IoT', label: 'إنترنت الأشياء' },
];

export const M15CreatePage: React.FC = () => {
  const navigate = useNavigate();
  const { setProblemText } = useProblem();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [domain, setDomain] = useState('General');
  const [hasError, setHasError] = useState(false);
  const [errorField, setErrorField] = useState<'title' | 'description' | null>(null);
  const [creating, setCreating] = useState(false);
  const [showExplain, setShowExplain] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const validate = useCallback(() => {
    let valid = true;
    if (!title.trim()) {
      setErrorField('title');
      valid = false;
    } else if (!description.trim() || description.trim().length < 15) {
      setErrorField('description');
      valid = false;
    }
    setHasError(!valid);
    return valid;
  }, [title, description]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setCreating(true);
    setHasError(false);

    try {
      const payload: CreateProblemPayload = { title: title.trim(), description: description.trim(), domain };
      const result = await ProblemsService.create(payload);
      setProblemText(description.trim());
      navigate(`/problem/analysis/${result.id}`);
    } catch (err) {
      console.error('Create problem failed:', err);
      setHasError(true);
      setErrorField('description');
    }
    setCreating(false);
  };

  const handleUseExample = (example: { title: string; text: string }) => {
    setTitle(example.title);
    setDescription(example.text);
    setHasError(false);
    setErrorField(null);
    if (textareaRef.current) textareaRef.current.focus();
  };

  return (
    <div className={`${styles.page} ${styles.narrow}`} dir="rtl">
      <PageHeader
        back={{ label: 'العودة للمشكلات', onClick: () => navigate('/problem') }}
        title="إنشاء مشكلة جديدة"
        description="اكتب مشكلتك بلغتك — سنستخرج القدرات المطلوبة بدقة ونولّد مسار التحديات والمطابقة المناسب."
        actions={
          <button
            type="button"
            className="btn sm ghost"
            onClick={() => setShowExplain(!showExplain)}
          >
            <Sparkles size={14} aria-hidden="true" />
            {showExplain ? 'إخفاء التفسير' : 'كيف يعمل الإنشاء؟'}
          </button>
        }
      />

      {showExplain && (
        <section className={styles.drawer} aria-label="شرح آلية التحليل">
          <h3 className={styles.drawerTitle}>
            <Sparkles size={16} aria-hidden="true" />
            تفسير الذكاء الاصطناعي: من الإنشاء إلى المطابقة
          </h3>
          <p style={{ margin: 0 }}>
            عند حفظ المشكلة وبدء التحليل، يقوم المحلل الآلي باستخراج المتطلبات الفنية والقدرات المستهدفة مباشرة من وصفك، وربط كل قدرة بسبب مقنع، لتجهيزها لمطابقة الكفاءات المؤهلة بالأدلة المثبتة.
          </p>
        </section>
      )}

      <form onSubmit={handleSubmit} className={styles.card}>
        <div className={styles.field}>
          <label htmlFor="problem-title" className={styles.label}>
            <span>عنوان المشكلة <span className={styles.required}>*</span></span>
          </label>
          <input
            id="problem-title"
            type="text"
            className={`${styles.input} ${hasError && errorField === 'title' ? styles.inputError : ''}`}
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (e.target.value.trim()) {
                setHasError(false);
                setErrorField(null);
              }
            }}
            placeholder="مثال: تطبيق جامعي لإدارة المواد والمواعيد"
            maxLength={120}
            disabled={creating}
            aria-invalid={hasError && errorField === 'title'}
          />
          {hasError && errorField === 'title' && (
            <p className={styles.fieldError}>
              <AlertCircle size={14} aria-hidden="true" />
              يرجى إدخال عنوان واضح ومحدد للمشكلة
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="problem-domain" className={styles.label}>
            <span>النطاق أو المجال التخصصي</span>
          </label>
          <select
            id="problem-domain"
            className={styles.select}
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            disabled={creating}
          >
            {DOMAINS.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="problem-description" className={styles.label}>
            <span>وصف المشكلة والنتيجة المطلوبة <span className={styles.required}>*</span></span>
            <span className={styles.charCount}>{description.length} / 2000</span>
          </label>
          <textarea
            id="problem-description"
            ref={textareaRef}
            className={`${styles.textarea} ${hasError && errorField === 'description' ? styles.inputError : ''}`}
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              if (e.target.value.trim().length >= 15) {
                setHasError(false);
                setErrorField(null);
              }
            }}
            placeholder="اكتب المشكلة بلغتك الطبيعية... مثال: أريد بناء تطبيق يساعد الطلاب على تنظيم جداولهم والتنبيه قبل المحاضرات بمرونة وسهولة."
            rows={5}
            maxLength={2000}
            disabled={creating}
            aria-invalid={hasError && errorField === 'description'}
          />
          {hasError && errorField === 'description' && (
            <p className={styles.fieldError}>
              <AlertCircle size={14} aria-hidden="true" />
              الوصف قصير جداً — يرجى كتابة 15 حرفاً على الأقل لتوضيح المشكلة
            </p>
          )}
          <span className={styles.hint}>
            صف <b>ما النتيجة التي ترغب بتحقيقها</b> وسيقوم النظام باستخراج المهارات والقدرات المناسبة.
          </span>
        </div>

        <div className={styles.field}>
          <span className={styles.label}>أو ابدأ من أحد النماذج الجاهزة:</span>
          <div className={styles.examplesGrid}>
            {EXAMPLES.map((ex, i) => (
              <button
                key={i}
                type="button"
                className={styles.exampleBtn}
                onClick={() => handleUseExample(ex)}
                disabled={creating}
              >
                <b>
                  <Sparkles size={14} aria-hidden="true" />
                  {ex.title}
                </b>
                <span>{ex.text}</span>
              </button>
            ))}
          </div>
        </div>

        <footer className={styles.formFoot}>
          <button
            type="submit"
            className="btn lg"
            disabled={creating}
          >
            {creating ? (
              <>
                <Loader2 size={16} className={styles.spin} aria-hidden="true" />
                جاري الإنشاء والتحليل…
              </>
            ) : (
              <>
                <FileText size={16} aria-hidden="true" />
                إنشاء وبدء التحليل
              </>
            )}
          </button>
          <button
            type="button"
            className="btn lg ghost"
            onClick={() => navigate('/problem')}
            disabled={creating}
          >
            إلغاء
          </button>
        </footer>
      </form>
    </div>
  );
};

export default M15CreatePage;
