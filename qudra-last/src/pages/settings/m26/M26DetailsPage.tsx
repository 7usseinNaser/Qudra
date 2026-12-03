import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, CreditCard } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { PageHeader } from '../../../components/patterns/PageHeader';
import k from '../../../components/patterns/PageKit.module.css';
import styles from './M26DetailsPage.module.css';

interface Plan {
  id: string;
  name: string;
  who: string;
  monthly: number | null;
  yearly: number | null;
  points: string[];
}

const PLANS: Plan[] = [
  {
    id: 'free',
    name: 'مجانية',
    who: 'لتجربة قُدرة على مشكلة واحدة',
    monthly: 0,
    yearly: 0,
    points: ['5 مشكلات في الشهر', '10 مرشحين محفوظين', 'عضو واحد'],
  },
  {
    id: 'pro',
    name: 'الاحترافية',
    who: 'لفريق صغير يوظّف باستمرار',
    monthly: 99,
    yearly: 79,
    points: ['مشكلات بلا حد', 'مرشحون محفوظون بلا حد', '5 أعضاء'],
  },
  {
    id: 'team',
    name: 'فريق العمل',
    who: 'لشركة فيها أكثر من فريق توظيف',
    monthly: 299,
    yearly: 249,
    points: ['كل ما في الاحترافية', 'تحديات خاصة بشركتك', '25 عضواً'],
  },
  {
    id: 'enterprise',
    name: 'المؤسسية',
    who: 'لمتطلبات أمن ونشر خاصة',
    monthly: null,
    yearly: null,
    points: ['أعضاء بلا حد', 'دخول موحّد SSO', 'نشر خاص'],
  },
];

const CURRENT = 'pro';

const USAGE = [
  { label: 'مشكلات هذا الشهر', used: 3, limit: null as number | null },
  { label: 'أعضاء الفريق', used: 4, limit: 5 },
  { label: 'مرشحون محفوظون', used: 12, limit: null as number | null },
];

const INVOICES = [
  { id: '2026-001247', date: '15 يناير 2026', what: 'الخطة الاحترافية (سنوي)', amount: '948 ر.س' },
  { id: '2025-001102', date: '15 يناير 2025', what: 'الخطة المجانية', amount: '0 ر.س' },
];

