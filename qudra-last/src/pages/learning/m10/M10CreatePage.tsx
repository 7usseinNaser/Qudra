import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { QudraStore } from '../../../services/store';
import { Button } from '../../../components/ui/Button';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { ROUTES } from '../../../constants/routes';
import k from '../../../components/patterns/PageKit.module.css';
import styles from './m10.module.css';
import { AlertCircle, CheckCircle2, Sparkles } from 'lucide-react';

const DRAFT_STORAGE_KEY = 'qudra_m10_course_draft';

export const M10CreatePage: React.FC = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(DRAFT_STORAGE_KEY) || '{}').title || '';
    } catch {
      return '';
    }
  });
  const [provider, setProvider] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(DRAFT_STORAGE_KEY) || '{}').provider || '';
    } catch {
      return '';
    }
  });
  const [sourceUrl, setSourceUrl] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(DRAFT_STORAGE_KEY) || '{}').sourceUrl || '';
    } catch {
      return '';
    }
  });
  const [level, setLevel] = useState<'مبتدئ' | 'متوسط' | 'متقدم'>(() => {
    try {
      return JSON.parse(localStorage.getItem(DRAFT_STORAGE_KEY) || '{}').level || 'مبتدئ';
    } catch {
      return 'مبتدئ';
    }
  });
  const [durationHours, setDurationHours] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(DRAFT_STORAGE_KEY) || '{}').durationHours || 0;
    } catch {
      return 0;
    }
  });
  const [price, setPrice] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(DRAFT_STORAGE_KEY) || '{}').price || 0;
    } catch {
      return 0;
    }
  });
  const [language, setLanguage] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(DRAFT_STORAGE_KEY) || '{}').language || 'العربية';
    } catch {
      return 'العربية';
    }
  });
  const [gapAddressed, setGapAddressed] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(DRAFT_STORAGE_KEY) || '{}').gapAddressed || '';
    } catch {
      return '';
    }
  });
  const [description, setDescription] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(DRAFT_STORAGE_KEY) || '{}').description || '';
    } catch {
      return '';
    }
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [aiFilling, setAiFilling] = useState(false);

  const gaps = QudraStore.getGaps();
  const openGaps = gaps.filter((g) => g.status === 'OPEN');

  useEffect(() => {
    try {
      localStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({
          title,
          provider,
          sourceUrl,
          level,
          durationHours,
          price,
          language,
          gapAddressed,
          description,
        })
      );
    } catch {
      // Ignore localStorage errors
    }
  }, [title, provider, sourceUrl, level, durationHours, price, language, gapAddressed, description]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!title.trim() || !provider.trim() || !sourceUrl.trim()) {
      setErrorMsg('يرجى تعبئة الحقول الأساسية: عنوان الدورة، جهة التدريب، ورابط المصدر.');
      return;
    }
    if (!sourceUrl.startsWith('http://') && !sourceUrl.startsWith('https://')) {
      setErrorMsg('رابط المصدر يجب أن يكون رابطاً صحيحاً يبدأ بـ https:// أو http://');
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));

    const newCourse = {
      id: `course-${Date.now()}`,
      title: title.trim(),
      provider: provider.trim(),
      sourceUrl: sourceUrl.trim(),
      level,
      durationHours,
      price,
      language,
      gapAddressed: gapAddressed.trim(),
      description: description.trim(),
      evidence: [],
      progress: 0,
      status: 'NOT_STARTED' as const,
      enrolledAt: new Date().toISOString().split('T')[0],
    };

    QudraStore.addCourse(newCourse);
    localStorage.removeItem(DRAFT_STORAGE_KEY);
    setLoading(false);
    setSuccessMsg('تمت إضافة الدورة بنجاح وربطها بالفجوة المحددة.');

    setTimeout(() => navigate(ROUTES.M10_RESULTS, { state: { course: newCourse } }), 900);
  };

  const handleAIFill = async () => {
    if (!gapAddressed.trim()) {
      setErrorMsg('يرجى اختيار فجوة نشطة أولاً لتوليد الاقتراحات المناسبة.');
      return;
    }
    setAiFilling(true);
    await new Promise((r) => setTimeout(r, 800));
    setAiFilling(false);

    const suggestions = {
      title: `دورة تطبيقية لمعالجة: ${gapAddressed}`,
      provider: 'أكاديمية قُدرة',
      level: 'متوسط' as const,
      durationHours: 6,
      price: 0,
      language: 'العربية',
      description: `مسار تعلم تطبيقي مكثف لسد فجوة «${gapAddressed}» يشمل مشروعاً برمجياً عملياً وتحدياً نهائياً موثقاً.`,
    };

    setTitle(suggestions.title);
    setProvider(suggestions.provider);
    setLevel(suggestions.level);
    setDurationHours(suggestions.durationHours);
    setPrice(suggestions.price);
    setLanguage(suggestions.language);
    setDescription(suggestions.description);
  };

  return (
    <div className={`${k.page} ${k.narrow}`} dir="rtl">
      <PageHeader
        back={{
          label: 'العودة لمسارات التعلم',
          onClick: () => navigate(ROUTES.M10_OVERVIEW),
        }}
        title="إضافة دورة تدريبية خارجية"
        description="أضف دورة أو مساراً خارجياً واربطه بفجوة مهارية نشطة لبناء خطة تعلم وتجهيز الدليل التطبيقي."
      />

      {errorMsg && (
        <div
          role="alert"
          style={{
            background: 'var(--surface-2)',
            border: '1px solid var(--line-soft)',
            borderInlineStart: '4px solid var(--danger)',
            color: 'var(--ink)',
            borderRadius: 'var(--r-md)',
            padding: 'var(--s-3) var(--s-4)',
            fontSize: 'var(--t-small)',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--s-2)',
          }}
        >
          <AlertCircle size={18} color="var(--danger)" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      {successMsg && (
        <div
          role="status"
          style={{
            background: 'var(--proof-tint)',
            border: '1px solid var(--proof)',
            color: 'var(--proof-text)',
            borderRadius: 'var(--r-md)',
            padding: 'var(--s-3) var(--s-4)',
            fontSize: 'var(--t-small)',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--s-2)',
          }}
        >
          <CheckCircle2 size={18} aria-hidden="true" />
          <span>{successMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className={k.card}>
        <div className={k.cardHead}>
          <h2 className={k.h2}>بيانات الدورة التدريبية</h2>
          <span className={k.muted}>الحقول المعلمة بـ (*) مطلوبة</span>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="course-title">
            عنوان الدورة <span style={{ color: 'var(--gap-text)' }}>*</span>
          </label>
          <input
            id="course-title"
            className={styles.input}
            type="text"
            placeholder="مثال: اختبارات React المتقدمة — من الأساسيات إلى بيئات الإنتاج"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className={k.cols2}>
          <div className={styles.formGroup}>
            <label htmlFor="course-provider">
              جهة التدريب أو المنصة <span style={{ color: 'var(--gap-text)' }}>*</span>
            </label>
            <input
              id="course-provider"
              className={styles.input}
              type="text"
              placeholder="مثال: أكاديمية قُدرة، كورسيرا، إيدكس"
              value={provider}
              onChange={(e) => setProvider(e.target.value)}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="course-url">
              رابط المصدر <span style={{ color: 'var(--gap-text)' }}>*</span>
            </label>
            <input
              id="course-url"
              className={styles.input}
              type="url"
              dir="ltr"
              placeholder="https://example.com/course/..."
              value={sourceUrl}
              onChange={(e) => setSourceUrl(e.target.value)}
              required
            />
          </div>
        </div>

        <div className={styles.formGroup}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--s-1)' }}>
            <label htmlFor="gap-addressed" style={{ margin: 0 }}>
              الفجوة المهارية المستهدفة
            </label>
            {openGaps.length > 0 && (
              <button
                type="button"
                className={k.link}
                onClick={handleAIFill}
                disabled={aiFilling}
                style={{ fontSize: 'var(--t-small)' }}
              >
                <Sparkles size={13} aria-hidden="true" />
                {aiFilling ? 'جاري ملء الاقتراحات...' : 'توليد تفاصيل المسار ذكياً'}
              </button>
            )}
          </div>
          <select
            id="gap-addressed"
            className={styles.input}
            value={gapAddressed}
            onChange={(e) => setGapAddressed(e.target.value)}
          >
            <option value="">-- اختر فجوة نشطة لسدها --</option>
            {openGaps.map((g) => (
              <option key={g.id} value={g.description}>
                {g.description} ({g.gapType})
              </option>
            ))}
          </select>
        </div>

        <div className={k.cols3}>
          <div className={styles.formGroup}>
            <label htmlFor="course-level">المستوى التدريبي</label>
            <select
              id="course-level"
              className={styles.input}
              value={level}
              onChange={(e) => setLevel(e.target.value as typeof level)}
            >
              <option value="مبتدئ">مبتدئ</option>
              <option value="متوسط">متوسط</option>
              <option value="متقدم">متقدم</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="course-duration">المدة التقديرية (بالساعات)</label>
            <input
              id="course-duration"
              className={styles.input}
              type="number"
              min="0"
              dir="ltr"
              value={durationHours || ''}
              placeholder="6"
              onChange={(e) => setDurationHours(parseInt(e.target.value, 10) || 0)}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="course-price">الرسوم (بالدولار الأمريكي)</label>
            <input
              id="course-price"
              className={styles.input}
              type="number"
              min="0"
              step="1"
              dir="ltr"
              value={price || ''}
              placeholder="0 (مجاني)"
              onChange={(e) => setPrice(parseInt(e.target.value, 10) || 0)}
            />
          </div>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="course-language">لغة المحتوى</label>
          <select
            id="course-language"
            className={styles.input}
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="العربية">العربية</option>
            <option value="الإنجليزية">الإنجليزية</option>
            <option value="أخرى">أخرى</option>
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="course-desc">وصف المحتوى والمشروع التطبيقي المدمج</label>
          <textarea
            id="course-desc"
            className={styles.input}
            rows={3}
            placeholder="اكتب نبذة عن المعارف المكتسبة والمشروع البرمجي الذي سينتج الدليل عند إتمام هذا المسار..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className={k.actions} style={{ marginTop: 'var(--s-3)' }}>
          <Button variant="proof" size="md" type="submit" loading={loading}>
            حفظ وإضافة الدورة التدريبية
          </Button>
          <Button
            variant="ghost"
            size="md"
            type="button"
            onClick={() => navigate(ROUTES.M10_OVERVIEW)}
          >
            إلغاء والعودة
          </Button>
        </div>
      </form>
    </div>
  );
};

export default M10CreatePage;
