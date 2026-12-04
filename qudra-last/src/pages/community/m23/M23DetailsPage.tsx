/**
 * M23DetailsPage: المنشور وردوده (UIUX 2026-11-16).
 * يقرأ المنشور من communityDemo عبر ?post=id (نفس منشورات صفحة المجتمع).
 * الردود و«مفيد» حالة محلية حتى يربطها فريق الفرونت.
 */
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle, ShieldCheck, ThumbsUp } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { hueFor } from '../../../components/domain/problemDemo';
import { POSTS, type PostKind } from '../communityDemo';
import k from '../../../components/patterns/PageKit.module.css';
import styles from './M23DetailsPage.module.css';

const KIND: Record<PostKind, { label: string; state: 'proven' | 'gap' | 'neutral' }> = {
  question: { label: 'سؤال', state: 'neutral' },
  evidence: { label: 'دليل جديد', state: 'proven' },
  challenge: { label: 'تحدٍّ', state: 'gap' },
  opportunity: { label: 'فرصة', state: 'neutral' },
};

interface Reply { id: string; author: string; role: string; time: string; body: string; helpful: number; best?: boolean }

const REPLIES: Reply[] = [
  { id: 'r1', author: 'محمد الدوسري', role: 'Backend Developer', time: 'قبل ساعة', body: 'جرّبت الطريقة نفسها في مشروع الحجوزات. الفرق ظهر حين فصلت القراءة عن الكتابة، لا قبل ذلك.', helpful: 9, best: true },
  { id: 'r2', author: 'ريم القحطاني', role: 'Frontend Developer', time: 'قبل 3 ساعات', body: 'من جهة الواجهة: أهم شيء أن يرى الطالب حالة الطلب فوراً، حتى لو تأخر الخادم ثانيتين.', helpful: 5 },
  { id: 'r3', author: 'ماجد الشمري', role: 'Mid Backend Developer', time: 'أمس', body: 'هل هناك تحدٍّ قصير أستطيع به إثبات هذه النقطة؟ الإيصال عندي ما زال «مثبت جزئياً».', helpful: 2 },
];

const Avatar = ({ name }: { name: string }) => (
  <span className={styles.avatar} style={{ background: hueFor(name) }} aria-hidden="true">{name.trim()[0]}</span>
);

