/**
 * ProblemAnalysisPage: تبويب «القدرات» داخل المشكلة (الجولة 1، UIUX 2026-11-13).
 *
 * كل قدرة صف يقول: ما هي، وبأي مستوى، ولماذا تحتاجها المشكلة، ووزنها، وكم مرشحاً أثبتها.
 * العمود الجانبي: ما فهمناه من الوصف، والمعلومات الناقصة.
 * «الفريق المقترح» انتقل إلى تبويب الفريق، لأنه مكانه.
 */
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CircleHelp, PencilLine } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { displayLabel } from '../../constants/labels';
import { ProblemShell } from '../../components/domain/ProblemShell';
import { PROBLEM_DEMO, problemCoverage } from '../../components/domain/problemDemo';
import styles from './ProblemAnalysisPage.module.css';

const STATE_TEXT = {
  proven: 'عليها دليل',
  claimed: 'مكتوبة فقط',
  gap: 'لا أحد يملكها',
} as const;

export function ProblemAnalysisPage() {
  const navigate = useNavigate();
  const p = PROBLEM_DEMO;
  const coverage = problemCoverage(p.caps);
  const total = p.candidates.length;

  return (
    <ProblemShell active="capabilities">
      <div className={styles.grid}>
        <section aria-labelledby="caps-title">
          <div className={styles.topAction}>
            <div className={styles.topActionText}>
              <strong className={styles.topActionTitle}>وجدنا <span className="num">{total}</span> مرشحين يغطون هذه القدرات</strong>
              <p className={styles.topActionSub}>بناءً على الأدلة المثبتة والمشاريع الموثقة.</p>
            </div>
            <button className="btn" onClick={() => navigate(ROUTES.PROBLEM_CANDIDATES)}>
              اعرض المرشحين ({total}) <ArrowLeft size={16} aria-hidden="true" />
            </button>
          </div>
          <div className={styles.head}>
            <h2 id="caps-title" className={styles.h2}>ما تحتاجه هذه المشكلة</h2>
            <p className={styles.lead}>استخرجنا {p.caps.length} قدرات من وصفك. الأثقل وزناً في الأعلى.</p>
          </div>

          <ol className={styles.caps}>
            {p.caps.map((c, i) => (
              <li key={c.name} className={styles.cap} data-state={coverage[i]} style={{ '--i': i } as React.CSSProperties}>
                <span className={`${styles.weight} num`} aria-label={`الوزن ${c.weight}%`}>
                  {c.weight}<small>%</small>
                </span>
                <div className={styles.capMain}>
                  <div className={styles.capTop}>
                    <b dir="ltr">{c.name}</b>
                    <span className={styles.level}>{displayLabel(c.level)}</span>
                  </div>
                  <p className={styles.why}>{c.why}</p>
                </div>
                <div className={styles.who} aria-label={`${c.provenBy} أثبتوها، ${c.claimedBy} كتبوها فقط، من ${total}`}>
                  <span className={styles.dots} aria-hidden="true">
                    {Array.from({ length: total }, (_, k) => (
                      <i key={k} data-k={k < c.provenBy ? 'proven' : k < c.provenBy + c.claimedBy ? 'claimed' : 'none'} />
                    ))}
                  </span>
                  <span className={styles.state}>{STATE_TEXT[coverage[i]]}</span>
                </div>
              </li>
            ))}
          </ol>

          <div className={styles.next}>
            <p>
              <b>القدرات صحيحة؟</b> انتقل إلى من يملك دليلاً عليها.
            </p>
            <div className={styles.nextActions}>
              <button className="btn ghost" onClick={() => navigate(`${ROUTES.PROBLEM_CREATION}?edit=1`)}>
                <PencilLine size={16} aria-hidden="true" /> عدّل الوصف
              </button>
              <button className="btn ghost" onClick={() => navigate(ROUTES.PROBLEM_CANDIDATES)}>
                اعرض المرشحين <ArrowLeft size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        <aside className={styles.rail}>
          <section className={styles.card} aria-labelledby="understood-title">
            <h2 id="understood-title" className={styles.h3}>ما فهمناه</h2>
            <p className={styles.summary}>
              منصة تعليمية تربط الطلاب بموادهم ومواعيدها. تحتاج خدمة خلفية تتحمّل الذروة، وواجهة بسيطة على الجوال.
            </p>
            <dl className={styles.facts}>
              <div><dt>المجال</dt><dd>{p.domain}</dd></div>
              <div><dt>التعقيد</dt><dd>{p.complexity}</dd></div>
            </dl>
          </section>

          <section className={styles.card} data-tone="gap" aria-labelledby="missing-title">
            <h2 id="missing-title" className={styles.h3}>
              <CircleHelp size={17} aria-hidden="true" /> تنقصنا معلومتان
            </h2>
            <ul className={styles.missing}>
              {p.missing.map((m) => <li key={m}>{m}</li>)}
            </ul>
            <button type="button" className={styles.link} onClick={() => navigate(`${ROUTES.PROBLEM_CREATION}?edit=1`)}>
              أضفهما إلى الوصف
            </button>
          </section>
        </aside>
      </div>
    </ProblemShell>
  );
}

export default ProblemAnalysisPage;
