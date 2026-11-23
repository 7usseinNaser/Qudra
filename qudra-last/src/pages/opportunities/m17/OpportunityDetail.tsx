/**
 * OpportunityDetail: تفاصيل فرصة من جهة المهندس (UIUX 2026-11-14).
 *
 * توزيع صفحة الفرصة: رأس واضح مع شارات وأيقونات حقيقية، ثم عمود رئيسي (عن الفرصة، والقدرات المطلوبة بأدلتها)،
 * وعمود جانبي (مطابقتك، وما ينقصك، وزر التقديم بأدلتك).
 * التقديم: تأكيد يعرض بالضبط ما سيُشارَك، ثم «أُرسل» مع إمكانية التراجع.
 */
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BadgeCheck, Briefcase, Building2, Check, CircleDashed, Clock, GraduationCap, Send, Swords } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { ConfirmBox } from '../../../components/overlays';
import { CountUp } from '../../../components/ui/CountUp';
import { ProofStrip, type ProofState } from '../../../components/domain/ProofStrip';
import { RECEIPTS } from '../../../components/domain/problemDemo';
import type { Opportunity, OppKind } from '../opportunitiesDemo';
import styles from './OpportunityDetail.module.css';

const KIND_CONFIG: Record<OppKind, { label: string; icon: typeof Briefcase }> = {
  project: { label: 'مشروع', icon: Briefcase },
  challenge: { label: 'تحدٍّ', icon: Swords },
  job: { label: 'وظيفة', icon: Building2 },
};

const STATE_LABEL: Record<ProofState, string> = { proven: 'لديك دليل', claimed: 'مكتوبة فقط', gap: 'تنقصك' };
const UNDO = 10;

