/**
 * MasterProfilePage: «ملفي» (UIUX 2026-11-14، صفحة 1 من إعادة التوزيع).
 *
 * التوزيع مستلهم من Skool (بطاقة ملف جانبية + منشور مثبّت + خريطة نشاط) وLinkedIn (أقسام واضحة)،
 * بروح قُدرة: الدليل لا النشاط.
 * - عمود جانبي: الصورة، والاسم، والنبذة، و3 أرقام، والروابط، وإجراءان.
 * - الأطروحة: «مثبتة بنسبة X%» + شريط الإثبات لكل القدرات.
 * - الدليل المثبّت: أقوى دليل، يفتح إيصاله.
 * - خريطة الأدلة: كم دليلاً أضيف كل أسبوع في آخر 26 أسبوعاً.
 * - تبويبات: القدرات، والأدلة، والمسار، والبصمة.
 */
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Briefcase, CalendarDays, Check, FileText, FolderGit2, Link2, Mic, PencilLine, Pin, Share2, Swords,
  type LucideIcon,
} from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { displayLabel } from '../../../constants/labels';
import { MasterProfileService } from '../../../services/master-profile.service';
import type { EvidenceStatus, EvidenceType, MasterProfileData } from '../../../services/types';
import { Tabs, tabPanelProps } from '../../../components/patterns';
import { ProofStrip } from '../../../components/domain/ProofStrip';
import { NEXT_GAP, RECEIPTS, hueFor } from '../../../components/domain/problemDemo';
import styles from './MasterProfilePage.module.css';

type TabId = 'caps' | 'evidence' | 'path' | 'dna';

const TYPE_ICON: Record<EvidenceType, LucideIcon> = {
  GITHUB_REPO: FolderGit2, PROJECT: Briefcase, CHALLENGE: Swords, ORAL_ASSESSMENT: Mic, FILE_UPLOAD: FileText,
};
const TYPE_LABEL: Record<EvidenceType, string> = {
  GITHUB_REPO: 'مستودع', PROJECT: 'مشروع', CHALLENGE: 'تحدٍّ عملي', ORAL_ASSESSMENT: 'تقييم شفهي', FILE_UPLOAD: 'ملف',
};
const STATUS_LABEL: Record<EvidenceStatus, string> = {
  VERIFIED: 'موثّق', PENDING: 'قيد المراجعة', CLAIMED: 'بلا دليل بعد', REJECTED: 'لم يُقبل',
};

const WEEKS = 26;
const dayMs = 86_400_000;
const shortDate = (iso: string) => new Date(iso).toLocaleDateString('ar-u-nu-latn', { day: 'numeric', month: 'short', year: 'numeric' });
const monthYear = (iso: string) => new Date(iso).toLocaleDateString('ar-u-nu-latn', { month: 'long', year: 'numeric' });
const capHref = (name: string) => ROUTES.MASTER_SKILL_DETAIL.replace(':skill', encodeURIComponent(name));

/** خريطة الأدلة: شبكة 26 أسبوعاً × 7 أيام، والقيمة عدد الأدلة والأحداث في ذلك اليوم */
function buildMap(dates: string[]) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(today.getTime() - (WEEKS * 7 - 1) * dayMs);
  const counts = new Map<number, number>();
  dates.forEach((d) => {
    const t = new Date(d);
    t.setHours(0, 0, 0, 0);
    const idx = Math.round((t.getTime() - start.getTime()) / dayMs);
    if (idx >= 0 && idx < WEEKS * 7) counts.set(idx, (counts.get(idx) ?? 0) + 1);
  });
  return { cells: Array.from({ length: WEEKS * 7 }, (_, i) => counts.get(i) ?? 0), total: [...counts.values()].reduce((a, b) => a + b, 0) };
}

