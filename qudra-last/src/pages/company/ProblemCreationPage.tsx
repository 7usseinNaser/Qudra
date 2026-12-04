/**
 * ProblemCreationPage: «صف مشكلتك» للشركة (UIUX-F، docs/ui-ux/PAGE_REVIEW.md).
 *
 * كان النموذج يطلب 9 حقول إلزامية دفعة واحدة. الآن:
 *  - حقلان أساسيان فقط يطابقان ما يطلبه الباك إند (ProblemCreate: title + description ≥ 10 أحرف) + المجال (domain، اختياري).
 *  - أمثلة جاهزة تملأ الوصف بنقرة.
 *  - «تفاصيل تساعد التحليل» مطوية واختيارية (هذه الحقول غير موجودة في مخطط الباك إند حالياً،
 *    راجع docs/ui-ux/BACKEND_UI_HANDOFF.md لكيف يُرسلها مطوّر الفرونت).
 *  - شرح لما يحدث بعد الضغط.
 * سلوك الإرسال لم يتغير (التنقل إلى صفحة التحليل). الربط بالـ API من مسؤولية مطوّر الفرونت.
 */
import { useCallback, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { PageHeader } from '../../components/patterns';
import { ProcessOverlay } from '../../components/overlays';
import { ProblemShell } from '../../components/domain/ProblemShell';
import { PROBLEM_DEMO } from '../../components/domain/problemDemo';
import styles from './ProblemCreationPage.module.css';

const MIN_DESCRIPTION = 10; // ProblemCreate.description: min_length=10

const EXAMPLES = [
  {
    label: 'منصة تعليمية',
    title: 'منصة جامعية للمواد والمواعيد',
    description: 'نريد منصة ويب يجد فيها الطلاب موادهم الدراسية ومواعيد المحاضرات والاختبارات في مكان واحد، مع تنبيهات قبل كل موعد.',
    domain: 'التعليم',
  },
  {
    label: 'تحليل مكالمات',
    title: 'تحليل مكالمات خدمة العملاء',
    description: 'لدينا آلاف المكالمات المسجلة شهرياً، ونريد استخراج أسباب الشكاوى المتكررة وتصنيفها تلقائياً لنعرف أين نحسّن الخدمة.',
    domain: 'خدمة العملاء',
  },
  {
    label: 'متجر إلكتروني',
    title: 'متجر للمنتجات اليدوية',
    description: 'نريد متجراً إلكترونياً لحرفيين محليين، فيه صفحات للمنتجات ودفع إلكتروني وتتبع للطلبات من الطلب حتى التوصيل.',
    domain: 'التجارة الإلكترونية',
  },
];

const DOMAINS = ['التقنية', 'التعليم', 'الصحة', 'التجارة الإلكترونية', 'خدمة العملاء', 'المالية', 'أخرى'];

const NEXT_STEPS = [
  { title: 'نستخرج القدرات المطلوبة', body: 'كل قدرة بمستواها وأهميتها، خلال ثوانٍ.' },
  { title: 'نرتّب المرشحين بالدليل', body: 'مع تفسير لما يغطيه كل مرشح وما ينقصه.' },
  { title: 'تكوّن الفريق', body: 'أصغر فريق يغطي القدرات معاً، ومساحة عمل للتنفيذ.' },
];

export function ProblemCreationPage() {
  const navigate = useNavigate();
  // الجولة 1: ?edit=1 = تبويب «الوصف» لمشكلة موجودة داخل كائن المشكلة
  const [params] = useSearchParams();
  const editing = params.get('edit') === '1';
  const [form, setForm] = useState({
    title: editing ? PROBLEM_DEMO.title : '',
    description: editing ? PROBLEM_DEMO.description : '',
    domain: editing ? PROBLEM_DEMO.domain : '',
    businessContext: '',
    desiredOutcome: '',
    constraints: '',
    budget: '',
    timeline: '',
    location: 'remote',
    teamSize: '3',
  });
  const [showDetails, setShowDetails] = useState(false);
  const [touched, setTouched] = useState(false);
  // UIUX: لحظة التحليل مرئية بدل الانتقال الفوري (عند الربط: مرّر pending حتى يرجع الطلب)
  const [analyzing, setAnalyzing] = useState(false);
  const goToAnalysis = useCallback(() => navigate(ROUTES.PROBLEM_ANALYSIS), [navigate]);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [key]: e.target.value });

  const descLength = form.description.trim().length;
  const descError = touched && descLength < MIN_DESCRIPTION ? `اكتب ${MIN_DESCRIPTION} أحرف على الأقل حتى نفهم المشكلة.` : null;
  const titleError = touched && !form.title.trim() ? 'أعطِ المشكلة عنواناً قصيراً.' : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!form.title.trim() || descLength < MIN_DESCRIPTION) return;
    setAnalyzing(true);
  };

  const applyExample = (ex: (typeof EXAMPLES)[number]) => setForm({ ...form, title: ex.title, description: ex.description, domain: ex.domain });

  const layout = (
    <div className={styles.layout}>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.field}>
          <label htmlFor="p-description" className={styles.label}>ما المشكلة التي تريد حلّها؟</label>
          <textarea
            id="p-description"
            className={`${styles.control} ${styles.textareaLg}`}
            value={form.description}
            onChange={set('description')}
            placeholder="مثال: نريد منصة يجد فيها الطلاب موادهم ومواعيدهم في مكان واحد…"
            rows={6}
            aria-invalid={!!descError}
            aria-describedby="p-description-hint"
          />
          <div className={styles.hintRow} id="p-description-hint">
            {descError ? <span className={styles.error}>{descError}</span> : <span>صف ما يحدث اليوم، وما الذي تريده أن يتغير.</span>}
            <span className={`${styles.counter} num`}>{descLength}</span>
          </div>
        </div>

        <div className={styles.examples}>
          <span className={styles.examplesLabel}>أو ابدأ من مثال:</span>
          {EXAMPLES.map((ex) => (
            <button key={ex.label} type="button" className={styles.chip} onClick={() => applyExample(ex)}>
              {ex.label}
            </button>
          ))}
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="p-title" className={styles.label}>عنوان قصير</label>
            <input
              id="p-title"
              className={styles.control}
              value={form.title}
              onChange={set('title')}
              placeholder="مثال: منصة جامعية للمواد والمواعيد"
              aria-invalid={!!titleError}
            />
            {titleError && <span className={styles.error}>{titleError}</span>}
          </div>
          <div className={styles.field}>
            <label htmlFor="p-domain" className={styles.label}>المجال <span className={styles.optional}>(اختياري)</span></label>
            <select id="p-domain" className={styles.control} value={form.domain} onChange={set('domain')}>
              <option value="">اختر المجال</option>
              {DOMAINS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>

        <div className={styles.details}>
          <button
            type="button"
            className={styles.detailsToggle}
            aria-expanded={showDetails}
            aria-controls="p-details"
            onClick={() => setShowDetails((v) => !v)}
          >
            <span>
              تفاصيل تساعد التحليل
              <span className={styles.optional}> (اختياري)</span>
            </span>
            <ChevronDown size={18} aria-hidden="true" className={styles.chev} />
          </button>

          {showDetails && (
            <div id="p-details" className={styles.detailsBody}>
              <div className={styles.field}>
                <label htmlFor="p-context" className={styles.label}>من المتأثر بالمشكلة؟</label>
                <textarea id="p-context" className={styles.control} rows={2} value={form.businessContext} onChange={set('businessContext')} placeholder="مثال: 4,000 طالب وعشرات الأساتذة" />
              </div>
              <div className={styles.field}>
                <label htmlFor="p-outcome" className={styles.label}>كيف تعرف أنها حُلّت؟</label>
                <textarea id="p-outcome" className={styles.control} rows={2} value={form.desiredOutcome} onChange={set('desiredOutcome')} placeholder="مثال: لا يفوّت أي طالب موعد اختبار" />
              </div>
              <div className={styles.row3}>
                <div className={styles.field}>
                  <label htmlFor="p-timeline" className={styles.label}>المدة المتوقعة</label>
                  <input id="p-timeline" className={styles.control} value={form.timeline} onChange={set('timeline')} placeholder="مثال: 3 أشهر" />
                </div>
                <div className={styles.field}>
                  <label htmlFor="p-budget" className={styles.label}>الميزانية</label>
                  <input id="p-budget" className={styles.control} value={form.budget} onChange={set('budget')} placeholder="مثال: 50,000 ريال" />
                </div>
                <div className={styles.field}>
                  <label htmlFor="p-teamSize" className={styles.label}>حجم الفريق</label>
                  <select id="p-teamSize" className={styles.control} value={form.teamSize} onChange={set('teamSize')}>
                    <option value="1">شخص واحد</option>
                    <option value="2">شخصان</option>
                    <option value="3">3 أشخاص</option>
                    <option value="5">5 أشخاص</option>
                  </select>
                </div>
              </div>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label htmlFor="p-constraints" className={styles.label}>قيود</label>
                  <input id="p-constraints" className={styles.control} value={form.constraints} onChange={set('constraints')} placeholder="مثال: يجب أن يعمل على الجوال" />
                </div>
                <div className={styles.field}>
                  <label htmlFor="p-location" className={styles.label}>طريقة العمل</label>
                  <select id="p-location" className={styles.control} value={form.location} onChange={set('location')}>
                    <option value="remote">عن بُعد</option>
                    <option value="onsite">في الموقع</option>
                    <option value="hybrid">هجين</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className={styles.actions}>
          <button type="submit" className="btn" disabled={analyzing} aria-busy={analyzing}>
            <Sparkles size={17} aria-hidden="true" /> {analyzing ? 'جارٍ التحليل…' : editing ? 'أعد التحليل' : 'حلّل المشكلة'}
          </button>
          <button type="button" className="btn ghost" onClick={() => navigate(ROUTES.COMPANY_HOME)}>
            إلغاء
          </button>
        </div>
      </form>

      <ProcessOverlay
        open={analyzing}
        title="نحلّل مشكلتك"
        lead="نحوّل وصفك إلى قدرات، ثم نبحث عمّن يملك دليلاً عليها."
        quote={form.description}
        steps={[
          { label: 'قراءة وصف المشكلة', result: 'حدّدنا الهدف والقيود' },
          { label: 'استخراج القدرات المطلوبة', result: 'القدرات جاهزة بمستوياتها' },
          { label: 'وزن كل قدرة بحسب مشكلتك', result: 'الأوزان محسوبة' },
          { label: 'ترتيب المرشحين بالدليل', result: 'الترتيب جاهز مع التفسير' },
        ]}
        onComplete={goToAnalysis}
      />

      <aside className={styles.aside} aria-label="ماذا يحدث بعد ذلك">
        <h2 className={styles.asideTitle}>ماذا يحدث بعد ذلك؟</h2>
        <ol className={styles.timeline}>
          {NEXT_STEPS.map((s, i) => (
            <li key={s.title}>
              <span className={styles.tN} aria-hidden="true">{i + 1}</span>
              <div>
                <strong>{s.title}</strong>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className={styles.privacy}>وصفك يبقى خاصاً بشركتك، ولا يُعرض على المرشحين إلا ما تختار مشاركته.</p>
      </aside>
    </div>
  );

  if (editing) {
    return (
      <ProblemShell active="brief">
        <h2 className={styles.tabTitle}>وصف المشكلة</h2>
        <p className={styles.tabLead}>عدّل الوصف متى شئت. كل تعديل يعيد استخراج القدرات وترتيب المرشحين.</p>
        {layout}
      </ProblemShell>
    );
  }

  return (
    <div className={`wrap ${styles.page}`} dir="rtl">
      <PageHeader
        eyebrow={
          <button type="button" className={styles.back} onClick={() => navigate(ROUTES.COMPANY_HOME)}>
            <ArrowRight size={15} aria-hidden="true" /> لوحة الشركة
          </button>
        }
        title="صف مشكلتك"
        description="اكتبها كما تشرحها لزميل. لا تحتاج مسمّى وظيفياً ولا قائمة مهارات، نحن نستخرجها."
      />

      {layout}
    </div>
  );
}

export default ProblemCreationPage;
