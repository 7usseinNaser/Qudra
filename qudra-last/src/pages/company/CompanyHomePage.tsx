/**
 * CompanyHomePage: لوحة الجهة (UIUX 2026-11-13، القرار 021 + «إيقاظ اللوحة»).
 *
 * المشكلة: الشاشة مرتّبة لكن باردة وغير مقنعة: أرقام وأشرطة بلا دليل، وكل الصناديق بنفس الوزن،
 * ولا وجوه ولا إشارة إلى أن شيئاً يحدث الآن.
 *
 * ما تغيّر:
 * - كتلة قرار واحدة قوية (فيروزي عميق) للمشكلة الأهم، وكل ما حولها هادئ بلا إطارات.
 * - بطاقة المرشح تحمل **أقوى دليل له في جملة** ونوعه، لا نسبة فقط.
 * - ألوان أفاتار ثابتة لكل شخص بدل الرمادي.
 * - «قرارات تنتظرك» برقم كبير، ونقطة «جديد» تنبض مرة، وصياغة تقول ماذا يعني الحدث.
 * - الأرقام تعدّ عند الظهور (CountUp).
 *
 * عرض فقط: كل البيانات توضيحية حتى يربطها فريق الفرونت.
 */
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  ChevronLeft,
  FileText,
  FolderGit2,
  Mic,
  Plus,
  Search,
  Swords,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { PageHeader } from '../../components/patterns';
import { CountUp } from '../../components/ui/CountUp';
import { ProofStrip, type ProofSegment, type ProofState } from '../../components/domain/ProofStrip';
import { PROBLEM_DEMO, hueFor, problemCoverage } from '../../components/domain/problemDemo';
import styles from './CompanyHomePage.module.css';

const STAGES = ['الوصف', 'القدرات', 'المرشحون', 'الفريق'];

/* لون ثابت لكل شخص (بعيد عن الفيروزي والأصفر لأن لهما معنى) */
/* العالم التوضيحي الواحد (UIUX 2026-11-14): لون ثابت من الاسم الكامل */
const avatarStyle = (name: string) => ({ '--hue': hueFor(name) }) as React.CSSProperties;

interface Problem {
  id: string;
  title: string;
  done: number;
  caps: string[];
  coverage: ProofState[];
  top: string[];
  candidates: number;
  draft?: boolean;
}

const W = PROBLEM_DEMO;
const PROBLEMS: Problem[] = [
  {
    id: W.id, title: W.title, done: W.done,
    caps: W.caps.map((c) => c.name),
    coverage: problemCoverage(W.caps),
    top: W.candidates.map((c) => c.name), candidates: W.candidates.length,
  },
  {
    id: 'p4', title: 'تطبيق لوحة تحكم تحليلية', done: 2,
    caps: ['تصوير البيانات', 'React', 'تجميع البيانات', 'الأداء'],
    coverage: ['proven', 'claimed', 'proven', 'gap'], top: ['ريم القحطاني', 'سارة المنصوري', 'محمد الدوسري'], candidates: 4,
  },
  {
    id: 'p2', title: 'بناء نظام توصيات ذكي', done: 1,
    caps: ['تعلم الآلة', 'خطوط البيانات', 'تقييم النماذج', 'الخدمة اللحظية', 'الخصوصية'],
    coverage: ['proven', 'proven', 'claimed', 'gap', 'gap'], top: ['محمد الدوسري', 'ريم القحطاني'], candidates: 2,
  },
  { id: 'p3', title: 'إعادة تصميم بنية الـ API', done: 1, caps: [], coverage: [], top: [], candidates: 0, draft: true },
  { id: 'p5', title: 'نظام مراقبة الأداء اللحظي', done: 0, caps: [], coverage: [], top: [], candidates: 0, draft: true },
];

const TOP = W.candidates;

const SAVED = [...W.candidates, ...W.pool].map(({ id, name, title, score }) => ({ id, name, title, score }));

