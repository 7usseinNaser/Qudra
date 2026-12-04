/**
 * CandidateDetailCompanyPage: ملف المرشح من جهة الشركة (UIUX 2026-11-14، صفحات الشركة 3).
 *
 * يجيب عن سؤال الجهة الوحيد: «لماذا يناسب مشكلتي، وما الدليل؟»
 * - رأس الشخص، ثم كتلة «لماذا يناسب» (المطابقة + شريط الإثبات + كل قدرة بحالتها ورابطها).
 * - أقوى دليل في الأعلى يفتح الإيصال، ومشاريع مشابهة.
 * - بطاقة جانبية: الدعوة (عبر صفحة المعاينة والتأكيد) والمقارنة.
 * كان: بيانات ثابتة لشخص واحد («لينا»)، وكل رابط آخر يقع عليها.
 */
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BadgeCheck, Check, CircleDashed, Columns2, Swords, UsersRound } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { CountUp } from '../../components/ui/CountUp';
import { ProofStrip } from '../../components/domain/ProofStrip';
import { PROBLEM_DEMO, RECEIPTS, hueFor } from '../../components/domain/problemDemo';
import styles from './CandidateDetailCompanyPage.module.css';

const IN_TEAM = ['sara', 'reem'];

export function CandidateDetailCompanyPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const p = PROBLEM_DEMO;
  const people = [...p.candidates, ...p.pool];
  const c = people.find((x) => x.id === id) ?? people[0];
  const inTeam = IN_TEAM.includes(c.id);
  const proven = p.caps.filter((_, k) => c.coverage[k] === 'proven').length;
  const receiptFor = (cap: string) => RECEIPTS.find((r) => r.person === c.name && r.capability === cap);

  return (
    <div className={styles.page} dir="rtl">
      <button type="button" className={styles.back} onClick={() => navigate(ROUTES.COMPANY_CANDIDATES)}>
        <ArrowRight size={15} aria-hidden="true" /> المرشحون
      </button>

      <header className={styles.head}>
        <span className={styles.av} style={{ '--hue': hueFor(c.name) } as React.CSSProperties} aria-hidden="true">{c.name.charAt(0)}</span>
        <div className={styles.headText}>
          <h1 className={styles.name}>{c.name}</h1>
          <p className={styles.title} dir="ltr">{c.title}</p>
          <p className={styles.tags}>
            {inTeam && <span className={styles.team}><UsersRound size={13} aria-hidden="true" /> في فريق «{p.title}»</span>}
            {c.similar.map((s) => <span key={s} className={styles.similar}>عمل على: {s}</span>)}
          </p>
        </div>
      </header>

      <div className={styles.grid}>
        <div className={styles.main}>
          {/* ═══ أقوى دليل ═══ */}
          {c.evidenceId ? (
            <Link to={`/evidence/${c.evidenceId}`} className={styles.best}>
              <span className={styles.bestStamp} aria-hidden="true">دليل</span>
              <span className={styles.bestText}>
                <small>أقوى دليل · {c.source}</small>
                <b>«{c.proof}»</b>
              </span>
              <span className={styles.bestOpen}>الإيصال <ArrowLeft size={14} aria-hidden="true" /></span>
            </Link>
          ) : (
            <div className={styles.best} data-plain="">
              <span className={styles.bestText}><small>أقوى دليل · {c.source}</small><b>«{c.proof}»</b></span>
            </div>
          )}

          {/* ═══ لماذا يناسب: الكتلة القوية ═══ */}
          <section className={styles.why} aria-labelledby="why-title">
            <div className={styles.whyHead}>
              <div>
                <span className={styles.kicker}>لماذا يناسب مشكلتك؟</span>
                <h2 id="why-title" className={styles.whyTitle}>{p.title}</h2>
              </div>
              <span className={styles.score}><CountUp value={c.score} suffix="%" /></span>
            </div>
            <ProofStrip
              legend
              label={`تغطية ${c.name} لقدرات المشكلة`}
              segments={p.caps.map((cap, k) => ({ id: `${c.id}-${k}`, label: cap.name, state: c.coverage[k], weight: cap.weight }))}
            />
            <p className={styles.whyNote}>
              لديه دليل على <b className="num">{proven}</b> من <b className="num">{p.caps.length}</b> قدرات، تساوي{' '}
              <b className="num">{p.caps.reduce((a, cap, k) => a + (c.coverage[k] === 'proven' ? cap.weight : 0), 0)}%</b> من وزن المشكلة.
            </p>

            <ul className={styles.caps}>
              {p.caps.map((cap, k) => {
                const st = c.coverage[k];
                const rc = st === 'proven' ? receiptFor(cap.name) : undefined;
                return (
                  <li key={cap.name} data-state={st}>
                    <span className={styles.mark} aria-hidden="true">
                      {st === 'proven' ? <Check size={14} strokeWidth={3} /> : <CircleDashed size={14} />}
                    </span>
                    <span className={styles.capName}>
                      <bdi dir="ltr">{cap.name}</bdi>
                      <small className="num">{cap.weight}%</small>
                    </span>
                    <span className={styles.capWhat}>
                      {st === 'proven' ? 'مثبتة بدليل' : st === 'claimed' ? 'مكتوبة فقط، بلا دليل بعد' : 'لا دليل'}
                    </span>
                    {rc ? (
                      <Link to={`/evidence/${rc.id}`} className={styles.capLink}>الإيصال <ArrowLeft size={13} aria-hidden="true" /></Link>
                    ) : st === 'claimed' ? (
                      <Link to={`/company/invite/${c.id}`} className={styles.capLink}><Swords size={13} aria-hidden="true" /> اطلب تحدياً</Link>
                    ) : (
                      <span />
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        {/* ═══ البطاقة الجانبية ═══ */}
        <aside className={styles.side}>
          <div className={styles.sideCard}>
            {inTeam ? (
              <>
                <p className={styles.sideState}><BadgeCheck size={18} aria-hidden="true" /> في الفريق</p>
                <p className={styles.sideNote}>يعمل على «{p.title}». حين تقبل التسليم يحصل على أدلة جديدة في ملفه.</p>
                <button className="btn ghost" onClick={() => navigate(ROUTES.TEAM_BUILDER)}>افتح الفريق</button>
              </>
            ) : (
              <>
                <p className={styles.sideNote}>ادعُه لتحدٍّ قصير على ما ينقصه، أو للعمل على المشكلة مباشرة. سترى الدعوة قبل إرسالها.</p>
                <button className="btn" onClick={() => navigate(`/company/invite/${c.id}`)}>ادعُ للتحدي</button>
              </>
            )}
            <button className="btn ghost" onClick={() => navigate(ROUTES.COMPANY_COMPARE)}>
              <Columns2 size={16} aria-hidden="true" /> قارن بغيره
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default CandidateDetailCompanyPage;
