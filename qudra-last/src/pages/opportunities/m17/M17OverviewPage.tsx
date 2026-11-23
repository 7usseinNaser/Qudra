/**
 * M17OverviewPage: «الفرص» (UIUX 2026-11-14، متوافق مع نظام سجل الأدلة الهادئ).
 *
 * توزيع قائمة الفرص بروح قُدرة:
 * - «الأقرب لك الآن»: أفضل فرصة متطابقة مع أدلتك بأعلى نسبة.
 * - كل فرصة: أيقونة حقيقية حسب النوع، مطابقتك، وشريط إثبات للقدرات، وما ينقصك بالاسم.
 * - زر إجراء رئيسي واضح لكل فرصة (عرض الفرصة) مع إمكانية الحفظ.
 * - خالٍ تماماً من الرموز المؤقتة أو المعرفات الداخلية.
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, BadgeCheck, Bookmark, BookmarkCheck, Briefcase, Building2, Clock, GraduationCap, Swords } from 'lucide-react';
import { CountUp } from '../../../components/ui/CountUp';
import { ProofStrip } from '../../../components/domain/ProofStrip';
import { OPPORTUNITIES, type OppKind, type Opportunity } from '../opportunitiesDemo';
import styles from './OpportunitiesPage.module.css';

type Filter = 'all' | 'strong' | OppKind;
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'strong', label: 'مطابقة 80% فأكثر' },
  { id: 'project', label: 'مشاريع' },
  { id: 'challenge', label: 'تحديات' },
  { id: 'job', label: 'وظائف' },
];

const KIND_CONFIG: Record<OppKind, { label: string; icon: typeof Briefcase }> = {
  project: { label: 'مشروع', icon: Briefcase },
  challenge: { label: 'تحدٍّ', icon: Swords },
  job: { label: 'وظيفة', icon: Building2 },
};

const gapsOf = (o: Opportunity) => o.caps.filter((_, k) => o.coverage[k] !== 'proven').map((c) => c.name);
const strip = (o: Opportunity) =>
  o.caps.map((c, k) => ({ id: `${o.id}-${k}`, label: c.name, state: o.coverage[k], weight: c.weight }));

function Names({ list }: { list: string[] }) {
  return <>{list.map((n, i) => <span key={n}>{i > 0 && '، '}<bdi dir="ltr" className={styles.name}>{n}</bdi></span>)}</>;
}

export function M17OverviewPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<Filter>('all');
  const [saved, setSaved] = useState<Record<string, boolean>>({ 'o-search': true });

  const [best, ...rest] = [...OPPORTUNITIES].sort((a, b) => b.score - a.score);
  const shown = rest.filter((o) => filter === 'all' || (filter === 'strong' ? o.score >= 80 : o.kind === filter));
  const bestGaps = gapsOf(best);
  const bestProven = best.coverage.filter((c) => c === 'proven').length;
  const BestIcon = KIND_CONFIG[best.kind].icon;

  return (
    <div className={styles.page} dir="rtl">
      <header className={styles.head}>
        <h1 className={styles.title}>فرص تناسب أدلتك</h1>
        <p className={styles.lead}>مرتّبة بما أثبتّه فعلاً. كل فرصة توضح لك ما ينقصك بالاسم، وأين تسدّه.</p>
      </header>

      {/* ═══ الأقرب لك الآن ═══ */}
      <section className={styles.best} aria-labelledby="best-title">
        <div className={styles.bestText}>
          <span className={styles.kicker}>الأقرب لك الآن</span>
          <h2 id="best-title" className={styles.bestTitle}>{best.title}</h2>
          <p className={styles.bestMeta}>
            {best.company} {best.verified && <BadgeCheck size={14} aria-label="جهة موثّقة" />}
            <span aria-hidden="true">·</span>
            <span className={styles.metaKind}><BestIcon size={13} aria-hidden="true" /> {KIND_CONFIG[best.kind].label}</span>
            <span aria-hidden="true">·</span>
            {best.term}
          </p>
          <ProofStrip legend size="lg" label={`تغطيتك لقدرات ${best.title}`} segments={strip(best)} />
          <p className={styles.bestNote}>
            لديك دليل على <b className="num">{bestProven}</b> من <b className="num">{best.caps.length}</b>.
            {bestGaps.length > 0 && <> ينقصك: <Names list={bestGaps} />.</>}
          </p>
        </div>
        <div className={styles.bestSide}>
          <CountUp value={best.score} suffix="%" className={styles.bestScore} />
          <span className={styles.bestScoreLabel}>مطابقتك</span>
          <button type="button" className="btn" onClick={() => navigate(`/opportunities/m17/${best.id}`)}>
            اطّلع وقدّم بأدلتك <ArrowLeft size={16} aria-hidden="true" />
          </button>
          <span className={styles.deadline}><Clock size={13} aria-hidden="true" /> {best.deadline}</span>
        </div>
      </section>

      {/* ═══ الفلاتر ═══ */}
      <div className={styles.filters} role="group" aria-label="تصفية الفرص">
        {FILTERS.map((f) => (
          <button key={f.id} type="button" className={styles.chip} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
            {f.label}
          </button>
        ))}
      </div>

      {/* ═══ القائمة ═══ */}
      <ul className={styles.list}>
        {shown.map((o, i) => {
          const gaps = gapsOf(o);
          const isSaved = !!saved[o.id];
          const KindIcon = KIND_CONFIG[o.kind].icon;
          return (
            <li key={o.id} className={styles.row} style={{ '--hue': o.hue, '--i': i } as React.CSSProperties}>
              <span className={styles.logo} aria-hidden="true">{o.company.charAt(0)}</span>

              <div className={styles.info}>
                <span className={styles.kind} data-kind={o.kind}>
                  <KindIcon size={12} aria-hidden="true" /> {KIND_CONFIG[o.kind].label}
                </span>
                <h3 className={styles.rowTitle}>
                  <Link to={`/opportunities/m17/${o.id}`}>{o.title}</Link>
                </h3>
                <p className={styles.company}>
                  {o.company} {o.verified && <BadgeCheck size={13} aria-label="جهة موثّقة" />}
                  <span aria-hidden="true">·</span> {o.term} <span aria-hidden="true">·</span> {o.reward}
                </p>
              </div>

              <div className={styles.fit}>
                <ProofStrip size="sm" label={`تغطيتك لقدرات ${o.title}`} segments={strip(o)} />
                {gaps.length === 0 ? (
                  <p className={styles.full}>كل قدراتها عليها دليل لديك</p>
                ) : (
                  <p className={styles.gaps}>ينقصك: <Names list={gaps} /></p>
                )}
                {o.closeWith && (
                  <Link to="/next/overview" className={styles.close}>
                    <GraduationCap size={14} aria-hidden="true" /> سدّها بكورس «{o.closeWith}»
                  </Link>
                )}
              </div>

              <div className={styles.score}>
                <span className="num">{o.score}%</span>
                <small><Clock size={12} aria-hidden="true" /> {o.deadline}</small>
              </div>

              <div className={styles.action}>
                <Link to={`/opportunities/m17/${o.id}`} className="btn ghost sm">
                  عرض التفاصيل <ArrowLeft size={14} aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  className={styles.save}
                  aria-pressed={isSaved}
                  aria-label={isSaved ? `أزل ${o.title} من المحفوظات` : `احفظ ${o.title}`}
                  onClick={() => setSaved((s) => ({ ...s, [o.id]: !s[o.id] }))}
                >
                  {isSaved ? <BookmarkCheck size={18} aria-hidden="true" /> : <Bookmark size={18} aria-hidden="true" />}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      {shown.length === 0 && <p className={styles.empty}>لا فرص بهذا التصنيف الآن. جرّب «الكل».</p>}
    </div>
  );
}

export default M17OverviewPage;
