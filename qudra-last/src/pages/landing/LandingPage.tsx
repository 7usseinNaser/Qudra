/**
 * LandingPage: الصفحة الرئيسية لقُدرة (UIUX: «الموقع نايم»، 2026-11-09).
 *
 * القرار: الصفحة تُري الفكرة تعمل بدل أن تصفها.
 * 1. Hero منقسم: الأطروحة + عرض حي للمطابقة (مشكلة ← قدرات ← ترتيب بالدليل ← تفسير).
 * 2. كتلة داكنة واحدة مقصودة: «السيرة تقول، الدليل يثبت» مع مؤشر الادّعاء والدليل.
 * 3. أربع خطوات تظهر بالتتابع مع خط تقدّم.
 * 4. Bento: تفسير النتيجة + أوزان المحرك الفعلية + الفريق.
 * 5. لمن قُدرة (الشركة أولاً) + الدعوة الأخيرة.
 *
 * الحركة: CSS + IntersectionObserver فقط، وكلها تتوقف مع prefers-reduced-motion.
 * كل البيانات هنا توضيحية ما عدا الأوزان (app/services/capability_scoring_service.py).
 */

import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  Check,
  ChevronDown,
  CircleDashed,
  FileText,
  HelpCircle,
  ListChecks,
  Moon,
  Scale,
  Sun,
  UsersRound,
} from 'lucide-react'
import { ROUTES } from '../../constants/routes'
import { useTheme } from '../../contexts/useTheme'
import { QudraLogo } from '../../components/ui/QudraLogo'
import styles from './LandingPage.module.css'

const SIGNUP_COMPANY = `${ROUTES.SIGNUP}?role=company`
const SIGNUP_TALENT = `${ROUTES.SIGNUP}?role=talent`

/* ─── العرض الحي في الـHero (بيانات توضيحية) ─── */
const DEMO_PROBLEM = 'نظام الحجز عندنا يتوقف وقت الذروة، ونحتاج من يجعله يتحمّل 10,000 طلب في الدقيقة.'
const DEMO_CAPS = [
  { name: 'تصميم أنظمة موزعة', w: 35 },
  { name: 'قواعد بيانات تحت الضغط', w: 30 },
  { name: 'التخزين المؤقت', w: 20 },
  { name: 'المراقبة والتنبيه', w: 15 },
]
const DEMO_PEOPLE = [
  { name: 'ريم العتيبي', initial: 'ر', proven: 78, claimed: 8, note: 'تغطي 3 من 4 قدرات بدليل موثق' },
  { name: 'فهد القحطاني', initial: 'ف', proven: 52, claimed: 19, note: 'دليل قوي في قواعد البيانات' },
  { name: 'سلمان الحربي', initial: 'س', proven: 20, claimed: 44, note: 'سيرته أطول، ودليله أقل' },
]
/* مراحل العرض: 0 المشكلة، 1 القدرات، 2 الترتيب، 3 التفسير */
const STAGE_MS = [1900, 1700, 2100, 4200]

const STEPS = [
  { icon: FileText, title: 'تصف المشكلة', body: 'بلغتك العادية، بلا مسمّى وظيفي ولا قائمة مهارات عامة.' },
  { icon: ListChecks, title: 'نستخرج القدرات', body: 'كل قدرة بوزنها في مشكلتك، وسبب الحاجة الهندسية إليها.' },
  { icon: Scale, title: 'نرتّب بالدليل', body: 'ما أثبته المرشح يُحتسب. ما كتبه عن نفسه فقط لا يرفع الترتيب.' },
  { icon: UsersRound, title: 'نكوّن الفريق', body: 'أصغر فريق يغطي القدرات كلها، ويكمّل أعضاؤه بعضهم.' },
]

const WEIGHTS = [
  { key: 'practical', label: 'تحديات عملية', value: 40 },
  { key: 'project', label: 'مشاريع منجزة', value: 30 },
  { key: 'oral', label: 'تقييم شفهي', value: 20 },
  { key: 'fresh', label: 'حداثة الدليل', value: 10 },
]

const CLAIMS = [
  { name: 'تصميم الواجهات UI/UX', evidence: 3, source: 'محاكاة ومشروع' },
  { name: 'التفكير بالمنتج Product', evidence: 2, source: 'محاكاة تقييمية' },
  { name: 'React', evidence: 0, source: '' },
  { name: 'Node.js', evidence: 0, source: '' },
  { name: 'Kubernetes', evidence: 0, source: '' },
  { name: 'Machine Learning', evidence: 0, source: '' },
]

