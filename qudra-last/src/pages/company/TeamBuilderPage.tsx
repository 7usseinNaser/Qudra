/**
 * TeamBuilderPage: تبويب «الفريق» داخل المشكلة (الجولة 1، UIUX 2026-11-13).
 *
 * - شريط تغطية الفريق في الأعلى يتحدّث مباشرة مع كل إضافة أو إزالة، ومعه جملة تسمّي الناقص.
 * - مقاعد الفريق: كل عضو وما يغطيه بالضبط.
 * - مصفوفة: القدرات × أعضاء الفريق، تفرّق بين المثبت والمكتوب فقط.
 * - المرشحون المتاحون: كل بطاقة تقول «ماذا يضيف للفريق الحالي»، لا مهاراته فقط.
 * - الإرسال (v4 D1): مراجعة ← تأكيد ← مهلة تراجع 10 ثوانٍ. لا إرسال بنقرة واحدة.
 *
 * عرض فقط: الحالة محلية، والإرسال الفعلي على فريق الفرونت.
 */
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, Minus, Plus, Send } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { ConfirmBox } from '../../components/overlays';
import { ProblemShell } from '../../components/domain/ProblemShell';
import { ProofStrip, type ProofState } from '../../components/domain/ProofStrip';
import { PROBLEM_DEMO, hueFor, teamCoverage, type ProblemCandidate } from '../../components/domain/problemDemo';
import styles from './TeamBuilderPage.module.css';

const UNDO_SECONDS = 10;
/* أسماء القدرات اللاتينية داخل جملة عربية: كل اسم معزول وحده حتى لا ينقلب الترتيب عند الالتفاف */
function Names({ list }: { list: string[] }) {
  return (
    <>
      {list.map((n, i) => (
        <span key={n}>
          {i > 0 && '، '}
          <bdi dir="ltr" className={styles.name}>{n}</bdi>
        </span>
      ))}
    </>
  );
}
/* العدد في العربية: مفرد، ومثنى، وجمع */
const countOf = (n: number, one: string, two: string, many: string) =>
  n === 1 ? one : n === 2 ? two : `${n} ${many}`;
const CELL_LABEL: Record<ProofState, string> = { proven: 'مثبت', claimed: 'مكتوب فقط', gap: 'لا' };

