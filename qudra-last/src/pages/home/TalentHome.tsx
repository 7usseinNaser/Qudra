/**
 * TalentHome: رئيسية الفرد (UIUX 2026-11-13، اتجاه «شريط الإثبات»).
 *
 * الأطروحة في الأعلى بدل بطاقات الأرقام: جملة واحدة + شريط إثبات لكل القدرات.
 * ثم عمودان: (الخطوة التالية + سجل القدرات) و(سجل الأدلة كإيصالات).
 * عرض فقط: البيانات من MasterProfileService، والفجوة التالية ثابتة توضيحية كما كانت.
 */
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Briefcase,
  FileText,
  FolderGit2,
  IdCard,
  Mic,
  Swords,
  type LucideIcon,
} from 'lucide-react'
import { ROUTES } from '../../constants/routes'
import { displayLabel } from '../../constants/labels'
import type { EvidenceStatus, EvidenceType, MasterProfileData } from '../../services/types'
import { ProofStrip, type ProofSegment } from '../../components/domain/ProofStrip'
import { NEXT_GAP } from '../../components/domain/problemDemo'
import styles from './TalentHome.module.css'

const TYPE_ICON: Record<EvidenceType, LucideIcon> = {
  GITHUB_REPO: FolderGit2,
  PROJECT: Briefcase,
  CHALLENGE: Swords,
  ORAL_ASSESSMENT: Mic,
  FILE_UPLOAD: FileText,
}
const TYPE_LABEL: Record<EvidenceType, string> = {
  GITHUB_REPO: 'مستودع',
  PROJECT: 'مشروع',
  CHALLENGE: 'تحدٍّ عملي',
  ORAL_ASSESSMENT: 'تقييم شفهي',
  FILE_UPLOAD: 'ملف',
}
const STATUS_LABEL: Record<EvidenceStatus, string> = {
  VERIFIED: 'موثّق',
  PENDING: 'قيد المراجعة',
  CLAIMED: 'بلا دليل بعد',
  REJECTED: 'لم يُقبل',
}

const capHref = (name: string) => ROUTES.MASTER_SKILL_DETAIL.replace(':skill', encodeURIComponent(name))
const shortDate = (iso: string) =>
  new Date(iso).toLocaleDateString('ar-u-nu-latn', { day: 'numeric', month: 'short' })