export function OpportunityDetail({ opp: o }: { opp: Opportunity }) {
  const navigate = useNavigate();
  const [confirming, setConfirming] = useState(false);
  const [sentIn, setSentIn] = useState<number | null>(null);

  useEffect(() => {
    if (sentIn === null || sentIn <= 0) return;
    const t = setTimeout(() => setSentIn((n) => (n === null ? null : n - 1)), 1000);
    return () => clearTimeout(t);
  }, [sentIn]);

  const proven = o.caps.filter((_, k) => o.coverage[k] === 'proven');
  const gaps = o.caps.filter((_, k) => o.coverage[k] !== 'proven');
  const receiptFor = (cap: string) => RECEIPTS.find((r) => r.person === 'سارة المنصوري' && r.capability === cap);
  const KindIcon = KIND_CONFIG[o.kind]?.icon || Briefcase;
  const kindLabel = KIND_CONFIG[o.kind]?.label || 'فرصة';

  return (
    <div className={styles.page} dir="rtl">
      <button type="button" className={styles.back} onClick={() => navigate(ROUTES.M17_OVERVIEW)}>
        <ArrowRight size={15} aria-hidden="true" /> الفرص
      </button>

      <header className={styles.head}>
        <span className={styles.logo} style={{ '--hue': o.hue } as React.CSSProperties} aria-hidden="true">{o.company.charAt(0)}</span>
        <div className={styles.headText}>
          <span className={styles.kind} data-kind={o.kind}>
            <KindIcon size={12} aria-hidden="true" /> {kindLabel}
          </span>
          <h1 className={styles.title}>{o.title}</h1>
          <p className={styles.meta}>
            {o.company} {o.verified && <BadgeCheck size={14} aria-label="جهة موثّقة" />}
            <span aria-hidden="true">·</span> {o.term} <span aria-hidden="true">·</span> {o.reward}
            <span aria-hidden="true">·</span> <Clock size={13} aria-hidden="true" /> {o.deadline}
          </p>
        </div>
      </header>

      <div className={styles.grid}>
        <div className={styles.main}>
          <section className={styles.section} aria-labelledby="about-title">
            <h2 id="about-title" className={styles.h2}>عن الفرصة</h2>
            <p className={styles.about}>{o.about}</p>
          </section>

          <section className={styles.section} aria-labelledby="caps-title">
            <h2 id="caps-title" className={styles.h2}>ما تحتاجه الجهة، وما لديك</h2>
            <ul className={styles.caps}>
              {o.caps.map((c, k) => {
                const st = o.coverage[k] || 'gap';
                const rc = st === 'proven' ? receiptFor(c.name) : undefined;
                return (
                  <li key={c.name} data-state={st}>
                    <span className={`${styles.w} num`}>{c.weight}%</span>
                    <span className={styles.capName}><bdi dir="ltr">{c.name}</bdi></span>
                    <span className={styles.capState} data-state={st}>
                      {st === 'proven' ? <Check size={14} aria-hidden="true" /> : <CircleDashed size={14} aria-hidden="true" />}
                      {STATE_LABEL[st]}
                    </span>
                    {rc ? (
                      <Link to={`/evidence/${rc.id}`} className={styles.capLink}>الإيصال <ArrowLeft size={13} aria-hidden="true" /></Link>
                    ) : st === 'proven' ? (
                      <Link to={ROUTES.MASTER_PROFILE} className={styles.capLink}>في ملفك <ArrowLeft size={13} aria-hidden="true" /></Link>
                    ) : (
                      <Link to="/next/overview" className={styles.capLink}>سدّها <ArrowLeft size={13} aria-hidden="true" /></Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        <aside className={styles.side}>
          <section className={styles.match} aria-labelledby="match-title">
            <h2 id="match-title" className="sronly">مطابقتك</h2>
            <div className={styles.matchTop}>
              <CountUp value={o.score} suffix="%" className={styles.score} />
              <span>مطابقتك<br /><small>بما أثبتّه، لا بما كتبته</small></span>
            </div>
            <ProofStrip
              legend
              size="sm"
              label="تغطيتك لقدرات الفرصة"
              segments={o.caps.map((c, k) => ({ id: `${o.id}-${k}`, label: c.name, state: o.coverage[k] || 'gap', weight: c.weight }))}
            />
            <p className={styles.matchNote}>
              لديك دليل على <b className="num">{proven.length}</b> من <b className="num">{o.caps.length}</b>.
            </p>
            {gaps.length > 0 && o.closeWith && (
              <Link to="/next/overview" className={styles.close}>
                <GraduationCap size={16} aria-hidden="true" />
                <span>سدّ <bdi dir="ltr">{gaps[gaps.length - 1].name}</bdi> بكورس «{o.closeWith}»</span>
              </Link>
            )}

            {sentIn !== null && sentIn > 0 ? (
              <div className={styles.sending} role="status" aria-live="polite">
                <span>يُرسل طلبك خلال <span className="num">{sentIn}</span> ثوانٍ</span>
                <button type="button" className="btn ghost sm" onClick={() => setSentIn(null)}>تراجع</button>
              </div>
            ) : sentIn === 0 ? (
              <p className={styles.sent} role="status"><Check size={16} aria-hidden="true" /> أُرسل طلبك. ستصلك رسالة حين ترد الجهة.</p>
            ) : (
              <button type="button" className="btn" onClick={() => setConfirming(true)}>
                <Send size={16} aria-hidden="true" /> قدّم بأدلتك
              </button>
            )}
          </section>
        </aside>
      </div>

      <ConfirmBox
        open={confirming}
        title={`التقديم إلى ${o.company}`}
        body={
          <div className={styles.confirmBody}>
            <p>ستصل الجهة إلى هذه فقط:</p>
            <ul>
              <li>اسمك ونبذتك من ملفك</li>
              <li>إيصالات أدلتك على: {proven.map((c) => c.name).join('، ') || 'لا شيء بعد'}</li>
              <li>مطابقتك ({o.score}%) وما ينقصك</li>
            </ul>
            <p>لا تُشارَك أي معلومة أخرى.</p>
          </div>
        }
        confirmLabel="أكّد التقديم"
        cancelLabel="ليس الآن"
        onConfirm={() => { setConfirming(false); setSentIn(UNDO); }}
        onCancel={() => setConfirming(false)}
      />
    </div>
  );
}
