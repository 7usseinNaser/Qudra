/**
 * M23OverviewPage: «المجتمع» (UIUX 2026-11-14، الصفحة 3 من إعادة التوزيع).
 *
 * توزيع Community في Skool: صندوق كتابة، وتصنيفات، ومنشور مثبّت، ومنشورات، وعمود جانبي
 * (بطاقة المجتمع + لوحة الترتيب). بروح قُدرة:
 * - منشور «دليل جديد» يحمل إيصالاً مصغّراً بختم يفتح الإيصال الحقيقي.
 * - منشور «تحدٍّ مفتوح» بموعد وزر انضمام.
 * - الترتيب الشهري بالأدلة الموثّقة فقط، لا بالنقاط ولا بعدد المنشورات.
 * عرض فقط: الكتابة والتفاعل حالة محلية حتى يربطها فريق الفرونت.
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, BadgeCheck, Clock, HelpCircle, MessageCircle, Pin, Sparkles, Swords, ThumbsUp, Users } from 'lucide-react';
import { hueFor } from '../../../components/domain/problemDemo';
import { LEADERS, POSTS, type PostKind } from '../communityDemo';
import styles from './M23OverviewPage.module.css';

type Filter = 'all' | PostKind;
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'question', label: 'أسئلة' },
  { id: 'evidence', label: 'أدلة جديدة' },
  { id: 'challenge', label: 'تحديات مفتوحة' },
  { id: 'opportunity', label: 'فرص' },
];
const KIND: Record<PostKind, { label: string; icon: typeof HelpCircle }> = {
  question: { label: 'سؤال', icon: HelpCircle },
  evidence: { label: 'دليل جديد', icon: BadgeCheck },
  challenge: { label: 'تحدٍّ مفتوح', icon: Swords },
  opportunity: { label: 'فرصة', icon: Sparkles },
};

const av = (name: string) => ({ '--hue': hueFor(name) }) as React.CSSProperties;

export function M23OverviewPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<Filter>('all');
  const [draft, setDraft] = useState('');
  const [helped, setHelped] = useState<Record<string, boolean>>({});
  const [joined, setJoined] = useState<Record<string, boolean>>({});

  const shown = POSTS.filter((p) => filter === 'all' || p.kind === filter || p.pinned);
  const top = LEADERS[0].proofs;

  return (
    <div className={styles.page} dir="rtl">
      <div className={styles.feed}>
        <h1 className={styles.title}>المجتمع</h1>

        {/* ═══ صندوق الكتابة ═══ */}
        <form className={styles.composer} onSubmit={(e) => { e.preventDefault(); setDraft(''); }}>
          <span className={styles.av} style={av('سارة المنصوري')} aria-hidden="true">س</span>
          <label htmlFor="compose" className="sronly">اكتب منشوراً</label>
          <textarea
            id="compose"
            rows={draft ? 3 : 1}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="اسأل سؤالاً تقنياً، أو شارك دليلاً جديداً…"
            className={styles.input}
          />
          {draft && (
            <div className={styles.composeActions}>
              <button type="button" className="btn ghost sm" onClick={() => setDraft('')}>إلغاء</button>
              <button type="submit" className="btn sm">انشر</button>
            </div>
          )}
        </form>

        {/* ═══ التصنيفات ═══ */}
        <div className={styles.filters} role="group" aria-label="تصنيف المنشورات">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" className={styles.chip} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label}
            </button>
          ))}
        </div>

        {/* ═══ المنشورات ═══ */}
        <ul className={styles.posts}>
          {shown.map((p, i) => {
            const K = KIND[p.kind];
            const isHelped = !!helped[p.id];
            const isJoined = !!joined[p.id];
            return (
              <li key={p.id} className={styles.post} data-pinned={p.pinned ? '' : undefined} data-kind={p.kind} style={{ '--i': i } as React.CSSProperties}>
                <header className={styles.postHead}>
                  <span className={styles.av} style={av(p.author)} aria-hidden="true">{p.author.charAt(0)}</span>
                  <span className={styles.who}>
                    <b>{p.author}</b>
                    <small>
                      <bdi dir="ltr">{p.authorTitle}</bdi> · {p.time}
                    </small>
                  </span>
                  {p.pinned ? (
                    <span className={styles.pin}><Pin size={13} aria-hidden="true" /> مثبّت</span>
                  ) : (
                    <span className={styles.kind} data-kind={p.kind}><K.icon size={13} aria-hidden="true" /> {K.label}</span>
                  )}
                </header>

                <h2 className={styles.postTitle}>{p.title}</h2>
                <p className={styles.postBody}>{p.body}</p>

                {p.receiptId && (
                  <Link to={`/evidence/${p.receiptId}`} className={styles.miniReceipt}>
                    <span className={styles.miniStamp} data-partial={p.receiptStamp === 'partial' ? '' : undefined}>
                      {p.receiptStamp === 'partial' ? 'جزئياً' : 'مثبت'}
                    </span>
                    <span className={styles.miniText}>
                      <b>إيصال الدليل</b>
                      <small>كيف تحققنا، والأرقام، والمصدر</small>
                    </span>
                    <ArrowLeft size={16} aria-hidden="true" />
                  </Link>
                )}

                {p.kind === 'challenge' && (
                  <div className={styles.challenge}>
                    <span><Clock size={14} aria-hidden="true" /> {p.deadline}</span>
                    <span><Users size={14} aria-hidden="true" /> <span className="num">{(p.joined ?? 0) + (isJoined ? 1 : 0)}</span> مشاركاً</span>
                    <button type="button" className={`btn sm ${isJoined ? 'ghost' : ''}`} onClick={() => setJoined((j) => ({ ...j, [p.id]: !j[p.id] }))}>
                      {isJoined ? 'انضممت' : 'انضم للتحدي'}
                    </button>
                  </div>
                )}

                {p.tags.length > 0 && (
                  <ul className={styles.tags}>
                    {p.tags.map((t) => <li key={t}><bdi dir="ltr">{t}</bdi></li>)}
                  </ul>
                )}

                <footer className={styles.postFoot}>
                  <button
                    type="button"
                    className={styles.react}
                    aria-pressed={isHelped}
                    onClick={() => setHelped((h) => ({ ...h, [p.id]: !h[p.id] }))}
                  >
                    <ThumbsUp size={15} aria-hidden="true" /> مفيد <span className="num">{p.helpful + (isHelped ? 1 : 0)}</span>
                  </button>
                  <button type="button" className={styles.react} onClick={() => navigate(`/community/details?post=${p.id}`)}>
                    <MessageCircle size={15} aria-hidden="true" /> <span className="num">{p.replies}</span> ردود
                  </button>
                </footer>
              </li>
            );
          })}
        </ul>
      </div>

      {/* ═══ العمود الجانبي ═══ */}
      <aside className={styles.rail}>
        <section className={styles.group} aria-labelledby="group-title">
          <div className={styles.groupCover} aria-hidden="true" />
          <div className={styles.groupBody}>
            <h2 id="group-title" className={styles.groupName}>مجتمع مهندسي قُدرة</h2>
            <p className={styles.groupDesc}>نسأل، ونثبت، ونتحدى بعضنا. كل ادعاء هنا معه مصدر.</p>
            <dl className={styles.groupStats}>
              <div><dd className="num">2,418</dd><dt>عضواً</dt></div>
              <div><dd className="num">137</dd><dt>متصل الآن</dt></div>
              <div><dd className="num">12</dd><dt>جهة</dt></div>
            </dl>
          </div>
        </section>

        <section className={styles.board} aria-labelledby="board-title">
          <h2 id="board-title" className={styles.railTitle}>الأكثر إثباتاً هذا الشهر</h2>
          <p className={styles.boardNote}>بالأدلة الموثّقة فقط، لا بعدد المنشورات.</p>
          <ol className={styles.leaders}>
            {LEADERS.map((l, i) => (
              <li key={l.name}>
                <span className={`${styles.rank} num`}>{i + 1}</span>
                <span className={styles.avSm} style={av(l.name)} aria-hidden="true">{l.name.charAt(0)}</span>
                <span className={styles.leaderName}>{l.name}</span>
                <span className={styles.leaderBar} aria-hidden="true"><i style={{ width: `${(l.proofs / top) * 100}%` }} /></span>
                <span className={`${styles.leaderN} num`}>{l.proofs}</span>
              </li>
            ))}
          </ol>
        </section>
      </aside>
    </div>
  );
}

export default M23OverviewPage;
