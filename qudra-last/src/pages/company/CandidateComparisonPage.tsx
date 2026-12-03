/**
 * CandidateComparisonPage: «مقارنة المرشحين» (UIUX 2026-11-16).
 * كانت جدول درجات بأسماء من خارج العالم التوضيحي. الآن تقرأ نفس المرشحين والقدرات،
 * وتجيب عن سؤالين: من الأقرب وحده؟ وماذا يغطّيان معاً؟
 * عرض فقط: الاختيار حالة محلية (?a=&b= للبداية).
 */
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Minus, Users } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { ProofStrip, type ProofState } from '../../components/domain/ProofStrip';
import { PROBLEM_DEMO, hueFor, teamCoverage, type ProblemCandidate } from '../../components/domain/problemDemo';
import k from '../../components/patterns/PageKit.module.css';
import styles from './CandidateComparisonPage.module.css';

const ALL: ProblemCandidate[] = [...PROBLEM_DEMO.candidates, ...PROBLEM_DEMO.pool];
const CAPS = PROBLEM_DEMO.caps;
const LABEL: Record<ProofState, string> = { proven: 'مثبتة', claimed: 'ادعاء', gap: 'فجوة' };
/** اسم قصير، ويُميَّز المتشابهان بأول حرف من العائلة (بلا «ال») */
const short = (c: ProblemCandidate) => {
  const [first, last = ''] = c.name.split(' ');
  return ALL.filter(x => x.name.split(' ')[0] === first).length > 1 ? `${first} ${last.replace(/^ال/, '')[0]}.` : first;
};
const provenWeight = (cov: ProofState[]) => cov.reduce((sum, s, i) => sum + (s === 'proven' ? CAPS[i].weight : 0), 0);

function Cell({ state }: { state: ProofState }) {
  return (
    <span className={styles.cell} data-state={state}>
      {state === 'proven' ? <Check size={14} strokeWidth={3} aria-hidden="true" /> : state === 'gap' ? <Minus size={14} aria-hidden="true" /> : <i aria-hidden="true" />}
      {LABEL[state]}
    </span>
  );
}

