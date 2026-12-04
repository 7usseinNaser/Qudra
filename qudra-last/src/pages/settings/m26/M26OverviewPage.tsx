import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, CreditCard, Download, Moon, Sun, Zap } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { useTheme } from '../../../contexts/useTheme';
import { PageHeader } from '../../../components/patterns/PageHeader';
import k from '../../../components/patterns/PageKit.module.css';
import styles from './M26OverviewPage.module.css';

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
    who: 'لتجربة قُدرة ومطابقة أول مشكلة',
    monthly: 0,
    yearly: 0,
    points: ['5 مشكلات شهرياً', '10 مرشحين محفوظين', 'عضو فريق واحد'],
  },
  {
    id: 'pro',
    name: 'الاحترافية',
    who: 'للفرق الصغيرة والمتوسطة التي توظف باستمرار',
    monthly: 99,
    yearly: 79,
    points: ['مشكلات بلا حد', 'مرشحون محفوظون بلا حد', '5 أعضاء في الفريق'],
  },
  {
    id: 'team',
    name: 'فريق العمل',
    who: 'للشركات التي تمتلك مسارات توظيف متعددة',
    monthly: 299,
    yearly: 249,
    points: ['كل مزايا الاحترافية', 'تحديات برمجية خاصة بشركتك', '25 عضواً في الفريق'],
  },
  {
    id: 'enterprise',
    name: 'المؤسسية',
    who: 'لمتطلبات الأمان والتكامل المتقدم',
    monthly: null,
    yearly: null,
    points: ['أعضاء غير محدودين', 'دخول موحّد SSO', 'دعم وخوادم خاصة'],
  },
];

const CURRENT_PLAN_ID = 'pro';

const USAGE = [
  { label: 'مشكلات هذا الشهر', used: 3, limit: null as number | null },
  { label: 'أعضاء الفريق', used: 4, limit: 5 },
  { label: 'المرشحون المحفوظون', used: 12, limit: null as number | null },
];

const INVOICES = [
  { id: '2026-001247', date: '15 يناير 2026', what: 'الخطة الاحترافية (اشتراك سنوي)', amount: '948 ر.س' },
  { id: '2025-001102', date: '15 يناير 2025', what: 'الخطة المجانية', amount: '0 ر.س' },
];

const OTHER_SECTIONS = [
  { label: 'الملف الشخصي', desc: 'الاسم، النبذة، ومعلومات التواصل', link: ROUTES.PROFILE_EDIT },
  { label: 'الخصوصية وإدارة البيانات', desc: 'أذونات البيانات ومن يرى ملفك', link: ROUTES.M25_OVERVIEW },
  { label: 'الحسابات المتصلة', desc: 'ربط مصادر الأدلة مثل GitHub', link: ROUTES.CONNECTED_ACCOUNTS },
  { label: 'الإشعارات', desc: 'تفضيلات التنبيهات والرسائل', link: ROUTES.NOTIFICATIONS },
];

