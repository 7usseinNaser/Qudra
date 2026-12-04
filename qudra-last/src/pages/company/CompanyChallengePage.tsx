import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import { PageHeader } from '../../components/patterns';
import pageKit from '../../components/patterns/PageKit.module.css';
import styles from './CompanyChallengePage.module.css';

export function CompanyChallengePage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    skill: '',
    difficulty: 'intermediate',
    deadline: '',
    instructions: '',
    evalCriteria: '',
  });
  const [saved, setSaved] = useState<'draft' | 'published' | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved('published');
  };

  const handleDraft = () => {
    setSaved('draft');
  };

  return (
    <main id="main" className={`${pageKit.page} ${pageKit.narrow}`} tabIndex={-1} dir="rtl">
      <PageHeader
        back={{ label: 'لوحة الشركة', onClick: () => navigate(ROUTES.COMPANY_HOME) }}
        eyebrow="تقييم الكفاءات"
        title="إنشاء تحدٍّ للمرشحين"
        description="التحدي يقوّي الأدلة ويميّز المرشحين بالعمل العملي لا بالادّعاء."
        actions={
          saved ? (
            <span
              className={pageKit.stamp}
              data-state={saved === 'published' ? 'proven' : 'neutral'}
            >
              {saved === 'published' ? '✓ تم نشر التحدي' : '✓ تم الحفظ كمسودة'}
            </span>
          ) : undefined
        }
      />

      {saved && (
        <div className={pageKit.note} data-state={saved === 'published' ? 'proven' : 'neutral'}>
          <div className={styles.savedContent}>
            <span>{saved === 'published' ? '✓ تم نشر التحدي وهو متاح الآن للمرشحين.' : '✓ تم حفظ التحدي كمسودة.'}</span>
            {saved === 'published' && (
              <button
                type="button"
                className="btn ghost"
                onClick={() => navigate(ROUTES.COMPANY_CANDIDATES)}
              >
                متابعة المرشحين ←
              </button>
            )}
          </div>
        </div>
      )}

      <form className={`${pageKit.card} ${styles.form}`} onSubmit={handleSubmit}>
        <div className={pageKit.field}>
          <label htmlFor="ch-title" className={pageKit.label}>عنوان التحدي</label>
          <input
            id="ch-title"
            type="text"
            className={pageKit.input}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="مثال: بناء واجهة REST لمتجر إلكتروني"
            required
          />
        </div>

        <div className={pageKit.cols3}>
          <div className={pageKit.field}>
            <label htmlFor="ch-skill" className={pageKit.label}>المهارة المقيَّمة</label>
            <input
              id="ch-skill"
              type="text"
              className={pageKit.input}
              value={form.skill}
              onChange={(e) => setForm({ ...form, skill: e.target.value })}
              placeholder="مثال: FastAPI"
              required
            />
          </div>
          <div className={pageKit.field}>
            <label htmlFor="ch-difficulty" className={pageKit.label}>الصعوبة</label>
            <select
              id="ch-difficulty"
              className={pageKit.select}
              value={form.difficulty}
              onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
            >
              <option value="beginner">تأسيسي</option>
              <option value="intermediate">متوسط</option>
              <option value="advanced">متقدم</option>
            </select>
          </div>
          <div className={pageKit.field}>
            <label htmlFor="ch-deadline" className={pageKit.label}>المهلة</label>
            <input
              id="ch-deadline"
              type="text"
              className={pageKit.input}
              value={form.deadline}
              onChange={(e) => setForm({ ...form, deadline: e.target.value })}
              placeholder="مثال: 3 أيام"
              required
            />
          </div>
        </div>

        <div className={pageKit.field}>
          <label htmlFor="ch-instructions" className={pageKit.label}>التعليمات</label>
          <textarea
            id="ch-instructions"
            className={pageKit.textarea}
            value={form.instructions}
            onChange={(e) => setForm({ ...form, instructions: e.target.value })}
            placeholder="صف المطلوب بدقة من المرشح أثناء تنفيذ التحدي..."
            rows={5}
            required
          />
        </div>

        <div className={pageKit.field}>
          <label htmlFor="ch-criteria" className={pageKit.label}>معايير التقييم</label>
          <textarea
            id="ch-criteria"
            className={pageKit.textarea}
            value={form.evalCriteria}
            onChange={(e) => setForm({ ...form, evalCriteria: e.target.value })}
            placeholder="ما الذي يُقيَّم؟ مثال: جودة وهيكلة الكود، الأداء، كتابة الاختبارات، التوثيق..."
            rows={4}
            required
          />
        </div>

        <div className={pageKit.formFoot}>
          <button type="button" className="btn ghost" onClick={handleDraft}>
            حفظ كمسودة
          </button>
          <button type="submit" className="btn">
            نشر التحدي
          </button>
        </div>
      </form>
    </main>
  );
}

export default CompanyChallengePage;