export function MasterProfilePage() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<MasterProfileData | null>(null);
  const [tab, setTab] = useState<TabId>('caps');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    MasterProfileService.getProfile().then(setProfile);
  }, []);

  if (!profile) {
    return (
      <div className={styles.loading} dir="rtl" aria-busy="true">
        <span className="sk-line" /> <span className="sk-line" />
      </div>
    );
  }

  const { user, capabilities: caps, evidences, timeline, dna } = profile;
  const proven = caps.filter((c) => c.isVerified).length;
  // نفس حساب الرئيسية: القدرات + الفجوة التالية، حتى تتطابق النسبة في الصفحتين
  const total = caps.length + 1;
  const pct = Math.round((proven / total) * 100);
  const pinned = RECEIPTS[0];
  const map = buildMap([...evidences.map((e) => e.createdAt), ...timeline.map((t) => t.date)]);

  const share = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabs = [
    { id: 'caps', label: 'القدرات', count: caps.length },
    { id: 'evidence', label: 'الأدلة', count: evidences.length },
    { id: 'path', label: 'المسار', count: timeline.length },
    { id: 'dna', label: 'البصمة' },
  ];

  return (
    <div className={styles.page} dir="rtl">
      {/* ═══ بطاقة الملف (Skool) ═══ */}
      <aside className={styles.card} aria-label="بطاقة الملف">
        <div className={styles.avatarWrap}>
          {user.avatarUrl ? (
            <img src={user.avatarUrl} alt="" className={styles.avatar} />
          ) : (
            <span className={styles.avatar} style={{ '--hue': hueFor(user.fullName) } as React.CSSProperties} aria-hidden="true">
              {user.fullName.charAt(0)}
            </span>
          )}
          <span className={styles.ratio} aria-label={`مثبتة بنسبة ${pct}%`}>
            <span className="num">{pct}%</span>
          </span>
        </div>
        <h1 className={styles.name}>{user.fullName}</h1>
        <p className={styles.handle} dir="ltr">@{user.username}</p>
        {user.headline && <p className={styles.headline}>{user.headline}</p>}
        {user.bio && <p className={styles.bio}>{user.bio}</p>}

        <dl className={styles.stats}>
          <div><dd className="num">{proven}</dd><dt>قدرات مثبتة</dt></div>
          <div><dd className="num">{evidences.length}</dd><dt>أدلة</dt></div>
          <div><dd className="num">{map.total}</dd><dt>آخر 6 أشهر</dt></div>
        </dl>

        <p className={styles.joined}>
          <CalendarDays size={14} aria-hidden="true" /> على قُدرة منذ {monthYear(user.createdAt)}
        </p>

        <div className={styles.cardActions}>
          <button type="button" className="btn ghost" onClick={share}>
            {copied ? <><Check size={16} aria-hidden="true" /> نُسخ الرابط</> : <><Share2 size={16} aria-hidden="true" /> شارك ملفي</>}
          </button>
          <button type="button" className="btn ghost" onClick={() => navigate('/profile/edit')}>
            <PencilLine size={16} aria-hidden="true" /> عدّل
          </button>
        </div>

        <ul className={styles.links}>
          <li><a href={`https://github.com/${user.username}`} target="_blank" rel="noreferrer"><Link2 size={14} aria-hidden="true" /> <span dir="ltr">github.com/{user.username}</span></a></li>
        </ul>
      </aside>

      <div className={styles.main}>
        {/* ═══ الأطروحة ═══ */}
        <section className={styles.thesis} aria-labelledby="thesis-title">
          <h2 id="thesis-title" className={styles.thesisTitle}>
            <span className="num">{proven}</span> من <span className="num">{total}</span> قدرات عليها دليل
          </h2>
          <ProofStrip
            legend
            label="قدرات الملف: مثبتة ومكتوبة فقط"
            segments={[
              ...caps.map((c) => ({ id: c.id, label: c.name, state: (c.isVerified ? 'proven' : 'claimed') as 'proven' | 'claimed', href: capHref(c.name) })),
              { id: NEXT_GAP.id, label: NEXT_GAP.name, state: 'gap' as const, href: ROUTES.CHALLENGES },
            ]}
          />
        </section>

        {/* ═══ الدليل المثبّت (منشور مثبّت في Skool) ═══ */}
        <Link to={`/evidence/${pinned.id}`} className={styles.pinned}>
          <span className={styles.pinTag}><Pin size={13} aria-hidden="true" /> الدليل المثبّت</span>
          <span className={styles.pinClaim}>«{pinned.claim}»</span>
          <span className={styles.pinMeta}>
            <bdi dir="ltr">{pinned.capability}</bdi> · {pinned.checks.filter((c) => c.ok).length} من {pinned.checks.length} خطوات تحقق
            <span className={styles.pinOpen}>افتح الإيصال <ArrowLeft size={14} aria-hidden="true" /></span>
          </span>
        </Link>

        {/* ═══ خريطة الأدلة ═══ */}
        <section className={styles.mapWrap} aria-labelledby="map-title">
          <div className={styles.mapHead}>
            <h2 id="map-title" className={styles.h3}>خريطة الأدلة</h2>
            <span className={styles.mapNote}><span className="num">{map.total}</span> دليل وحدث في آخر 26 أسبوعاً</span>
          </div>
          <div className={styles.map} role="img" aria-label={`${map.total} دليل وحدث في آخر 26 أسبوعاً`}>
            {map.cells.map((v, i) => (
              <i key={i} data-l={Math.min(v, 3)} style={{ '--i': Math.floor(i / 7) } as React.CSSProperties} />
            ))}
          </div>
          <p className={styles.mapLegend} aria-hidden="true">
            أقل <i data-l="0" /><i data-l="1" /><i data-l="2" /><i data-l="3" /> أكثر
          </p>
        </section>

        {/* ═══ التبويبات ═══ */}
        <Tabs items={tabs} value={tab} onChange={(id) => setTab(id as TabId)} label="أقسام الملف" idPrefix="me" />

        {tab === 'caps' && (
          <ul className={styles.caps} {...tabPanelProps('caps', 'me')}>
            {caps.map((c) => (
              <li key={c.id}>
                <Link to={capHref(c.name)} className={styles.capRow}>
                  <span className={styles.capName}>
                    <b dir="ltr">{c.name}</b>
                    <small>{c.category} · {displayLabel(c.level)}</small>
                  </span>
                  <span className={styles.capBar} aria-hidden="true">
                    <i data-state={c.isVerified ? 'proven' : 'claimed'} style={{ width: `${c.strength}%` }} />
                  </span>
                  <span className={`${styles.capPct} num`}>{c.strength}%</span>
                  <span className={styles.capEv}><span className="num">{c.evidenceCount}</span> أدلة</span>
                  <span className={styles.stamp} data-state={c.isVerified ? 'proven' : 'claimed'}>
                    {c.isVerified ? 'مثبت' : 'مكتوب فقط'}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {tab === 'evidence' && (
          <ul className={styles.receipts} {...tabPanelProps('evidence', 'me')}>
            {evidences.map((e) => {
              const Icon = TYPE_ICON[e.type];
              return (
                <li key={e.id} className={styles.receipt}>
                  <span className={styles.rIcon} aria-hidden="true"><Icon size={18} /></span>
                  <span className={styles.rBody}>
                    <b>{e.title}</b>
                    <small>{TYPE_LABEL[e.type]} · <span className="num">{shortDate(e.createdAt)}</span></small>
                  </span>
                  <span className={styles.rStamp} data-status={e.status}>{STATUS_LABEL[e.status]}</span>
                </li>
              );
            })}
          </ul>
        )}

        {tab === 'path' && (
          <ol className={styles.path} {...tabPanelProps('path', 'me')}>
            {timeline.map((t) => (
              <li key={t.id}>
                <span className={styles.pathDate}>{shortDate(t.date)}</span>
                <span className={styles.pathBody}>
                  <b>{t.title}</b>
                  <small>{t.description}</small>
                  <span className={styles.pathCaps}>
                    {t.capabilityNames.map((n) => <bdi key={n} dir="ltr">{n}</bdi>)}
                  </span>
                </span>
                <span className={styles.pathGain}>+<span className="num">{t.impactScore}</span>%</span>
              </li>
            ))}
          </ol>
        )}

        {tab === 'dna' && (
          <ul className={styles.dna} {...tabPanelProps('dna', 'me')}>
            {dna.map((d) => (
              <li key={d.dimension}>
                <div className={styles.dnaTop}>
                  <b>{d.dimension}</b>
                  <span className="num">{d.score}%</span>
                </div>
                <span className={styles.capBar} aria-hidden="true"><i data-state="proven" style={{ width: `${d.score}%` }} /></span>
                <small>{d.description}</small>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default MasterProfilePage;
