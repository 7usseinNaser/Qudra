/**
 * ProblemCandidateResultsPage: تبويب «المرشحون» داخل المشكلة (الجولة 1، UIUX 2026-11-13).
 *
 * كل مرشح صف قرار: من هو، وأقوى دليل له في جملة، وشريط إثبات على قدرات هذه المشكلة بالضبط،
 * وما ينقصه بالاسم. الأزرار: ملفه ومقارنته (محايدان) ودعوته (نغمي). المصمت الوحيد: «اختر الفريق».
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Columns2, UsersRound } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { InviteModal } from '../../components/modals/InviteModal';
import { CountUp } from '../../components/ui/CountUp';
import { ProblemShell } from '../../components/domain/ProblemShell';
import { ProofStrip } from '../../components/domain/ProofStrip';
import { PROBLEM_DEMO, hueFor, type ProblemCandidate } from '../../components/domain/problemDemo';
import styles from './ProblemCandidateResultsPage.module.css';

export function ProblemCandidateResultsPage() {
  const navigate = useNavigate();
  const [activeInvite, setActiveInvite] = useState<ProblemCandidate | null>(null);
  const p = PROBLEM_DEMO;

  return (
    <ProblemShell active="candidates">
      <div className={styles.bar}>
        <div>
          <h2 className={styles.h2}>من يملك دليلاً على قدراتك</h2>
          <p className={styles.lead}>
            <span className="num">{p.candidates.length}</span> مرشحين، مرتّبون بما أثبتوه على قدرات هذه المشكلة، لا بما كتبوه.
          </p>
        </div>
        <div className={styles.barActions}>
          {/* «قارن» هنا مرة واحدة بدل كل بطاقة: v4 يسمح بفعلين للبطاقة كحد أقصى (القرار 022) */}
          <button className="btn ghost" onClick={() => navigate(ROUTES.COMPANY_COMPARE)}>
            <Columns2 size={16} aria-hidden="true" /> قارن المرشحين
          </button>
          <button className="btn" onClick={() => navigate(ROUTES.TEAM_BUILDER)}>
            <UsersRound size={17} aria-hidden="true" /> اختر الفريق
          </button>
        </div>
      </div>

      <ol className={styles.list}>
        {p.candidates.map((c, idx) => {
          const gaps = p.caps.filter((_, k) => c.coverage[k] === 'gap').map((x) => x.name);
          return (
            <li key={c.id} className={styles.card} data-top={idx === 0 ? '' : undefined} style={{ '--i': idx } as React.CSSProperties}>
              <div className={styles.who}>
                <span className={styles.av} style={{ '--hue': hueFor(c.name) } as React.CSSProperties} aria-hidden="true">
                  {c.name.charAt(0)}
                </span>
                <div className={styles.id}>
                  <b>{c.name}</b>
                  <small dir="ltr">{c.title}</small>
                </div>
                <CountUp value={c.score} suffix="%" className={styles.score} />
              </div>

              <blockquote className={styles.proof}>
                {c.evidenceId ? (
                  <Link to={`/evidence/${c.evidenceId}`} className={styles.proofLink}>«{c.proof}»</Link>
                ) : (
                  <>«{c.proof}»</>
                )}
                <cite>{c.source}{c.evidenceId && <> · <Link to={`/evidence/${c.evidenceId}`} className={styles.receiptLink}>افتح الإيصال</Link></>}</cite>
              </blockquote>

              <div className={styles.cover}>
                <ProofStrip
                  size="sm"
                  label={`تغطية ${c.name} لقدرات المشكلة`}
                  segments={p.caps.map((cap, k) => ({ id: `${c.id}-${k}`, label: cap.name, state: c.coverage[k], weight: cap.weight }))}
                />
                <p className={styles.gaps}>
                  {gaps.length === 0 ? 'لا فجوات في هذه المشكلة.' : <>ينقصه: {gaps.map((g, i) => <span key={g}>{i > 0 && '، '}<bdi dir="ltr" className={styles.name}>{g}</bdi></span>)}</>}
                </p>
              </div>

              <div className={styles.actions}>
                <button className="btn ghost sm" onClick={() => navigate(`/company/candidates/${c.id}`)}>
                  الملف <ArrowLeft size={14} aria-hidden="true" />
                </button>
                <button className="btn sm" onClick={() => setActiveInvite(c)}>ادعُ للتحدي</button>
              </div>
            </li>
          );
        })}
      </ol>

      <p className={styles.legend} aria-hidden="true">
        <span data-k="proven"><i />مثبت بدليل</span>
        <span data-k="claimed"><i />مكتوب فقط</span>
        <span data-k="gap"><i />فجوة</span>
        <span className={styles.legendNote}>عرض كل قطعة يساوي وزن القدرة.</span>
      </p>

      {activeInvite && (
        <InviteModal
          isOpen={!!activeInvite}
          name={activeInvite.name}
          roleMeta={activeInvite.title}
          skill={p.caps[0].name}
          onClose={() => setActiveInvite(null)}
        />
      )}
    </ProblemShell>
  );
}

export default ProblemCandidateResultsPage;