const FAQS = [
  {
    q: 'كيف يختلف ترتيب قُدرة عن منصات التوظيف والسير الذاتية التقليدية؟',
    a: 'في قُدرة، لا نعتمد على الكلمات المكتوبة ذاتياً. ترتيب المرشحين يُبنى حصراً على أدلة موثقة: تحديات عملية برمجية، مشاريع منجزة مفحوصة، وتقييمات شفهية لشرح القرارات. كل نتيجة يرافقها تفسير صريح لسبب الترتيب وما ينقص كل مرشح.'
  },
  {
    q: 'كيف تبدأ الشركة في طرح مشكلتها؟',
    a: 'تصف مشكلتك التقنية بلغتك الطبيعية بلا مسميات وظيفية مسبقة. يستخرج النظام القدرات اللازمة وأوزانها التلقائية، ويعرض فوراً المرشحين الأعلى دليلاً أو فريقاً متكاملاً لسد جميع متطلبات المشكلة.'
  },
  {
    q: 'كيف يثبت المهندس كفاءته وما هي أنواع الأدلة المقبولة؟',
    a: 'يمكنك ربط مستودعات GitHub لفحص الكود ومساهماتك الفعلية، أو حل تحديات عملية تحاكي مشكلات الإنتاج الواقعية، أو إجراء تقييم شفهي مسجل. كل دليل يُضاف يُمنح إيصالاً توثيقياً ويرفع وزن قدرتك المثبتة.'
  },
  {
    q: 'ماذا يحدث إذا كان لدى المرشح مهارة كتبها دون دليل؟',
    a: 'تظل المهارة ظاهرة في ملفه تحت وسم «مكتوب فقط»، لكنها لا ترفع درجة مطابقته للمشاريع. تحول قُدرة النواقص إلى مسار عملي يقترح تحدياً أو مراجعة لسد الفجوة وتحويلها إلى دليل مثبت.'
  },
  {
    q: 'هل توجد أي رسوم أو شروط معقدة للبدء؟',
    a: 'التسجيل واستكشاف المنصة وطرح المشكلة الأولى أو بناء ملف القدرات مجاني تماماً. المنصة تعتمد نموذج شفافية كامل في عرض الأدلة والنتائج دون أي رسوم خفية.'
  }
]

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** يُظهر العناصر ذات data-reveal عند دخولها الشاشة (مرة واحدة) */
function useReveal(root: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current
    if (!el) return
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      items.forEach((i) => i.setAttribute('data-shown', ''))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute('data-shown', '')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -5% 0px' },
    )
    items.forEach((i) => io.observe(i))
    return () => io.disconnect()
  }, [root])
}

/** العرض الحي: يدور بين المراحل الأربع، ويثبت على الأخيرة مع تقليل الحركة */
function MatchDemo() {
  const [stage, setStage] = useState(() => (prefersReducedMotion() ? 3 : 0))
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion() || paused) return
    const t = setTimeout(() => setStage((s) => (s + 1) % 4), STAGE_MS[stage])
    return () => clearTimeout(t)
  }, [stage, paused])

  return (
    <div
      className={styles.demo}
      data-stage={stage}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className={styles.demoHead}>
        <span className={styles.demoTag}>عرض حي توضيحي</span>
        <ol className={styles.demoSteps} aria-hidden="true">
          {['المشكلة', 'القدرات', 'الترتيب', 'التفسير'].map((l, i) => (
            <li key={l} data-on={i <= stage ? '' : undefined}>{l}</li>
          ))}
        </ol>
      </div>

      <p className={styles.demoProblem}>{DEMO_PROBLEM}</p>

      <ul className={styles.demoCaps} aria-label="القدرات المستخرجة">
        {DEMO_CAPS.map((c, i) => (
          <li key={c.name} style={{ '--i': i } as React.CSSProperties}>
            {c.name}
            <span className="num">{c.w}%</span>
          </li>
        ))}
      </ul>

      <ol className={styles.demoRank} aria-label="ترتيب المرشحين بالدليل">
        {DEMO_PEOPLE.map((p, i) => (
          <li key={p.name} style={{ '--i': i } as React.CSSProperties} data-top={i === 0 ? '' : undefined}>
            <span className={styles.av} aria-hidden="true">{p.initial}</span>
            <div className={styles.rankBody}>
              <div className={styles.rankTop}>
                <b>{p.name}</b>
                <span className={styles.rankScore}><span className="num">{p.proven}</span></span>
              </div>
              <div className={styles.bar} aria-hidden="true">
                <span className={styles.barProven} style={{ '--w': `${p.proven}%` } as React.CSSProperties} />
                <span className={styles.barClaimed} style={{ '--w': `${p.claimed}%` } as React.CSSProperties} />
              </div>
              <span className={styles.rankNote}>{p.note}</span>
            </div>
          </li>
        ))}
      </ol>

      <div className={styles.demoLegend} aria-hidden="true">
        <span><i className={styles.lgProven} />مثبت ويُحتسب</span>
        <span><i className={styles.lgClaimed} />مكتوب فقط، لا يُحتسب</span>
      </div>
    </div>
  )
}