const DECISIONS = [
  { id: 'd1', person: true, who: 'سارة المنصوري', what: 'أول من سلّم تحدي FastAPI من ثلاثة مرشحين', time: 'قبل ساعتين', cta: 'افتح الدليل', href: '/evidence/ev-sara-registration', isNew: true },
  { id: 'd2', person: true, who: 'ريم القحطاني', what: 'قبلت دعوتك، وتنتظر موعد التحدي', time: 'أمس', cta: 'حدّد الموعد', href: '/company/candidates/reem', isNew: false },
  { id: 'd3', person: false, who: 'بناء نظام توصيات ذكي', what: 'استخرجنا 5 قدرات. راجعها قبل البحث عن مرشحين', time: 'أمس', cta: 'راجع القدرات', href: ROUTES.PROBLEM_ANALYSIS, isNew: false },
];

const RECEIPTS: { id: string; icon: LucideIcon; who: string; what: string; time: string; verified: boolean; href: string }[] = [
  { id: 'r1', icon: Swords, who: 'سارة المنصوري', what: 'أثبتت FastAPI بمشروع تسجيل المواد', time: 'قبل ساعتين', verified: true, href: '/evidence/ev-sara-registration' },
  { id: 'r2', icon: FolderGit2, who: 'محمد الدوسري', what: 'ربط مستودع واجهات REST', time: 'قبل 5 ساعات', verified: true, href: '/evidence/ev-mohammed-rest' },
  { id: 'r3', icon: Mic, who: 'ريم القحطاني', what: 'نشرت واجهة الجدول الدراسي', time: 'قبل يومين', verified: true, href: '/evidence/ev-reem-offline' },
  { id: 'r4', icon: FileText, who: 'ماجد الشمري', what: 'سلّم تحدي Node.js', time: 'قبل يومين', verified: false, href: '/evidence/ev-majid-node' },
];

const segs = (p: { caps: string[]; coverage: ProofState[] }, key: string): ProofSegment[] =>
  p.caps.map((label, k) => ({ id: `${key}-${k}`, label, state: p.coverage[k] ?? 'gap' }));

