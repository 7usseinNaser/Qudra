/**
 * OrganizationVerificationPage: «توثيق الشركة» (UIUX 2026-11-16).
 * ثلاث خطوات واضحة (الطلب ← المراجعة ← موثّقة) + ماذا يعطيك التوثيق.
 * المنطق كما كان: حالة محلية تنتقل من unverified إلى pending عند الإرسال.
 */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Check, Clock } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import k from '../../components/patterns/PageKit.module.css';
import styles from './OrganizationVerificationPage.module.css';

const STEPS = ['إرسال الطلب', 'مراجعة فريق قُدرة', 'شركة موثّقة'];
const BENEFITS = [
  'شارة «جهة موثّقة» بجانب اسم الشركة في كل دعوة.',
  'المرشحون الذين اختاروا «الجهات الموثّقة فقط» يرون مشكلاتك.',
  'دعواتك تظهر أولاً في بريد المرشح.',
];

export function OrganizationVerificationPage() {
  const [status, setStatus] = useState<'unverified' | 'pending' | 'verified'>('unverified');
  const [domain, setDomain] = useState('');
  const [email, setEmail] = useState('');
  const current = status === 'unverified' ? 0 : status === 'pending' ? 1 : 2;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('pending');
  };

  return (
    <div className={k.page} dir="rtl">
      <header className={k.head}>
        <Link to={ROUTES.ORG_DASHBOARD} className={k.back}><ArrowRight size={15} aria-hidden="true" /> ملف الشركة</Link>
        <div className={k.headText}>
          <h1 className={k.title}>توثيق الشركة</h1>
          <p className={k.lead}>التوثيق اختياري، ولا يمنعك من نشر المشكلات. لكنه يزيد ثقة المرشحين بدعواتك.</p>
        </div>
      </header>

      <ol className={styles.steps} aria-label="مراحل التوثيق">
        {STEPS.map((s, i) => (
          <li key={s} data-state={i < current || status === 'verified' ? 'done' : i === current ? 'current' : 'todo'} aria-current={i === current ? 'step' : undefined}>
            <span className={styles.dot} aria-hidden="true">{i < current || status === 'verified' ? <Check size={13} strokeWidth={3} /> : <span className="num">{i + 1}</span>}</span>
            {s}
          </li>
        ))}
      </ol>

      <div className={k.split}>
        <div className={k.main}>
          {status === 'unverified' && (
            <form className={k.card} onSubmit={handleSubmit}>
              <div>
                <h2 className={k.h2}>أثبت أن النطاق لشركتك</h2>
                <p className={k.sub}>نرسل رمزاً إلى بريد على نطاق الشركة. دقيقتان فقط.</p>
              </div>
              <div className={k.cols2}>
                <div className={k.field}>
                  <label htmlFor="org-domain" className={k.label}>نطاق الشركة</label>
                  <input id="org-domain" type="text" dir="ltr" className={k.input} value={domain} onChange={(e) => setDomain(e.target.value)} placeholder="almanara.tech" required />
                </div>
                <div className={k.field}>
                  <label htmlFor="org-email" className={k.label}>بريد على هذا النطاق</label>
                  <input id="org-email" type="email" dir="ltr" className={k.input} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@almanara.tech" required />
                </div>
              </div>
              <div className={k.formFoot}>
                <span className={k.hint} style={{ marginInlineEnd: 'auto' }}>بعد إدخال الرمز، يراجع فريقنا الطلب خلال 2 إلى 3 أيام عمل.</span>
                <button type="submit" className="btn">أرسل طلب التوثيق</button>
              </div>
            </form>
          )}

          {status === 'pending' && (
            <section className={k.card} role="status">
              <span className={k.stamp} data-state="gap" style={{ justifySelf: 'start' }}><Clock size={12} aria-hidden="true" /> قيد المراجعة</span>
              <h2 className={k.h2}>وصلنا طلبك</h2>
              <p className={k.text}>نراجعه خلال 2 إلى 3 أيام عمل، ويصلك إشعار بالنتيجة. تستطيع في هذه الأثناء نشر المشكلات ودعوة المرشحين كالعادة.</p>
              <div className={k.actions}>
                <Link to={ROUTES.COMPANY_HOME} className="btn ghost">العودة إلى الرئيسية</Link>
              </div>
            </section>
          )}

          {status === 'verified' && (
            <section className={k.card} role="status">
              <span className={k.stamp} data-state="proven" style={{ justifySelf: 'start' }}><BadgeCheck size={12} aria-hidden="true" /> جهة موثّقة</span>
              <h2 className={k.h2}>شركتك موثّقة</h2>
              <p className={k.text}>الشارة تظهر الآن بجانب اسم الشركة في كل دعوة ومشكلة.</p>
            </section>
          )}
        </div>

        <aside className={k.rail} aria-label="فوائد التوثيق">
          <div className={k.strong}>
            <span className={k.kicker} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><BadgeCheck size={15} aria-hidden="true" /> ماذا يعطيك التوثيق؟</span>
            <ul className={k.list} style={{ gap: 'var(--s-3)' }}>
              {BENEFITS.map(b => (
                <li key={b} style={{ display: 'flex', gap: 'var(--s-3)', color: 'var(--ink-2)', fontSize: 'var(--t-small)', lineHeight: 1.7 }}>
                  <Check size={15} strokeWidth={3} style={{ flexShrink: 0, marginTop: 4, color: 'var(--proof-text)' }} aria-hidden="true" /> {b}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default OrganizationVerificationPage;