export function M26DetailsPage() {
  const navigate = useNavigate();
  const [cycle, setCycle] = useState<'monthly' | 'yearly'>('yearly');
  const price = (p: Plan) => (cycle === 'monthly' ? p.monthly : p.yearly);

  return (
    <main id="main" className={k.page} dir="rtl" tabIndex={-1}>
      <PageHeader
        eyebrow="الاشتراكات"
        title="الفوترة وتفاصيل الباقة"
        description="تفاصيل خطتك النشطة، استهلاك الموارد المتاحة، ومقارنة الباقات وسجل الفواتير."
        back={{ label: 'الإعدادات', onClick: () => navigate(ROUTES.M26_OVERVIEW) }}
      />

      <div className={k.split}>
        <section className={k.strong} aria-labelledby="h-current">
          <span className={k.kicker}>خطتك الحالية</span>
          <h2 id="h-current" className={styles.planNow}>
            الاحترافية <small>تُدفع سنوياً</small>
          </h2>
          <p className={k.rowSub}>
            تتجدّد في 15 يناير 2027 بمبلغ <span className="num" style={{ display: 'inline' }}>948</span> ر.س.
          </p>
          <ul className={styles.usage}>
            {USAGE.map((u) => (
              <li key={u.label}>
                <div className={styles.usageTop}>
                  <span>{u.label}</span>
                  <b>
                    <span className="num" style={{ display: 'inline' }}>{u.used}</span>
                    {u.limit ? (
                      <> من <span className="num" style={{ display: 'inline' }}>{u.limit}</span></>
                    ) : (
                      ' · بلا حد'
                    )}
                  </b>
                </div>
                {u.limit && (
                  <div
                    className={k.meter}
                    data-state={u.used / u.limit >= 0.8 ? 'gap' : undefined}
                    role="img"
                    aria-label={`${u.label}: ${u.used} من ${u.limit}`}
                  >
                    <i style={{ width: `${(u.used / u.limit) * 100}%` }} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>

        <aside className={k.rail} aria-label="طريقة الدفع">
          <div className={k.card}>
            <h2 className={k.h2}>طريقة الدفع</h2>
            <div className={k.row} style={{ padding: 0, border: 0 }}>
              <span className={k.rowIcon} aria-hidden="true"><CreditCard size={18} /></span>
              <div className={k.rowBody}>
                <div className={k.rowTitle}>بطاقة تنتهي بـ <bdi dir="ltr">4242</bdi></div>
                <div className={k.rowMeta}>تنتهي في <bdi dir="ltr">12/2027</bdi></div>
              </div>
            </div>
            <button type="button" className="btn ghost sm" style={{ justifySelf: 'start' }}>
              تحديث البطاقة
            </button>
          </div>
        </aside>
      </div>

      <section className={k.main} aria-labelledby="h-plans">
        <div className={k.cardHead}>
          <h2 id="h-plans" className={k.h2}>كل الخطط المتاحة</h2>
          <div className={k.chips} role="group" aria-label="دورة الدفع">
            <button
              type="button"
              className={k.chip}
              aria-pressed={cycle === 'monthly'}
              onClick={() => setCycle('monthly')}
            >
              شهري
            </button>
            <button
              type="button"
              className={k.chip}
              aria-pressed={cycle === 'yearly'}
              onClick={() => setCycle('yearly')}
            >
              سنوي <span className={k.stamp} data-state="proven">أوفر 20%</span>
            </button>
          </div>
        </div>
        <div className={styles.plans}>
          {PLANS.map((p) => {
            const amount = price(p);
            const mine = p.id === CURRENT;
            const isUpgrade = p.id === 'team';

            return (
              <article key={p.id} className={styles.plan} data-current={mine || undefined}>
                <div>
                  <h3 className={styles.planName}>
                    {p.name} {mine && <span className={k.stamp} data-state="proven">خطتك</span>}
                  </h3>
                  <p className={k.muted}>{p.who}</p>
                </div>
                <p className={styles.price}>
                  {amount === null ? (
                    'حسب الاتفاق'
                  ) : amount === 0 ? (
                    'مجاناً'
                  ) : (
                    <>
                      <span className="num" style={{ display: 'inline' }}>{amount}</span> <small>ر.س في الشهر</small>
                    </>
                  )}
                </p>
                <ul className={styles.points}>
                  {p.points.map((pt) => (
                    <li key={pt}><Check size={14} strokeWidth={3} aria-hidden="true" /> {pt}</li>
                  ))}
                </ul>
                {mine ? (
                  <button type="button" className="btn ghost sm" disabled>
                    خطتك الحالية
                  </button>
                ) : isUpgrade ? (
                  <button type="button" className="btn sm">
                    ترقية الخطة
                  </button>
                ) : (
                  <button type="button" className="btn ghost sm">
                    {amount === null ? 'تواصل معنا' : 'انتقل إليها'}
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className={k.card} aria-labelledby="h-inv">
        <h2 id="h-inv" className={k.h2}>الفواتير</h2>
        <ul className={k.list}>
          {INVOICES.map((inv) => (
            <li key={inv.id} className={k.row}>
              <div className={k.rowBody}>
                <div className={k.rowTitle}>{inv.what}</div>
                <div className={k.rowMeta}>{inv.date} · رقم الفاتورة <bdi dir="ltr">{inv.id}</bdi></div>
              </div>
              <div className={k.rowEnd}>
                <b className="num">{inv.amount}</b>
                <button type="button" className={k.link}>تحميل PDF</button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default M26DetailsPage;
