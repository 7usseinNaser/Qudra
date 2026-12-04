/**
 * SourceCenterPage: «مصادر الأدلة» (UIUX 2026-11-16).
 * كانت شبكة بطاقات بأربعة «مستويات» وأزرار كثيرة. الآن: قائمة مصادر، لكل مصدر
 * ماذا نأخذ منه وكم يُحسب وإجراء واحد، وعمود جانبي يشرح الوزن.
 * عرض فقط: الحالات تجريبية حتى يربطها فريق الفرونت.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Award, Code2, Info } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { GithubIcon, LinkedinIcon } from '../../../components/ui';
import k from '../../../components/patterns/PageKit.module.css';

type Source = {
  id: string;
  name: string;
  icon: React.ReactNode;
  takes: string;
  weight: number;
  status: string;
  connected: boolean;
  action: { label: string; to: string };
  more?: { label: string; to: string };
};

const SOURCES: Source[] = [
  {
    id: 'github', name: 'GitHub', icon: <GithubIcon size={20} />,
    takes: 'نقرأ الكود نفسه: ما كتبته، وبأي لغات، ومدى تعقيده.',
    weight: 100, status: '24 مستودعاً مفحوصاً', connected: true,
    action: { label: 'أعد الفحص', to: ROUTES.GITHUB_SELECT },
    more: { label: 'تحليل معمّق', to: '/profile/sources/github/inspect' },
  },
  {
    id: 'challenges', name: 'التحديات', icon: <Code2 size={20} />,
    takes: 'تحلّ تحدياً أمامنا، فيُحسب دليلاً مباشراً على المهارة.',
    weight: 100, status: 'لم تبدأ بعد', connected: false,
    action: { label: 'ابدأ تحدياً', to: ROUTES.CHALLENGES },
  },
  {
    id: 'certs', name: 'الشهادات', icon: <Award size={20} />,
    takes: 'شهادات يمكن التحقق منها برابط من المُصدِر.',
    weight: 85, status: 'شهادتان موثّقتان', connected: true,
    action: { label: 'أضف شهادة', to: ROUTES.PROFILE_EDIT },
  },
  {
    id: 'linkedin', name: 'LinkedIn', icon: <LinkedinIcon size={20} />,
    takes: 'نستورد خبراتك لتعبئة الملف بسرعة. تبقى ادعاءات حتى تُثبتها.',
    weight: 20, status: 'مستورد', connected: true,
    action: { label: 'راجع البيانات', to: ROUTES.PROFILE_EDIT },
  },
];

const WEIGHTS = [
  { label: 'كود وتحديات', value: 100, note: 'رأينا العمل نفسه' },
  { label: 'شهادات موثّقة', value: 85, note: 'تحقّقنا من المُصدِر' },
  { label: 'مشاريع ترفعها بيدك', value: 55, note: 'تحتاج فحصاً' },
  { label: 'نصوص وادعاءات', value: 20, note: 'سياق لا دليل' },
];

export const SourceCenterPage: React.FC = () => {
  const connected = SOURCES.filter(s => s.connected).length;
  return (
    <div className={k.page} dir="rtl">
      <header className={k.head}>
        <Link to={ROUTES.MASTER_PROFILE} className={k.back}><ArrowRight size={15} aria-hidden="true" /> ملفي</Link>
        <div className={k.headRow}>
          <div className={k.headText}>
            <h1 className={k.title}>مصادر الأدلة</h1>
            <p className={k.lead}>من هنا تأتي أدلتك. كلما رأينا عملك مباشرة، زاد وزن الدليل.</p>
          </div>
          <Link to={ROUTES.PASSPORT} className="btn ghost sm">جواز القدرات <ArrowLeft size={15} aria-hidden="true" /></Link>
        </div>
      </header>

      <div className={k.split}>
        <section className={k.card} aria-labelledby="h-sources">
          <div className={k.cardHead}>
            <h2 id="h-sources" className={k.h2}>مصادرك</h2>
            <span className={k.muted}><span className="num" style={{ display: 'inline' }}>{connected}</span> من <span className="num" style={{ display: 'inline' }}>{SOURCES.length}</span> مربوطة</span>
          </div>
          <ul className={k.list}>
            {SOURCES.map(s => (
              <li key={s.id} className={k.row}>
                <span className={k.rowIcon} data-state={s.connected && s.weight >= 85 ? 'proven' : undefined} aria-hidden="true">{s.icon}</span>
                <div className={k.rowBody}>
                  <div className={k.rowTitle}>
                    <bdi>{s.name}</bdi>
                    <span className={k.stamp} data-state={s.connected ? (s.weight >= 85 ? 'proven' : 'claimed') : 'neutral'}>{s.status}</span>
                  </div>
                  <p className={k.rowSub}>{s.takes}</p>
                  <div className={k.rowMeta}>وزن الدليل: <span className="num" style={{ display: 'inline' }}>{s.weight}%</span></div>
                </div>
                <div className={k.rowEnd}>
                  {s.more && <Link to={s.more.to} className={k.link}>{s.more.label}</Link>}
                  <Link to={s.action.to} className={s.connected ? 'btn ghost sm' : 'btn sm'}>{s.action.label}</Link>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <aside className={k.rail} aria-label="كيف نزن الأدلة">
          <div className={k.strong}>
            <span className={k.kicker}>كيف نزن كل مصدر؟</span>
            <p className={k.h2}>الدليل الذي نراه بأعيننا يُحسب كاملاً.</p>
            <ul className={k.list} style={{ gap: 'var(--s-3)' }}>
              {WEIGHTS.map(w => (
                <li key={w.label} style={{ display: 'grid', gap: 6 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 'var(--s-3)', fontSize: 'var(--t-small)' }}>
                    <span><b style={{ fontWeight: 600 }}>{w.label}</b> <span className={k.muted}>· {w.note}</span></span>
                    <b className="num">{w.value}%</b>
                  </div>
                  <div className={k.meter} role="img" aria-label={`${w.label}: ${w.value}%`}><i style={{ width: `${w.value}%` }} /></div>
                </li>
              ))}
            </ul>
          </div>
          <p className={k.note}><Info size={16} aria-hidden="true" /> لا نقرأ إلا ما تسمح به، وتستطيع فصل أي مصدر من الإعدادات.</p>
        </aside>
      </div>
    </div>
  );
};

export default SourceCenterPage;
