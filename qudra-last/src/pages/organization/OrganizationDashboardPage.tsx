/**
 * OrganizationDashboardPage: «ملف الشركة» (UIUX 2026-11-14، صفحات الشركة 4).
 *
 * صفحة الجهة كما يراها المهندسون (صفحة الشركة في LinkedIn + صفحة About في Skool)، مع شريط للمالك.
 * أهم رقم فيها: كم دليلاً صنعه العمل مع الجهة لأشخاص حقيقيين.
 * كانت «لوحة تحكم الشركة»: 4 صناديق أرقام تكرر الرئيسية.
 */
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, BadgeCheck, Clock, Coins, FileSearch, MapPin, PencilLine, ShieldCheck, Users } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { useRole } from '../../contexts/useRole';
import { CountUp } from '../../components/ui/CountUp';
import { hueFor } from '../../components/domain/problemDemo';
import { OPPORTUNITIES } from '../opportunities/opportunitiesDemo';
import { ACTIVE } from '../workspace/projectsDemo';
import styles from './OrganizationDashboardPage.module.css';

const ORG = {
  name: 'شركة المنارة التقنية',
  tagline: 'نبني منصات تعليمية يعتمد عليها مئات آلاف الطلاب.',
  about: 'نعمل مع الجامعات والمدارس على أنظمة التسجيل والجداول والتنبيهات. فريقنا صغير، ونستعين بمهندسين مستقلين حين تظهر مشكلة تحتاج قدرة لا نملكها. لا نسأل عن الشهادات ولا سنوات الخبرة، نسأل عن الدليل.',
  city: 'رام الله',
  size: '11 إلى 50 موظفاً',
  impact: [
    { value: 5, label: 'مشكلات طرحناها' },
    { value: 3, label: 'فرق كوّنّاها' },
    { value: 9, label: 'أدلة صنعها العمل معنا', hero: true },
  ],
  promises: [
    { icon: FileSearch, title: 'نطلب دليلاً لا سيرة', body: 'نرتّب المرشحين بما أثبتوه، ونقرأ الإيصال قبل أي مقابلة.' },
    { icon: Coins, title: 'تحدياتنا مدفوعة', body: 'كل تحدٍّ نطلبه له مقابل، وينتهي بدليل في ملفك نجحت أم لا.' },
    { icon: Clock, title: 'نرد خلال 5 أيام', body: 'على كل تقديم، حتى حين يكون الجواب «ليس الآن».' },
  ],
};

export function OrganizationDashboardPage() {
  const navigate = useNavigate();
  const { role } = useRole();
  const isOwner = role === 'c';
  const open = OPPORTUNITIES.filter((o) => o.company === ORG.name);

  return (
    <div className={styles.page} dir="rtl">
      {isOwner && (
        <div className={styles.ownerBar}>
          <span>هذه صفحتك كما يراها المهندسون.</span>
          <span className={styles.ownerLinks}>
            <button type="button" onClick={() => navigate(ROUTES.ORG_PROFILE)}><PencilLine size={14} aria-hidden="true" /> عدّل الصفحة</button>
            <button type="button" onClick={() => navigate(ROUTES.ORG_MEMBERS)}><Users size={14} aria-hidden="true" /> الأعضاء</button>
            <button type="button" onClick={() => navigate(ROUTES.ORG_VERIFICATION)}><ShieldCheck size={14} aria-hidden="true" /> التوثيق</button>
          </span>
        </div>
      )}

      {/* ═══ الرأس ═══ */}
      <header className={styles.head}>
        <div className={styles.cover} aria-hidden="true" />
        <div className={styles.identity}>
          <span className={styles.logo} aria-hidden="true">م</span>
          <div className={styles.idText}>
            <h1 className={styles.name}>
              {ORG.name} <BadgeCheck size={22} className={styles.verified} aria-label="جهة موثّقة" />
            </h1>
            <p className={styles.tagline}>{ORG.tagline}</p>
            <p className={styles.facts}>
              <span><MapPin size={14} aria-hidden="true" /> {ORG.city}</span>
              <span><Users size={14} aria-hidden="true" /> {ORG.size}</span>
            </p>
          </div>
        </div>
      </header>

      {/* ═══ الأثر ═══ */}
      <dl className={styles.impact}>
        {ORG.impact.map((m) => (
          <div key={m.label} data-hero={m.hero ? '' : undefined}>
            <dd><CountUp value={m.value} /></dd>
            <dt>{m.label}</dt>
          </div>
        ))}
      </dl>

      <div className={styles.grid}>
        <div className={styles.main}>
          <section className={styles.section} aria-labelledby="about-title">
            <h2 id="about-title" className={styles.h2}>عن الشركة</h2>
            <p className={styles.about}>{ORG.about}</p>
          </section>

          <section className={styles.section} aria-labelledby="hire-title">
            <h2 id="hire-title" className={styles.h2}>كيف نوظّف</h2>
            <ul className={styles.promises}>
              {ORG.promises.map(({ icon: Icon, title, body }) => (
                <li key={title}>
                  <span className={styles.pIcon} aria-hidden="true"><Icon size={18} /></span>
                  <b>{title}</b>
                  <p>{body}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section} aria-labelledby="open-title">
            <h2 id="open-title" className={styles.h2}>مشكلات مفتوحة الآن</h2>
            <ul className={styles.open}>
              {open.map((o) => (
                <li key={o.id}>
                  <Link to={`/opportunities/m17/${o.id}`} className={styles.openRow}>
                    <span className={styles.openText}>
                      <b>{o.title}</b>
                      <small>{o.term} · {o.reward} · {o.deadline}</small>
                    </span>
                    <span className={styles.openCaps}>
                      {o.caps.slice(0, 3).map((c) => <bdi key={c.name} dir="ltr">{c.name}</bdi>)}
                    </span>
                    <ArrowLeft size={16} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className={styles.side}>
          <section className={styles.sideCard} aria-labelledby="now-title">
            <h2 id="now-title" className={styles.h3}>يعمل معنا الآن</h2>
            <p className={styles.sideNote}>على «{ACTIVE.title}». حين نقبل التسليم يحصل كل واحد على أدلة في ملفه.</p>
            <ul className={styles.people}>
              {ACTIVE.team.map((t) => (
                <li key={t.name}>
                  <span className={styles.av} style={{ '--hue': hueFor(t.name) } as React.CSSProperties} aria-hidden="true">{t.name.charAt(0)}</span>
                  <span className={styles.personText}>
                    <b>{t.name}</b>
                    <small>سيكسب: {t.earns.map((e) => <bdi key={e} dir="ltr">{e}</bdi>)}</small>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}

export default OrganizationDashboardPage;
