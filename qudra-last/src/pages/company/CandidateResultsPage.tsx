/**
 * CandidateResultsPage: «المرشحون» للجهة (UIUX 2026-11-14، صفحات الشركة 2).
 *
 * دليل أشخاص الجهة: توزيع Members في Skool + قائمة المواهب في Wellfound، بروح قُدرة:
 * - بحث بالاسم أو القدرة، وفلاتر بالحالة.
 * - كل شخص: أقوى دليل في جملة (يفتح الإيصال)، وما أثبته (≤3 + «+ن»)، ومطابقته للمشكلة، وحالته.
 * - فعلان فقط: الملف، والدعوة (تمرّ بصفحة المعاينة والتأكيد).
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Columns2, Search } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { PROBLEM_DEMO, hueFor, type ProblemCandidate } from '../../components/domain/problemDemo';
import styles from './CandidateResultsPage.module.css';

type Status = 'team' | 'invited' | 'saved';
const STATUS: Record<string, Status> = { sara: 'team', reem: 'team', mohammed: 'invited', majid: 'saved', 'sara-o': 'saved' };
const STATUS_LABEL: Record<Status, string> = { team: 'في الفريق', invited: 'مدعو', saved: 'محفوظ' };
const FILTERS: { id: 'all' | Status; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'team', label: 'في الفريق' },
  { id: 'invited', label: 'مدعوون' },
  { id: 'saved', label: 'محفوظون' },
];

const proven = (c: ProblemCandidate) => PROBLEM_DEMO.caps.filter((_, k) => c.coverage[k] === 'proven').map((x) => x.name);

export function CandidateResultsPage() {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState<'all' | Status>('all');
  const people = [...PROBLEM_DEMO.candidates, ...PROBLEM_DEMO.pool].sort((a, b) => b.score - a.score);

  const query = q.trim().toLowerCase();
  const shown = people.filter((c) => {
    const st = STATUS[c.id] ?? 'saved';
    if (filter !== 'all' && st !== filter) return false;
    if (!query) return true;
    return c.name.toLowerCase().includes(query) || c.title.toLowerCase().includes(query) || proven(c).some((p) => p.toLowerCase().includes(query));
  });
  const count = (s: Status) => people.filter((c) => (STATUS[c.id] ?? 'saved') === s).length;

  return (
    <div className={styles.page} dir="rtl">
      <header className={styles.head}>
        <div>
          <h1 className={styles.title}>المرشحون</h1>
          <p className={styles.lead}>
            <span className="num">{people.length}</span> أشخاص في مشكلاتك: <span className="num">{count('team')}</span> في الفريق،
            و<span className="num">{count('invited')}</span> مدعو، و<span className="num">{count('saved')}</span> محفوظون. مرتّبون بما أثبتوه.
          </p>
        </div>
        <button className="btn ghost" onClick={() => navigate(ROUTES.COMPANY_COMPARE)}>
          <Columns2 size={16} aria-hidden="true" /> قارن المرشحين
        </button>
      </header>

      <div className={styles.tools}>
        <label className={styles.search}>
          <Search size={16} aria-hidden="true" />
          <span className="sronly">ابحث في المرشحين</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث باسم أو قدرة، مثل FastAPI" />
        </label>
        <div className={styles.filters} role="group" aria-label="تصفية حسب الحالة">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" className={styles.chip} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label} <span className="num">{f.id === 'all' ? people.length : count(f.id)}</span>
            </button>
          ))}
        </div>
      </div>

      <ul className={styles.list}>
        {shown.map((c, i) => {
          const st = STATUS[c.id] ?? 'saved';
          const caps = proven(c);
          return (
            <li key={c.id} className={styles.row} style={{ '--i': i } as React.CSSProperties}>
              <span className={styles.av} style={{ '--hue': hueFor(c.name) } as React.CSSProperties} aria-hidden="true">{c.name.charAt(0)}</span>

              <div className={styles.who}>
                <b>{c.name}</b>
                <small dir="ltr">{c.title}</small>
                <span className={styles.status} data-status={st}>{STATUS_LABEL[st]}</span>
              </div>

              <div className={styles.proof}>
                {c.evidenceId ? (
                  <Link to={`/evidence/${c.evidenceId}`} className={styles.proofLink}>«{c.proof}»</Link>
                ) : (
                  <span>«{c.proof}»</span>
                )}
                <ul className={styles.caps} aria-label="قدرات مثبتة">
                  {caps.slice(0, 3).map((x) => <li key={x}><bdi dir="ltr">{x}</bdi></li>)}
                  {caps.length > 3 && <li className={styles.more}>+<span className="num">{caps.length - 3}</span></li>}
                  {caps.length === 0 && <li className={styles.none}>لا قدرة مثبتة لهذه المشكلة بعد</li>}
                </ul>
              </div>

              <div className={styles.match}>
                <span className="num">{c.score}%</span>
                <small>منصة جامعية</small>
              </div>

              <div className={styles.actions}>
                <button className="btn ghost sm" onClick={() => navigate(`/company/candidates/${c.id}`)}>
                  الملف <ArrowLeft size={14} aria-hidden="true" />
                </button>
                {st !== 'team' && (
                  <button className="btn sm" onClick={() => navigate(`/company/invite/${c.id}`)}>
                    {st === 'invited' ? 'ذكّره' : 'ادعُ'}
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      {shown.length === 0 && (
        <p className={styles.empty}>
          لا أحد يطابق «{q}». جرّب اسم قدرة مثل <button type="button" onClick={() => setQ('PostgreSQL')}>PostgreSQL</button>.
        </p>
      )}
    </div>
  );
}

export default CandidateResultsPage;