export function M26OverviewPage() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [cycle, setCycle] = useState<'monthly' | 'yearly'>('yearly');

  const price = (p: Plan) => (cycle === 'monthly' ? p.monthly : p.yearly);

  return (
    <main id="main" className={k.page} dir="rtl" tabIndex={-1}>
      <PageHeader
        eyebrow="لوحة التحكم"
        title="الاشتراك والفوترة"
        description="إدارة خطتك الحالية، متابعة استخدام الموارد، ومقارنة الباقات وسجل الفواتير."
        back={{ label: 'الإعدادات', onClick: () => navigate(ROUTES.SETTINGS) }}
      />

      {/* ═══ 1. الخطة الحالية والاستخدام أولاً (Plan and usage first) ═══ */}
      <div className={k.split}>
        <section className={k.strong} aria-labelledby="h-current-plan">
          <span className={k.kicker} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Zap size={14} aria-hidden="true" /> خطتك النشطة حالياً
          </span>
          <h2 id="h-current-plan" className={k.h2} style={{ fontSize: 'var(--t-h2)' }}>
            الخطة الاحترافية <small style={{ fontSize: 'var(--t-small)', fontWeight: 600, color: 'var(--ink-2)' }}>اشتراك سنوي</small>
          </h2>
          <p className={k.rowSub}>
            تتجدد تلقائياً في 15 يناير 2027 بمبلغ <span className="num" style={{ display: 'inline' }}>948</span> ر.س.
          </p>

          <ul className={styles.usageList}>
            {USAGE.map((u) => (
              <li key={u.label} style={{ display: 'grid', gap: 6 }}>
                <div className={styles.usageTop}>
                  <span>{u.label}</span>
                  <strong>
                    <span className="num" style={{ display: 'inline' }}>{u.used}</span>
                    {u.limit ? (
                      <> من <span className="num" style={{ display: 'inline' }}>{u.limit}</span></>
                    ) : (
                      ' · غير محدود'
                    )}
                  </strong>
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

        <aside className={k.rail} aria-label="طريقة الدفع ومعلومات الحساب">
          <div className={k.card}>
            <h2 className={k.h2}>طريقة الدفع</h2>
            <div className={k.row} style={{ padding: 0, border: 0 }}>
              <span className={k.rowIcon} aria-hidden="true">
                <CreditCard size={18} />
              </span>
              <div className={k.rowBody}>
                <div className={k.rowTitle}>بطاقة ائتمان تنتهي بـ <bdi dir="ltr">4242</bdi></div>
                <div className={k.rowMeta}>صالحة حتى <bdi dir="ltr">12/2027</bdi></div>
              </div>
            </div>
            <button type="button" className="btn ghost sm" style={{ justifySelf: 'start' }}>
              تحديث بيانات الدفع
            </button>
          </div>

          <div className={k.card}>
            <h2 className={k.h2}>المظهر السريع</h2>
            <div style={{ display: 'flex', gap: 'var(--s-2)' }}>
              <button
                type="button"
                className="btn ghost sm"
                onClick={toggleTheme}
                aria-label={`تغيير المظهر إلى ${theme === 'dark' ? 'فاتح' : 'داكن'}`}
              >
                {theme === 'dark' ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
                المظهر: {theme === 'dark' ? 'داكن' : 'فاتح'}
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* ═══ 2. مقارنة الخطط والترقية (Then plans) ═══ */}
      <section className={k.main} aria-labelledby="h-all-plans">
        <div className={k.cardHead}>
          <div>
            <h2 id="h-all-plans" className={k.h2}>مقارنة الخطط</h2>
            <p className={k.sub}>اختر الباقة المناسبة لاحتياجات فريقك ومعدل التوظيف.</p>
          </div>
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
              سنوي <span className={k.stamp} data-state="proven">وفر 20%</span>
            </button>
          </div>
        </div>

        <div className={styles.plansGrid}>
          {PLANS.map((p) => {
            const amount = price(p);
            const isCurrent = p.id === CURRENT_PLAN_ID;
            const isUpgradeCandidate = p.id === 'team';

            return (
              <article
                key={p.id}
                className={styles.planCard}
                data-current={isCurrent || undefined}
              >
                <div className={styles.planHead}>
                  <div className={styles.planName}>
                    <span>{p.name}</span>
                    {isCurrent && <span className={k.stamp} data-state="proven">خطتك</span>}
                  </div>
                  <p className={k.muted} style={{ margin: 0, fontSize: 'var(--t-small)' }}>{p.who}</p>
                  <p className={styles.planPrice}>
                    {amount === null ? (
                      'حسب الاتفاق'
                    ) : amount === 0 ? (
                      'مجاناً'
                    ) : (
                      <>
                        <span className="num" style={{ display: 'inline' }}>{amount}</span>
                        <small>ر.س / شهر</small>
                      </>
                    )}
                  </p>
                </div>

                <ul className={styles.pointsList}>
                  {p.points.map((pt) => (
                    <li key={pt}>
                      <Check size={14} strokeWidth={3} aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ marginTop: 'var(--s-2)' }}>
                  {isCurrent ? (
                    <button type="button" className="btn ghost sm" disabled style={{ width: '100%' }}>
                      خطتك الحالية
                    </button>
                  ) : isUpgradeCandidate ? (
                    /* الزر الأساسي الوحيد المعبأ على الشاشة */
                    <button type="button" className="btn sm" style={{ width: '100%' }}>
                      ترقية إلى باقة الفريق
                    </button>
                  ) : amount === null ? (
                    <button type="button" className="btn ghost sm" style={{ width: '100%' }}>
                      تواصل مع المبيعات
                    </button>
                  ) : (
                    <button type="button" className="btn ghost sm" style={{ width: '100%' }}>
                      اختيار الخطة
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ═══ 3. الفواتير وسجل الدفع (Then invoices) ═══ */}
      <section className={k.card} aria-labelledby="h-invoices">
        <div className={k.cardHead}>
          <h2 id="h-invoices" className={k.h2}>سجل الفواتير</h2>
          <Link to={ROUTES.M26_RESULTS} className={k.link}>
            تقرير الاستخدام والفوترة <ArrowLeft size={14} aria-hidden="true" />
          </Link>
        </div>
        <ul className={k.list}>
          {INVOICES.map((inv) => (
            <li key={inv.id} className={k.row}>
              <div className={k.rowBody}>
                <div className={k.rowTitle}>{inv.what}</div>
                <div className={k.rowMeta}>
                  {inv.date} · رقم الفاتورة <bdi dir="ltr">{inv.id}</bdi>
                </div>
              </div>
              <div className={k.rowEnd}>
                <strong className="num" style={{ fontSize: 'var(--t-body)' }}>{inv.amount}</strong>
                <button type="button" className={k.link} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Download size={14} aria-hidden="true" />
                  تحميل
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ═══ 4. اتساق مع صفحة الإعدادات العامة (Settings consistency) ═══ */}
      <section className={k.card} aria-labelledby="h-quick-settings">
        <div className={k.cardHead}>
          <div>
            <h2 id="h-quick-settings" className={k.h2}>إعدادات الحساب الأخرى</h2>
            <p className={k.sub}>انتقال سريع للإعدادات المرتبطة بحسابك وهويتك.</p>
          </div>
          <Link to={ROUTES.SETTINGS} className={k.link}>
            كل الإعدادات <ArrowLeft size={14} aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.settingsLinkGrid}>
          {OTHER_SECTIONS.map((sec) => (
            <Link key={sec.label} to={sec.link} className={styles.settingItem}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>{sec.label}</span>
                <span className={styles.settingDesc}>{sec.desc}</span>
              </div>
              <span className={styles.arrow} aria-hidden="true">←</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export default M26OverviewPage;