export function M23DetailsPage() {
  const [params] = useSearchParams();
  const post = POSTS.find(p => p.id === params.get('post')) ?? POSTS[1];
  const [helped, setHelped] = useState(false);
  const [replyHelped, setReplyHelped] = useState<Record<string, boolean>>({});
  const [replies, setReplies] = useState(REPLIES);
  const [draft, setDraft] = useState('');
  const kind = KIND[post.kind];
  const related = POSTS.filter(p => p.id !== post.id && p.tags.some(t => post.tags.includes(t))).slice(0, 3);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const body = draft.trim();
    if (!body) return;
    setReplies(r => [...r, { id: `me-${r.length}`, author: 'سارة المنصوري', role: 'أنت', time: 'الآن', body, helpful: 0 }]);
    setDraft('');
  };

  return (
    <div className={k.page} dir="rtl">
      <header className={k.head}>
        <Link to={ROUTES.M23_OVERVIEW} className={k.back}><ArrowRight size={15} aria-hidden="true" /> المجتمع</Link>
      </header>

      <div className={k.split}>
        <div className={k.main}>
          <article className={k.card}>
            <div className={styles.byline}>
              <Avatar name={post.author} />
              <div className={k.rowBody}>
                <div className={k.rowTitle}>{post.author}</div>
                <div className={k.rowMeta}><bdi>{post.authorTitle}</bdi> · {post.time}</div>
              </div>
              <span className={k.stamp} data-state={kind.state}>{kind.label}</span>
            </div>

            <h1 className={styles.postTitle}>{post.title}</h1>
            <p className={k.text}>{post.body}</p>

            {post.tags.length > 0 && (
              <div className={k.tags}>{post.tags.map(t => <bdi key={t} dir="ltr" className={k.tag}>{t}</bdi>)}</div>
            )}

            {post.receiptId && (
              <Link to={`/evidence/${post.receiptId}`} className={styles.receipt}>
                <ShieldCheck size={20} aria-hidden="true" />
                <span><b>إيصال الدليل</b><small>{post.receiptStamp === 'proven' ? 'مثبت، وتستطيع فحصه بنفسك' : 'مثبت جزئياً'}</small></span>
                <ArrowLeft size={16} aria-hidden="true" />
              </Link>
            )}
            {post.kind === 'challenge' && (
              <div className={styles.receipt} data-kind="challenge">
                <span><b>{post.deadline}</b><small><span className="num" style={{ display: 'inline' }}>{post.joined}</span> مشاركاً حتى الآن</small></span>
                <Link to={ROUTES.CHALLENGES} className="btn sm">ادخل التحدي</Link>
              </div>
            )}

            <footer className={styles.reactions}>
              <button type="button" className={k.chip} aria-pressed={helped} onClick={() => setHelped(h => !h)}>
                <ThumbsUp size={15} aria-hidden="true" /> مفيد <span className="num">{post.helpful + (helped ? 1 : 0)}</span>
              </button>
              <span className={k.muted} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <MessageCircle size={15} aria-hidden="true" /> <span className="num" style={{ display: 'inline' }}>{replies.length}</span> ردود
              </span>
            </footer>
          </article>

          <section className={k.card} aria-labelledby="h-replies">
            <h2 id="h-replies" className={k.h2}>الردود</h2>
            <ul className={k.list}>
              {replies.map(r => (
                <li key={r.id} className={k.row}>
                  <Avatar name={r.author} />
                  <div className={k.rowBody}>
                    <div className={k.rowTitle}>
                      {r.author}
                      {r.best && <span className={k.stamp} data-state="proven"><CheckCircle2 size={12} aria-hidden="true" /> أفضل رد</span>}
                    </div>
                    <div className={k.rowMeta}><bdi>{r.role}</bdi> · {r.time}</div>
                    <p className={k.rowSub} style={{ marginTop: 4 }}>{r.body}</p>
                    <button type="button" className={k.link} style={{ justifySelf: 'start', marginTop: 4 }} aria-pressed={!!replyHelped[r.id]} onClick={() => setReplyHelped(h => ({ ...h, [r.id]: !h[r.id] }))}>
                      <ThumbsUp size={13} aria-hidden="true" /> مفيد <span className="num" style={{ display: 'inline' }}>{r.helpful + (replyHelped[r.id] ? 1 : 0)}</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <form className={styles.replyForm} onSubmit={send}>
              <label htmlFor="reply" className={k.label}>أضف ردّك</label>
              <textarea id="reply" className={k.textarea} rows={3} value={draft} onChange={e => setDraft(e.target.value)} placeholder="اكتب ما جرّبته أنت، أو اسأل عن نقطة محددة." />
              <div className={k.formFoot}>
                <span className={k.hint} style={{ marginInlineEnd: 'auto' }}>الرد الذي يفيد صاحب السؤال يُعلَّم «أفضل رد».</span>
                <button type="submit" className="btn" disabled={!draft.trim()}>انشر الرد</button>
              </div>
            </form>
          </section>
        </div>

        <aside className={k.rail} aria-label="عن الكاتب ومنشورات قريبة">
          <div className={k.card}>
            <div className={styles.byline}>
              <Avatar name={post.author} />
              <div className={k.rowBody}>
                <div className={k.rowTitle}>{post.author}</div>
                <div className={k.rowMeta}><bdi>{post.authorTitle}</bdi></div>
              </div>
            </div>
            <p className={k.muted}>ترتيب الأعضاء هنا يُحسب من الأدلة الموثّقة، لا من عدد المنشورات.</p>
          </div>
          {related.length > 0 && (
            <div className={k.card}>
              <h2 className={k.h2}>منشورات قريبة</h2>
              <ul className={k.list}>
                {related.map(p => (
                  <li key={p.id} className={k.row}>
                    <div className={k.rowBody}>
                      <Link to={`${ROUTES.M23_DETAILS}?post=${p.id}`} className={styles.relatedLink}>{p.title}</Link>
                      <div className={k.rowMeta}>{p.author} · <span className="num" style={{ display: 'inline' }}>{p.replies}</span> ردود</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

export default M23DetailsPage;