export function TalentHome({ profile }: { profile: MasterProfileData }) {
  const navigate = useNavigate()
  const caps = profile.capabilities
  const firstName = profile.user.fullName.split(' ')[0]

  const capSegments: ProofSegment[] = caps.map((c) => ({
    id: c.id,
    label: c.name,
    state: c.isVerified ? 'proven' : 'claimed',
    href: capHref(c.name),
  }))
  const gapSegment: ProofSegment = { id: NEXT_GAP.id, label: NEXT_GAP.name, state: 'gap' }
  const now = [...capSegments, gapSegment]
  const after = [...capSegments, { ...gapSegment, state: 'proven' as const }]

  const proven = capSegments.filter((s) => s.state === 'proven').length
  const pct = Math.round((proven / now.length) * 100)

  const receipts = [...profile.evidences]
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    .slice(0, 5)

  return (
    <div className={styles.page} dir="rtl">
      {/* ═══ الأطروحة: نسبة الإثبات + الشريط ═══ */}
      <header className={styles.thesis}>
        <div className={styles.thesisTop}>
          <div>
            <p className={styles.hello}>أهلاً {firstName}</p>
            <h1 className={styles.title}>
              ملفك مثبت بنسبة <span className={`${styles.pct} num`}>{pct}%</span>
            </h1>
            <p className={styles.sub}>كل قطعة في الشريط قدرة من قدراتك. اضغط أي قطعة لترى دليلها.</p>
          </div>
          <button type="button" className="btn ghost" onClick={() => navigate('/profile/passport')}>
            <IdCard size={16} aria-hidden="true" /> جواز القدرات
          </button>
        </div>
        <ProofStrip segments={now} legend label="تركيبة قدراتك: مثبت، ومكتوب فقط، وفجوة" />
      </header>

      <div className={styles.grid}>
        <div className={styles.main}>
          {/* ═══ الخطوة التالية: الأثر مرئي (الآن ← بعد) ═══ */}
          <section className={styles.next} aria-labelledby="next-title">
            <span className={styles.kicker}>خطوتك التالية</span>
            <h2 id="next-title" className={styles.nextTitle}>
              أغلق فجوة <span dir="ltr">{NEXT_GAP.name}</span>
            </h2>
            <p className={styles.nextBody}>
              حلّ تحدي «<span dir="ltr">{NEXT_GAP.challenge}</span>». هذه أكبر فجوة بينك وبين الفرص المطابقة لك.
            </p>

            <div className={styles.compare}>
              <div className={styles.compareRow}>
                <span className={styles.compareLabel}>الآن</span>
                <ProofStrip size="sm" segments={now} label="ملفك الآن" />
              </div>
              <div className={styles.compareRow}>
                <span className={styles.compareLabel}>بعد التحدي</span>
                <ProofStrip size="sm" segments={after} label="ملفك بعد إغلاق الفجوة" />
                <span className={`${styles.gain} num`}>+{NEXT_GAP.gain}%</span>
              </div>
            </div>

            <button className="btn" onClick={() => navigate(ROUTES.CHALLENGES)}>
              ابدأ التحدي <ArrowLeft size={16} aria-hidden="true" />
            </button>
          </section>

          {/* ═══ سجل القدرات: صفوف بدل بطاقات ═══ */}
          <section aria-labelledby="caps-title">
            <div className={styles.secHead}>
              <h2 id="caps-title" className={styles.secTitle}>قدراتك</h2>
              <button type="button" className={styles.more} onClick={() => navigate(ROUTES.MASTER_PROFILE)}>
                افتح ملفي <ArrowLeft size={14} aria-hidden="true" />
              </button>
            </div>
            <ul className={styles.caps}>
              {caps.map((c, i) => (
                <li key={c.id} style={{ '--i': i } as React.CSSProperties}>
                  <button type="button" className={styles.capRow} onClick={() => navigate(capHref(c.name))}>
                    <span className={styles.capName}>
                      <b dir="ltr">{c.name}</b>
                      <small>{c.category} · {displayLabel(c.level)}</small>
                    </span>
                    <span className={styles.capBar} aria-hidden="true">
                      <i data-state={c.isVerified ? 'proven' : 'claimed'} style={{ width: `${c.strength}%` }} />
                    </span>
                    <span className={`${styles.capPct} num`}>{c.strength}%</span>
                    <span className={styles.capEv}>
                      <span className="num">{c.evidenceCount}</span> أدلة
                    </span>
                    <span className={styles.stamp} data-state={c.isVerified ? 'proven' : 'claimed'}>
                      {c.isVerified ? 'مثبت' : 'مكتوب فقط'}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* ═══ سجل الأدلة: إيصالات ═══ */}
        <aside className={styles.rail} aria-labelledby="ledger-title">
          <div className={styles.ledger}>
            <div className={styles.secHead}>
              <h2 id="ledger-title" className={styles.secTitle}>سجل أدلتك</h2>
              <span className={`${styles.count} num`}>{profile.evidences.length}</span>
            </div>
            {receipts.length === 0 ? (
              <p className={styles.empty}>لا أدلة بعد. أضف مستودعاً أو مشروعاً ليبدأ سجلك.</p>
            ) : (
              <ol className={styles.receipts}>
                {receipts.map((e) => {
                  const Icon = TYPE_ICON[e.type]
                  return (
                    <li key={e.id} className={styles.receipt}>
                      <span className={styles.rIcon} aria-hidden="true"><Icon size={16} /></span>
                      <span className={styles.rBody}>
                        <b>{e.title}</b>
                        <small>
                          {TYPE_LABEL[e.type]} · <span className="num">{shortDate(e.createdAt)}</span>
                        </small>
                      </span>
                      <span className={styles.rStamp} data-status={e.status}>{STATUS_LABEL[e.status]}</span>
                    </li>
                  )
                })}
              </ol>
            )}
            <button type="button" className={styles.ledgerAdd} onClick={() => navigate('/profile/sources')}>
              أضف مشروعاً جديداً
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}