export function CandidateComparisonPage() {
  const [params] = useSearchParams();
  const [aId, setA] = useState(ALL.find(c => c.id === params.get('a'))?.id ?? 'sara');
  const [bId, setB] = useState(ALL.find(c => c.id === params.get('b'))?.id ?? 'reem');
  const a = ALL.find(c => c.id === aId)!;
  const b = ALL.find(c => c.id === bId)!;

  const together = teamCoverage([a, b], CAPS.length);
  const aW = provenWeight(a.coverage);
  const bW = provenWeight(b.coverage);
  const tW = provenWeight(together);
  const lead = aW >= bW ? a : b;
  const stillOpen = CAPS.filter((_, i) => together[i] !== 'proven');
  const strip = (cov: ProofState[]) => CAPS.map((c, i) => ({ id: c.name, label: c.name, state: cov[i], weight: c.weight }));

  const pick = (side: 'a' | 'b', id: string) => {
    if (side === 'a') { if (id === bId) setB(aId); setA(id); }
    else { if (id === aId) setA(bId); setB(id); }
  };

  return (
    <div className={k.page} dir="rtl">
      <header className={k.head}>
        <Link to={ROUTES.COMPANY_CANDIDATES} className={k.back}><ArrowRight size={15} aria-hidden="true" /> المرشحون</Link>
        <div className={k.headText}>
          <h1 className={k.title}>مقارنة المرشحين</h1>
          <p className={k.lead}>على مشكلة «{PROBLEM_DEMO.title}». السؤال ليس من يسبق من، بل من يكمّل من.</p>
        </div>
      </header>

      {/* المرشحان */}
      <div className={k.cols2}>
        {([['a', a], ['b', b]] as const).map(([side, c]) => (
          <section key={side} className={k.card} aria-label={`المرشح ${side === 'a' ? 'الأول' : 'الثاني'}`}>
            <div className={k.chips} role="group" aria-label="اختر مرشحاً">
              {ALL.map(o => (
                <button key={o.id} type="button" className={k.chip} aria-pressed={o.id === c.id} onClick={() => pick(side, o.id)}>
                  {short(o)}
                </button>
              ))}
            </div>
            <div className={styles.person}>
              <span className={styles.avatar} style={{ background: hueFor(c.name) }} aria-hidden="true">{c.name[0]}</span>
              <div className={k.rowBody}>
                <h2 className={k.h2}>{c.name}</h2>
                <div className={k.rowMeta}><bdi dir="ltr">{c.title}</bdi></div>
              </div>
              <p className={styles.pct}><span className="num">{provenWeight(c.coverage)}%</span><small>مثبت</small></p>
            </div>
            <ProofStrip size="sm" label={`تغطية ${c.name}`} segments={strip(c.coverage)} />
            <p className={k.rowSub}>{c.proof}. <span className={k.muted}>({c.source})</span></p>
            <div className={k.actions}>
              <Link to={`/company/candidates/${c.id}`} className="btn ghost sm">افتح الملف</Link>
              {c.evidenceId && <Link to={`/evidence/${c.evidenceId}`} className={k.link}>أقوى دليل <ArrowLeft size={14} aria-hidden="true" /></Link>}
            </div>
          </section>
        ))}
      </div>

      {/* قدرة بقدرة */}
      <section className={k.card} aria-labelledby="h-table">
        <h2 id="h-table" className={k.h2}>قدرة بقدرة</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">القدرة</th>
                <th scope="col">{short(a)}</th>
                <th scope="col">{short(b)}</th>
                <th scope="col">معاً</th>
              </tr>
            </thead>
            <tbody>
              {CAPS.map((cap, i) => (
                <tr key={cap.name}>
                  <th scope="row">
                    <bdi dir="ltr" className={styles.capName}>{cap.name}</bdi>
                    <small>وزنها <span className="num" style={{ display: 'inline' }}>{cap.weight}%</span></small>
                  </th>
                  <td><Cell state={a.coverage[i]} /></td>
                  <td><Cell state={b.coverage[i]} /></td>
                  <td><Cell state={together[i]} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* الخلاصة: الكتلة القوية الوحيدة */}
      <section className={k.strong} aria-labelledby="h-verdict">
        <span className={k.kicker} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Users size={15} aria-hidden="true" /> الخلاصة</span>
        <h2 id="h-verdict" className={styles.verdict}>
          {tW > Math.max(aW, bW)
            ? <>معاً يغطّيان <span className="num" style={{ display: 'inline' }}>{tW}%</span> من المشكلة بدليل، بدل <span className="num" style={{ display: 'inline' }}>{Math.max(aW, bW)}%</span> لأفضلهما وحده.</>
            : <>ملف {lead.name} يغطّي وحده كل ما يغطّيه الملف الآخر: <span className="num" style={{ display: 'inline' }}>{Math.max(aW, bW)}%</span> بدليل.</>}
        </h2>
        <ProofStrip legend label="تغطية المرشحَين معاً" segments={strip(together)} />
        <p className={k.rowSub}>
          {stillOpen.length === 0 ? 'لا قدرة بلا دليل. هذا فريق يغطّي المشكلة كاملة.'
            : <>ما زال بلا دليل: {stillOpen.map((c, i) => <span key={c.name}><bdi dir="ltr">{c.name}</bdi>{i < stillOpen.length - 1 ? '، ' : ''}</span>)}.</>}
        </p>
        <div className={k.actions}>
          <Link to={ROUTES.TEAM_BUILDER} className="btn">كوّن الفريق منهما <ArrowLeft size={16} aria-hidden="true" /></Link>
          <Link to={ROUTES.COMPANY_INVITE.replace(':id', lead.id)} className="btn ghost">دعوة {short(lead)} فقط</Link>
        </div>
      </section>
    </div>
  );
}

export default CandidateComparisonPage;