export function TeamBuilderPage() {
  const navigate = useNavigate();
  const p = PROBLEM_DEMO;
  const people: ProblemCandidate[] = [...p.candidates, ...p.pool];
  const [team, setTeam] = useState<string[]>(['sara', 'reem']);
  const [confirming, setConfirming] = useState(false);
  const [sentIn, setSentIn] = useState<number | null>(null);

  const members = people.filter((x) => team.includes(x.id));
  const coverage = teamCoverage(members, p.caps.length);
  const proven = coverage.filter((c) => c === 'proven').length;
  const missing = p.caps.filter((_, k) => coverage[k] !== 'proven').map((c) => c.name);

  /* ماذا يضيف مرشح للفريق الحالي: قدرات يرفعها إلى «مثبت» */
  const adds = (c: ProblemCandidate) =>
    p.caps.filter((_, k) => c.coverage[k] === 'proven' && coverage[k] !== 'proven').map((x) => x.name);

  const toggle = (id: string) => setTeam((t) => (t.includes(id) ? t.filter((x) => x !== id) : [...t, id]));

  /* مهلة التراجع بعد التأكيد */
  useEffect(() => {
    if (sentIn === null || sentIn <= 0) return;
    const t = setTimeout(() => setSentIn((n) => (n === null ? null : n - 1)), 1000);
    return () => clearTimeout(t);
  }, [sentIn]);

  const names = members.map((m) => m.name.split(' ')[0]).join(' و');

  return (
    <ProblemShell active="team">
      <h2 className={styles.tabTitle}>كوّن الفريق</h2>
      <p className={styles.tabLead}>أصغر فريق يغطي القدرات كلها بدليل. أضف أو أزل، وراقب الشريط.</p>

      {/* ═══ الفريق الآن ═══ */}
      <section className={styles.bench} aria-labelledby="bench-title">
        <div className={styles.benchHead}>
          <h3 id="bench-title" className={styles.h3}>
            الفريق يغطي <span className="num">{proven}</span> من <span className="num">{p.caps.length}</span> قدرات بدليل
          </h3>
          <p className={styles.benchNote} aria-live="polite">
            {missing.length === 0
              ? 'الفريق مكتمل: كل قدرة عليها دليل لدى عضو واحد على الأقل.'
              : <>ينقصه دليل على: <b><Names list={missing} /></b></>}
          </p>
        </div>
        <ProofStrip
          legend
          label="تغطية الفريق لقدرات المشكلة"
          segments={p.caps.map((c, k) => ({ id: `team-${c.name}`, label: c.name, state: coverage[k], weight: c.weight }))}
        />

        <ul className={styles.slots}>
          {members.map((m) => {
            const covers = p.caps.filter((_, k) => m.coverage[k] === 'proven').map((c) => c.name);
            return (
              <li key={m.id} className={styles.slot}>
                <span className={styles.av} style={{ '--hue': hueFor(m.name) } as React.CSSProperties} aria-hidden="true">{m.name.charAt(0)}</span>
                <span className={styles.slotBody}>
                  <b>{m.name}</b>
                  <small>يغطي: {covers.length ? <Names list={covers} /> : 'لا شيء بدليل'}</small>
                </span>
                <button type="button" className={styles.remove} onClick={() => toggle(m.id)} aria-label={`أزل ${m.name} من الفريق`}>
                  <Minus size={14} aria-hidden="true" />
                </button>
              </li>
            );
          })}
          {members.length === 0 && <li className={styles.slotEmpty}>لم تختر أحداً بعد. ابدأ بمن يملك أثقل قدرة.</li>}
        </ul>
      </section>

      {/* ═══ مصفوفة التغطية ═══ */}
      {members.length > 0 && (
        <section className={styles.matrixWrap} aria-labelledby="matrix-title">
          <h3 id="matrix-title" className={styles.h3}>من يغطي ماذا</h3>
          <div className={styles.scroll}>
            <table className={styles.matrix}>
              <thead>
                <tr>
                  <th scope="col">القدرة</th>
                  {members.map((m) => <th key={m.id} scope="col">{m.name.split(' ')[0]}</th>)}
                  <th scope="col">الفريق</th>
                </tr>
              </thead>
              <tbody>
                {p.caps.map((c, k) => (
                  <tr key={c.name}>
                    <th scope="row">
                      <span dir="ltr">{c.name}</span>
                      <small className="num">{c.weight}%</small>
                    </th>
                    {members.map((m) => (
                      <td key={m.id}>
                        <span className={styles.cell} data-state={m.coverage[k]} title={CELL_LABEL[m.coverage[k]]}>
                          <span className="sronly">{CELL_LABEL[m.coverage[k]]}</span>
                        </span>
                      </td>
                    ))}
                    <td>
                      <span className={styles.teamCell} data-state={coverage[k]}>{CELL_LABEL[coverage[k]]}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* ═══ المرشحون المتاحون ═══ */}
      <section aria-labelledby="pool-title">
        <h3 id="pool-title" className={styles.h3}>مرشحون يمكن إضافتهم</h3>
        <ul className={styles.pool}>
          {people.filter((x) => !team.includes(x.id)).map((c) => {
            const plus = adds(c);
            return (
              <li key={c.id} className={styles.cand} data-useful={plus.length ? '' : undefined}>
                <div className={styles.candTop}>
                  <span className={styles.av} style={{ '--hue': hueFor(c.name) } as React.CSSProperties} aria-hidden="true">{c.name.charAt(0)}</span>
                  <span className={styles.slotBody}>
                    <b>{c.name}</b>
                    <small dir="ltr">{c.title}</small>
                  </span>
                </div>
                <p className={styles.candProof}>
                  {c.evidenceId ? <Link to={`/evidence/${c.evidenceId}`} className={styles.proofLink}>«{c.proof}»</Link> : <>«{c.proof}»</>}
                </p>
                <ProofStrip
                  size="sm"
                  label={`تغطية ${c.name}`}
                  segments={p.caps.map((cap, k) => ({ id: `${c.id}-${k}`, label: cap.name, state: c.coverage[k], weight: cap.weight }))}
                />
                <p className={styles.adds}>
                  {plus.length ? <>يضيف للفريق: <b><Names list={plus} /></b></> : 'لا يضيف قدرة مثبتة جديدة'}
                </p>
                <button type="button" className={`btn ${plus.length ? 'sm' : 'ghost sm'}`} onClick={() => toggle(c.id)}>
                  <Plus size={14} aria-hidden="true" /> أضف للفريق
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ═══ الإرسال: مراجعة ← تأكيد ← تراجع ═══ */}
      <div className={styles.sendBar}>
        {sentIn !== null && sentIn > 0 ? (
          <div className={styles.sending} role="status" aria-live="polite">
            <span>تُرسل الدعوات إلى {names} خلال <span className="num">{sentIn}</span> ثوانٍ</span>
            <button type="button" className="btn ghost sm" onClick={() => setSentIn(null)}>تراجع</button>
          </div>
        ) : sentIn === 0 ? (
          <div className={styles.sent} role="status">
            <Check size={18} aria-hidden="true" />
            <span>أُرسلت الدعوات إلى {names}. سنخبرك حين يردّون.</span>
            <button type="button" className="btn ghost sm" onClick={() => navigate(ROUTES.COMPANY_HOME)}>الرئيسية</button>
          </div>
        ) : (
          <>
            <p>
              {members.length === 0
                ? 'اختر عضواً واحداً على الأقل.'
                : <>ستصل دعوة إلى <b>{countOf(members.length, 'شخص واحد', 'شخصين', 'أشخاص')}</b>، مع وصف المشكلة والدور المطلوب من كل واحد.</>}
            </p>
            <button className="btn" disabled={members.length === 0} onClick={() => setConfirming(true)}>
              <Send size={16} aria-hidden="true" /> راجع الدعوات وأرسلها
            </button>
          </>
        )}
      </div>

      <ConfirmBox
        open={confirming}
        title={`إرسال ${countOf(members.length, 'دعوة واحدة', 'دعوتين', 'دعوات')}`}
        body={
          <ul className={styles.confirmList}>
            {members.map((m) => {
              const covers = p.caps.filter((_, k) => m.coverage[k] === 'proven').map((c) => c.name);
              return (
                <li key={m.id}>
                  <b>{m.name}</b>: الدور المطلوب <span dir="ltr">{covers[0] ?? p.caps[0].name}</span> في «{p.title}»
                </li>
              );
            })}
          </ul>
        }
        confirmLabel="أكّد وأرسل"
        cancelLabel="عدّل الفريق"
        onConfirm={() => { setConfirming(false); setSentIn(UNDO_SECONDS); }}
        onCancel={() => setConfirming(false)}
      />
    </ProblemShell>
  );
}

export default TeamBuilderPage;