export function LandingPage() {
  const { theme, toggleTheme } = useTheme()
  const [sliderVal, setSliderVal] = useState(0)
  const pageRef = useRef<HTMLDivElement>(null)
  useReveal(pageRef)

  const k = sliderVal / 100
  let verdict = 'ست مهارات بنفس الثقة، وكلها بلا مصدر.'
  if (k >= 0.7) verdict = 'اثنتان فقط عليهما دليل. الباقي تحول إلى مسار واضح: تعلّم، أثبت، ثم أعد المطابقة.'
  else if (k >= 0.3) verdict = 'أربع مهارات تفقد وزنها في الترتيب، لأن لا شيء يسندها سوى النص.'

  return (
    <div className={styles.page} dir="rtl" ref={pageRef}>
      <header className={styles.nav}>
        <div className={styles.navIn}>
          <Link to={ROUTES.LANDING} className={styles.brand} aria-label="قُدرة، الصفحة الرئيسية">
            <QudraLogo size={30} aria-hidden="true" />
            <span>قُدرة</span>
          </Link>
          <nav className={styles.navLinks} aria-label="أقسام الصفحة">
            <a href="#how">كيف تعمل</a>
            <a href="#why">لماذا الدليل</a>
            <a href="#talent">للمهندسين</a>
            <a href="#faq">الأسئلة الشائعة</a>
          </nav>
          <div className={styles.navEnd}>
            <button
              type="button"
              className={styles.iconBtn}
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'تفعيل الوضع الفاتح' : 'تفعيل الوضع الداكن'}
            >
              {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
            </button>
            <Link to={ROUTES.LOGIN} className={styles.navLogin}>تسجيل الدخول</Link>
            <Link to={SIGNUP_COMPANY} className={`${styles.btnPrimary} ${styles.navCta}`}>اطرح مشكلتك</Link>
          </div>
        </div>
      </header>

      <main id="main">
        {/* ═══ 1. الأطروحة + العرض الحي (Hero) ═══ */}
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>
              وظّف من <span className={styles.mark}>أثبت</span> قدرته،
              <br />
              لا من كتبها.
            </h1>
            <p className={styles.heroSub}>
              اكتب المشكلة التي تريد حلّها. نرتّب لك من يملك دليلاً موثقاً عليها، ونشرح سبب كل اختيار.
            </p>
            <div className={styles.ctas}>
              <Link to={SIGNUP_COMPANY} className={`${styles.btnPrimary} ${styles.btnLg}`}>
                اطرح مشكلتك
                <ArrowLeft size={18} aria-hidden="true" />
              </Link>
              <Link to={SIGNUP_TALENT} className={styles.textLink}>للمهندسين: أثبت قدراتي</Link>
            </div>
          </div>
          <MatchDemo />
        </section>

        {/* ═══ 2. لماذا الدليل (الكتلة الداكنة الوحيدة) ═══ */}
        <section id="why" className={styles.why}>
          <div className={`${styles.container} ${styles.whyGrid}`}>
            <div data-reveal className={styles.whyText}>
              <h2 className={styles.whyTitle}>السيرة الذاتية تقول كل شيء، ولا تثبت شيئاً.</h2>
              <p className={styles.whyLead}>
                كل المهارات تُكتب بنفس الثقة، فتبدو متساوية في القراءة. قُدرة تسأل سؤالاً واحداً قبل أي ترتيب: أين الدليل الموثق؟
              </p>
              <ul className={styles.whyPoints}>
                <li><b>ما أُثبت</b> بتحدٍّ عملي أو مشروع مفحوص أو تقييم شفهي يُحتسب.</li>
                <li><b>ما كُتب فقط</b> يبقى ظاهراً لكنه لا يرفع الترتيب ولا يعطي وزناً.</li>
                <li><b>ما ينقص</b> يتحوّل فوراً إلى خطوة واضحة لإثباته وسد الفجوة.</li>
              </ul>
            </div>

            <div data-reveal className={styles.claimCard}>
              <div className={styles.claimHead}>
                <span className={styles.claimAv} aria-hidden="true">م</span>
                <div>
                  <b>ماجد الشمري</b>
                  <span>مهندس برمجيات</span>
                </div>
                <span className={styles.claimState} data-proof={k > 0.55 ? '' : undefined}>
                  {k > 0.55 ? 'ملف قُدرة الموثق' : 'سيرة ذاتية تقليدية'}
                </span>
              </div>
              <div className={styles.chips}>
                {CLAIMS.map((c) =>
                  c.evidence > 0 ? (
                    <span key={c.name} className={styles.chip} data-proven={k > 0.5 ? '' : undefined}>
                      {c.name}
                      {k > 0.55 && <span className={styles.chipCount}>{c.evidence} أدلة</span>}
                      {k > 0.75 && <span className={styles.chipSrc}>{c.source}</span>}
                    </span>
                  ) : (
                    <span
                      key={c.name}
                      className={styles.chip}
                      data-claimed={k > 0.35 ? '' : undefined}
                      style={{ opacity: Number((1 - k * 0.55).toFixed(2)) }}
                    >
                      {c.name}
                      {k > 0.6 && <span className={styles.chipNo}>بلا دليل بعد</span>}
                    </span>
                  ),
                )}
              </div>
              <label className={styles.slider}>
                <span>ادّعاء نصي</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={sliderVal}
                  onChange={(e) => setSliderVal(Number(e.target.value))}
                  aria-label="من الادّعاء إلى الدليل الموثق"
                  style={{ '--p': `${sliderVal}%` } as React.CSSProperties}
                />
                <span>دليل موثق</span>
              </label>
              <p className={styles.verdict} aria-live="polite">{verdict}</p>
              {k === 0 && <p className={styles.hint}>اسحب المؤشر نحو «دليل موثق» لمشاهدة الفرق.</p>}
            </div>
          </div>
        </section>

        {/* ═══ 3. كيف تعمل ═══ */}
        <section id="how" className={styles.how}>
          <div className={styles.container}>
            <h2 className={styles.h2} data-reveal>من المشكلة إلى الفريق المتكامل</h2>
            <ol className={styles.steps} data-reveal>
              {STEPS.map(({ icon: Icon, title, body }, i) => (
                <li key={title} className={styles.step} style={{ '--i': i } as React.CSSProperties}>
                  <span className={styles.stepIcon} aria-hidden="true"><Icon size={22} /></span>
                  <span className={styles.stepN} aria-hidden="true">{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ═══ 4. كل نتيجة معها سببها (Bento) ═══ */}
        <section className={styles.explain}>
          <div className={styles.container}>
            <h2 className={styles.h2} data-reveal>كل نتيجة معها سببها الصريح.</h2>
            <p className={styles.lead} data-reveal>لا درجة ترتيب بلا تفسير. ترى ما يغطيه المرشح، وما ينقصه، ومصدر الدليل على كل قدرة.</p>

            <div className={styles.bento}>
              <article className={`${styles.cell} ${styles.cellWhy}`} data-reveal>
                <header className={styles.whyHead}>
                  <span className={styles.av} aria-hidden="true">ر</span>
                  <div>
                    <b>لماذا ريم في المقدمة؟</b>
                    <span>مشكلة: نظام الحجز وقت الذروة</span>
                  </div>
                  <span className={styles.bigScore}><span className="num">78</span></span>
                </header>
                <ul className={styles.reasons}>
                  <li data-ok><Check size={16} aria-hidden="true" /><span><b>تصميم أنظمة موزعة</b>تحدٍّ عملي مقيَّم ومستودع مفتوح المصدر</span></li>
                  <li data-ok><Check size={16} aria-hidden="true" /><span><b>قواعد بيانات تحت الضغط</b>مشروع منجز باختبارات حِمل فعلية</span></li>
                  <li data-ok><Check size={16} aria-hidden="true" /><span><b>التخزين المؤقت</b>تقييم شفهي شرحت فيه معمارية الحل</span></li>
                  <li data-gap><CircleDashed size={16} aria-hidden="true" /><span><b>المراقبة والتنبيه</b>بلا دليل موثق بعد. نقترح تحدياً قصيراً قبل المقابلة.</span></li>
                </ul>
              </article>

              <article className={`${styles.cell} ${styles.cellWeights}`} data-reveal>
                <h3>كيف يزن النظام الدليل</h3>
                <p>أوزان محرك قُدرة الموضوعية لاحتساب موثوقية كل قدرة.</p>
                <div className={styles.wbar} role="img" aria-label="تحديات عملية 40%، مشاريع منجزة 30%، تقييم شفهي 20%، حداثة الدليل 10%">
                  {WEIGHTS.map((w) => (
                    <span key={w.key} data-k={w.key} style={{ flexGrow: w.value }} />
                  ))}
                </div>
                <dl className={styles.wlist}>
                  {WEIGHTS.map((w) => (
                    <div key={w.key}>
                      <dt><i data-k={w.key} aria-hidden="true" />{w.label}</dt>
                      <dd className="num">{w.value}%</dd>
                    </div>
                  ))}
                </dl>
              </article>

              <article className={`${styles.cell} ${styles.cellTeam}`} data-reveal>
                <h3>فريق يكمّل بعضه</h3>
                <div className={styles.team} aria-hidden="true">
                  <span>ر</span><span>ف</span><span>ن</span>
                </div>
                <p>تكوين أصغر فريق عمل يغطي القدرات الأربع مجتمعة، بلا تكرار زائد في التكلفة.</p>
              </article>
            </div>
          </div>
        </section>

        {/* ═══ 5. لمن قُدرة (مساران وافقان) ═══ */}
        <section className={styles.audience}>
          <div className={`${styles.container} ${styles.audGrid}`}>
            <article id="companies" className={`${styles.aud} ${styles.audCompany}`} data-reveal>
              <h2 className={styles.h2}>للشركات وأصحاب المشاريع</h2>
              <ul className={styles.checks}>
                <li><Check size={18} aria-hidden="true" />تعرف بدقة سبب ملاءمة كل مرشح قبل حجز أي مقابلة.</li>
                <li><Check size={18} aria-hidden="true" />تقارن المرشحين بالقدرة المنجزة، لا بصياغة السيرة الذاتية.</li>
                <li><Check size={18} aria-hidden="true" />تحصل على فريق مقترح متكامل ومساحة منظمة لمتابعة التنفيذ.</li>
              </ul>
              <Link to={SIGNUP_COMPANY} className={styles.btnPrimary}>
                اطرح مشكلتك
                <ArrowLeft size={18} aria-hidden="true" />
              </Link>
            </article>

            <article id="talent" className={`${styles.aud} ${styles.audTalent}`} data-reveal>
              <h2 className={styles.h3}>للمهندسين والمستقلين</h2>
              <p>ملفك يُبنى مما أنجزته وبرمجته بالفعل. تعرف الفجوات بدقة لكل فرصة عمل، وتظهر للشركات حين يطابق دليلك المشكلة المطروحة.</p>
              <Link to={SIGNUP_TALENT} className={styles.btnGhost}>أثبت قدراتي</Link>
            </article>
          </div>
        </section>

        {/* ═══ 6. الأسئلة الشائعة (FAQ) ═══ */}
        <section id="faq" className={styles.faqSection}>
          <div className={styles.container}>
            <div className={styles.faqHead} data-reveal>
              <span className={styles.faqTag}>
                <HelpCircle size={14} aria-hidden="true" />
                الوضوح والشفافية
              </span>
              <h2 className={styles.h2}>الأسئلة الشائعة</h2>
              <p className={styles.lead}>كل ما تحتاج معرفته عن طريقة عمل قُدرة وكيفية بناء الثقة بين الشركات والمهندسين.</p>
            </div>

            <div className={styles.faqList} data-reveal>
              {FAQS.map((faq, i) => (
                <details key={i} className={styles.faqItem}>
                  <summary className={styles.faqQuestion}>
                    <span>{faq.q}</span>
                    <ChevronDown size={18} className={styles.faqChevron} aria-hidden="true" />
                  </summary>
                  <p className={styles.faqAnswer}>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ 7. الدعوة الأخيرة ═══ */}
        <section className={styles.finale}>
          <div className={styles.container} data-reveal>
            <h2 className={styles.finaleTitle}>ابدأ بمشكلة تقنية واحدة.</h2>
            <p className={styles.finaleSub}>تكتبها في دقائق، وتكتشف أول ترتيب مفسَّر ومدعوم بالأدلة لمن يستطيع حلها.</p>
            <div className={`${styles.ctas} ${styles.ctasCenter}`}>
              <Link to={SIGNUP_COMPANY} className={`${styles.btnPrimary} ${styles.btnLg}`}>
                اطرح مشكلتك
                <ArrowLeft size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.container} ${styles.footIn}`}>
          <span className={styles.brand}>
            <QudraLogo size={22} aria-hidden="true" />
            <span>قُدرة</span>
          </span>
          <span className={styles.footNote}>من الكلام الإنشائي إلى الدليل البرمجي الموثق.</span>
          <nav className={styles.footLinks} aria-label="روابط الموقع">
            <Link to="/privacy/m25">الخصوصية</Link>
            <Link to={ROUTES.LOGIN}>تسجيل الدخول</Link>
            <Link to={SIGNUP_TALENT}>للمهندسين</Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}

