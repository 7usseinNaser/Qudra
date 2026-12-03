/**
 * OrganizationMembersPage: «أعضاء الشركة» (UIUX 2026-11-16).
 * قائمة أعضاء بأدوار عربية واضحة + دعوة عضو بثلاث مراحل (كتابة ← تأكيد ← 10 ثوانٍ للتراجع)،
 * لأن الدعوة تصل إلى شخص آخر (قاعدة D1). عرض فقط: الحالة محلية حتى يربطها فريق الفرونت
 * (استدعاء الـ API بعد انتهاء مهلة التراجع).
 */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MailPlus, ShieldCheck, Undo2 } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { hueFor } from '../../components/domain/problemDemo';
import k from '../../components/patterns/PageKit.module.css';

type Role = 'owner' | 'admin' | 'member';
interface Member { name: string; email: string; role: Role; status: 'active' | 'invited' }

const ROLE: Record<Role, { label: string; can: string }> = {
  owner: { label: 'المالك', can: 'كل شيء، ومنه حذف الشركة' },
  admin: { label: 'مدير', can: 'ينشر المشكلات ويدعو المرشحين والأعضاء' },
  member: { label: 'عضو', can: 'يرى المشكلات والمرشحين ويعلّق' },
};

const INITIAL: Member[] = [
  { name: 'نورة العبدالله', email: 'noura@almanara.tech', role: 'owner', status: 'active' },
  { name: 'فهد السبيعي', email: 'fahad@almanara.tech', role: 'admin', status: 'active' },
  { name: 'هند الزهراني', email: 'hind@almanara.tech', role: 'member', status: 'active' },
  { name: 'تركي المالكي', email: 'turki@almanara.tech', role: 'member', status: 'invited' },
];

const UNDO_SECONDS = 10;

export function OrganizationMembersPage() {
  const [members, setMembers] = useState(INITIAL);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<Role>('member');
  const [phase, setPhase] = useState<'idle' | 'confirm' | 'undo'>('idle');
  const [left, setLeft] = useState(UNDO_SECONDS);
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  // مهلة التراجع: بعد انتهائها تُحتسب الدعوة مرسلة (هنا يُستدعى الـ API عند الربط)
  useEffect(() => {
    if (phase !== 'undo') return;
    if (left <= 0) {
      setMembers(m => [...m, { name: email.trim().split('@')[0], email: email.trim(), role, status: 'invited' }]);
      setEmail('');
      setPhase('idle');
      return;
    }
    const t = setTimeout(() => setLeft(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, left, email, role]);

  return (
    <div className={k.page} dir="rtl">
      <header className={k.head}>
        <Link to={ROUTES.ORG_DASHBOARD} className={k.back}><ArrowRight size={15} aria-hidden="true" /> ملف الشركة</Link>
        <div className={k.headText}>
          <h1 className={k.title}>أعضاء الشركة</h1>
          <p className={k.lead}>من يستطيع نشر المشكلات ودعوة المرشحين باسم شركة المنارة التقنية.</p>
        </div>
      </header>

      <div className={k.split}>
        <section className={k.card} aria-labelledby="h-members">
          <div className={k.cardHead}>
            <h2 id="h-members" className={k.h2}>الأعضاء</h2>
            <span className={k.muted}><span className="num" style={{ display: 'inline' }}>{members.length}</span> أعضاء</span>
          </div>
          <ul className={k.list}>
            {members.map(m => (
              <li key={m.email} className={k.row}>
                <span className={k.avatar} style={{ background: hueFor(m.name) }} aria-hidden="true">{m.name[0]}</span>
                <div className={k.rowBody}>
                  <div className={k.rowTitle}>
                    {m.name}
                    {m.status === 'invited' && <span className={k.stamp} data-state="claimed">دعوة لم تُقبل بعد</span>}
                  </div>
                  <div className={k.rowMeta}><bdi dir="ltr">{m.email}</bdi></div>
                </div>
                <div className={k.rowEnd}>
                  <span className={k.stamp} data-state={m.role === 'owner' ? 'proven' : 'neutral'}>
                    {m.role === 'owner' && <ShieldCheck size={12} aria-hidden="true" />} {ROLE[m.role].label}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <aside className={k.rail} aria-label="دعوة عضو والأدوار">
          <form className={k.card} onSubmit={(e) => { e.preventDefault(); if (valid) setPhase('confirm'); }}>
            <h2 className={k.h2}>ادعُ عضواً</h2>
            {phase === 'idle' && (
              <>
                <div className={k.field}>
                  <label htmlFor="inv-email" className={k.label}>البريد المهني</label>
                  <input id="inv-email" type="email" dir="ltr" className={k.input} value={email} onChange={e => setEmail(e.target.value)} placeholder="name@almanara.tech" />
                </div>
                <div className={k.field}>
                  <span className={k.label} id="inv-role">الدور</span>
                  <div className={k.chips} role="group" aria-labelledby="inv-role">
                    {(['member', 'admin'] as Role[]).map(r => (
                      <button key={r} type="button" className={k.chip} aria-pressed={role === r} onClick={() => setRole(r)}>{ROLE[r].label}</button>
                    ))}
                  </div>
                  <span className={k.hint}>{ROLE[role].can}.</span>
                </div>
                <button type="submit" className="btn" disabled={!valid}><MailPlus size={16} aria-hidden="true" /> راجع الدعوة</button>
              </>
            )}
            {phase === 'confirm' && (
              <>
                <p className={k.note}>ستصل دعوة إلى <bdi dir="ltr" style={{ fontWeight: 700 }}>{email.trim()}</bdi> للانضمام بدور «{ROLE[role].label}».</p>
                <div className={k.actions}>
                  <button type="button" className="btn" onClick={() => { setLeft(UNDO_SECONDS); setPhase('undo'); }}>أرسل الدعوة</button>
                  <button type="button" className="btn ghost" onClick={() => setPhase('idle')}>عدّل</button>
                </div>
              </>
            )}
            {phase === 'undo' && (
              <div className={k.note} data-state="proven" role="status">
                <span style={{ flex: 1 }}>تُرسل الدعوة خلال <span className="num" style={{ display: 'inline' }}>{left}</span> ثوانٍ.</span>
                <button type="button" className={k.link} onClick={() => setPhase('idle')}><Undo2 size={14} aria-hidden="true" /> تراجع</button>
              </div>
            )}
          </form>

          <div className={k.card}>
            <h2 className={k.h2}>ماذا يستطيع كل دور؟</h2>
            <ul className={k.kv}>
              {(Object.keys(ROLE) as Role[]).map(r => (
                <li key={r}><span>{ROLE[r].label}</span><span>{ROLE[r].can}</span></li>
              ))}
            </ul>
            <Link to={ROUTES.ORG_ROLES} className={k.link}>تفاصيل الصلاحيات</Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default OrganizationMembersPage;