export function CompanyHomePage() {
  const navigate = useNavigate();
  const orgName = 'شركة المنارة التقنية';
  const focus = PROBLEMS[0];
  const active = PROBLEMS.filter((p) => !p.draft);
  const covered = focus.coverage.filter((c) => c === 'proven').length;
  /* أضعف نقطة، ومن يسدّها: من أثبتها خارج القائمة أولاً، ثم من كتبها فقط */
  const gapIdx = focus.coverage.findIndex((c) => c !== 'proven');
  const everyone = [...W.candidates, ...W.pool];
  const prover = gapIdx >= 0 ? W.pool.find((c) => c.coverage[gapIdx] === 'proven') : undefined;
  const claimer = gapIdx >= 0 ? everyone.find((c) => c.coverage[gapIdx] === 'claimed') : undefined;
  const gapNote = gapIdx < 0
    ? 'كل القدرات عليها دليل.'
    : <>أضعف نقطة: <b dir="ltr">{focus.caps[gapIdx]}</b>.{' '}
        {prover ? <>لدى {prover.name} دليل عليها، من خارج قائمة المرشحين.</> : claimer ? <>مكتوبة فقط عند {claimer.name}.</> : 'لا أحد يملكها بعد.'}
      </>;
  const fresh = DECISIONS.filter((d) => d.isNew).length;

  return (
    <div className={styles.page} dir="rtl">
      <PageHeader
        leading={<span className={styles.orglogo} aria-hidden="true">م</span>}
        eyebrow={
          <>
            <span className={styles.orgName}>{orgName}</span>
            <span className={styles.verified}><BadgeCheck size={15} aria-hidden="true" /> جهة موثّقة</span>
          </>
        }
        title={<>لديك <span className="num">{active.length}</span> مشكلات نشطة، وفريق جاهز للاختيار</>}
        description="المرشحون مرتّبون بما أثبتوه فعلاً، لا بما كتبوه عن أنفسهم."
        actions={
          <button className={`btn ${styles.primaryNarrow}`} onClick={() => navigate(ROUTES.PROBLEM_CREATION)}>
            <Plus size={17} aria-hidden="true" /> مشكلة جديدة
          </button>
        }
      />

      <div className={styles.top}>
        {/* ═══ كتلة القرار: السطح القوي الوحيد في الشاشة ═══ */}
        <section className={styles.focus} aria-labelledby="focus-title">
          <div className={styles.focusMain}>
            <span className={styles.kicker}>المشكلة الأهم الآن</span>
            <h2 id="focus-title" className={styles.focusTitle}>{focus.title}</h2>

            <ol className={styles.stepper} aria-label={`مراحل المشكلة: ${focus.done} من ${STAGES.length} مكتملة`}>
              {STAGES.map((label, i) => {
                const state = i < focus.done ? 'done' : i === focus.done ? 'current' : 'todo';
                return (
                  <li key={label} data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
                    <span className={styles.stepDot} aria-hidden="true">
                      {state === 'done' ? <Check size={13} strokeWidth={3} /> : <span className="num">{i + 1}</span>}
                    </span>
                    <span>{label}</span>
                  </li>
                );
              })}
            </ol>

            <div className={styles.coverage}>
              <div className={styles.coverageHead}>
                <span>القدرات المغطّاة بدليل</span>
                <span><b className="num">{covered}</b> من <span className="num">{focus.caps.length}</span></span>
              </div>
              <ProofStrip segments={segs(focus, 'focus')} label="تغطية قدرات المشكلة بدليل" />
              <p className={styles.coverageNote}>
                {gapNote}
              </p>
            </div>

            <div className={styles.focusActions}>
              <button className="btn" onClick={() => navigate(ROUTES.TEAM_BUILDER)}>
                <UsersRound size={17} aria-hidden="true" /> اختر الفريق
              </button>
              <button className="btn ghost" onClick={() => navigate(ROUTES.PROBLEM_CANDIDATES)}>
                كل المرشحين
              </button>
            </div>
          </div>

          <div className={styles.focusRank}>
            <h3 className={styles.rankTitle}>من أثبت أكثر</h3>
            <ol className={styles.rank}>
              {TOP.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    className={styles.rankRow}
                    onClick={() => navigate(`/company/candidates/${c.id}`)}
                    aria-label={`عرض ملف ${c.name}، ${c.title}، تطابق ${c.score}%. أقوى دليل: ${c.proof}`}
                  >
                    <span className={styles.av} style={avatarStyle(c.name)} aria-hidden="true">{c.name.charAt(0)}</span>
                    <span className={styles.rankBody}>
                      <span className={styles.rankTop}>
                        <b>{c.name}</b>
                        <CountUp value={c.score} suffix="%" className={styles.score} />
                      </span>
                      <span className={styles.proof}>
                        «{c.proof}»
                        <small>{c.source}</small>
                      </span>
                      <ProofStrip size="sm" segments={segs({ caps: focus.caps, coverage: c.coverage }, c.id)} label={`تغطية ${c.name}`} />
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <div className={styles.rankFoot}>
              <p className={styles.legend} aria-hidden="true">
                <span data-k="proven"><i />مثبت</span>
                <span data-k="claimed"><i />مكتوب فقط</span>
                <span data-k="gap"><i />فجوة</span>
              </p>
              <button type="button" className={styles.link} onClick={() => navigate(ROUTES.FIND_TALENT)}>
                <Search size={14} aria-hidden="true" /> ابحث عن غيرهم
              </button>
            </div>
          </div>
        </section>

        {/* ═══ قرارات تنتظرك ═══ */}
        <aside className={styles.decisions} aria-labelledby="decisions-title">
          <div className={styles.decHead}>
            <CountUp value={DECISIONS.length} className={styles.bigNum} />
            <div>
              <h2 id="decisions-title" className={styles.secTitle}>قرارات تنتظرك</h2>
              {fresh > 0 && <small className={styles.decSub}>واحد منها وصل اليوم</small>}
            </div>
          </div>
          <ol className={styles.decisionList}>
            {DECISIONS.map((d) => (
              <li key={d.id} className={styles.decision} data-new={d.isNew ? '' : undefined}>
                {d.person ? (
                  <span className={styles.avSm} style={avatarStyle(d.who)} aria-hidden="true">{d.who.charAt(0)}</span>
                ) : (
                  <span className={styles.avSm} data-kind="problem" aria-hidden="true"><FileText size={14} /></span>
                )}
                <div className={styles.decisionText}>
                  <span>
                    <b>{d.who}</b>
                    {d.isNew && <span className={styles.newDot}>جديد</span>}
                  </span>
                  <span>{d.what}</span>
                </div>
                <div className={styles.decisionMeta}>
                  <small>{d.time}</small>
                  <button className={styles.decBtn} onClick={() => navigate(d.href)}>
                    {d.cta} <ArrowLeft size={14} aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </div>

      {/* ═══ مشكلاتك ═══ */}
      <section className={styles.problems} aria-labelledby="problems-title">
        <div className={styles.secHead}>
          <h2 id="problems-title" className={styles.secTitle}>مشاكلي</h2>
          <button className="btn ghost sm" onClick={() => navigate(ROUTES.PROBLEM_CREATION)}>
            <Plus size={15} aria-hidden="true" /> مشكلة جديدة
          </button>
        </div>
        <ul className={styles.problemList}>
          {PROBLEMS.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                className={styles.problemRow}
                data-draft={p.draft ? '' : undefined}
                onClick={() => navigate(p.draft ? ROUTES.PROBLEM_CREATION : ROUTES.PROBLEM_ANALYSIS)}
              >
                <span className={styles.pTitle}>
                  <b>{p.title}</b>
                  <small>{p.draft ? 'مسودة' : `المرحلة: ${STAGES[Math.min(p.done, STAGES.length - 1)]}`}</small>
                </span>
                <span className={styles.pStages} aria-label={`${p.done} من ${STAGES.length} مراحل`}>
                  {STAGES.map((s, i) => (
                    <i key={s} data-state={i < p.done ? 'done' : i === p.done ? 'current' : 'todo'} />
                  ))}
                </span>
                <span className={styles.pStrip}>
                  {p.caps.length > 0 ? (
                    <ProofStrip size="sm" segments={segs(p, p.id)} label={`تغطية قدرات ${p.title}`} />
                  ) : (
                    <span className={styles.pEmpty}>لم تُحلَّل بعد</span>
                  )}
                </span>
                <span className={styles.pPeople}>
                  {p.top.length > 0 ? (
                    <>
                      <span className={styles.stack} aria-hidden="true">
                        {p.top.map((x) => <span key={x} style={avatarStyle(x)} title={x}>{x.charAt(0)}</span>)}
                      </span>
                      <small><span className="num">{p.candidates}</span> بدليل</small>
                    </>
                  ) : (
                    <small className={styles.pEmpty}>{p.draft ? 'أكمل الوصف' : 'لا مرشحين بعد'}</small>
                  )}
                </span>
                <ChevronLeft size={16} className={styles.chev} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* ═══ آخر الأدلة | المحفوظون ═══ */}
      <div className={styles.bottom}>
        <section className={styles.ledger} aria-labelledby="ledger-title">
          <div className={styles.secHead}>
            <h2 id="ledger-title" className={styles.secTitle}>آخر الأدلة من المرشحين</h2>
          </div>
          <ol className={styles.receipts}>
            {RECEIPTS.map(({ id, icon: Icon, who, what, time, verified, href }) => (
              <li key={id} className={styles.receipt}>
                <span className={styles.avSm} style={avatarStyle(who)} aria-hidden="true">{who.charAt(0)}</span>
                <span className={styles.rBody}>
                  <span><b>{who}</b> {what}</span>
                  <small><Icon size={12} aria-hidden="true" /> {time}</small>
                </span>
                <button type="button" className={styles.rStamp} data-verified={verified ? '' : undefined} onClick={() => navigate(href)}>
                  {verified ? 'موثّق' : 'قيد المراجعة'}
                </button>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.saved} aria-labelledby="saved-title">
          <div className={styles.secHead}>
            <h2 id="saved-title" className={styles.secTitle}>المرشحون المحفوظون</h2>
            <button className="btn ghost sm" onClick={() => navigate(ROUTES.COMPANY_COMPARE)}>قارن</button>
          </div>
          <ul className={styles.savedList}>
            {SAVED.map((c) => (
              <li key={c.id}>
                <button type="button" className={styles.savedRow} onClick={() => navigate(`/company/candidates/${c.id}`)}>
                  <span className={styles.avSm} style={avatarStyle(c.name)} aria-hidden="true">{c.name.charAt(0)}</span>
                  <span className={styles.savedName}>
                    <b>{c.name}</b>
                    <small>{c.title}</small>
                  </span>
                  <span className={`${styles.score} num`}>{c.score}%</span>
                  <ArrowLeft size={14} className={styles.chev} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

export default CompanyHomePage;
