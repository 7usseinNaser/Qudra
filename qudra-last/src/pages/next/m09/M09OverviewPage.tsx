/**
 * M09OverviewPage: «تعلّم» (UIUX 2026-11-14، الصفحة 2 من إعادة التوزيع).
 *
 * توزيع Classroom في Skool: «تابع من حيث توقفت» في الأعلى، ثم فلاتر، ثم شبكة كورسات بأغلفة وشريط تقدّم.
 * بروح قُدرة: كل كورس مربوط بقدرة في الملف، وآخر درس فيه تحدٍّ عملي يتحول إلى دليل، لا شهادة.
 * (كانت «محرك الخطوة التالية»: تحليل فجوات بلا مكان للتعلّم نفسه.)
 */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BadgeCheck, Clock, PlayCircle, Swords } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { COURSES, type Course, type CourseKind } from '../learnDemo';
import styles from './LearnPage.module.css';

type Filter = 'all' | CourseKind;
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'gap', label: 'لسدّ فجوة' },
  { id: 'claimed', label: 'لإثبات المكتوب' },
  { id: 'done', label: 'مكتملة' },
];
const KIND_LABEL: Record<CourseKind, string> = {
  gap: 'يسدّ فجوة',
  claimed: 'يثبت ما كتبته',
  done: 'صار دليلاً',
};

function Lessons({ c }: { c: Course }) {
  return (
    <span className={styles.lessons} aria-label={`${c.done} من ${c.lessons.length} دروس`}>
      {c.lessons.map((l, i) => (
        <i key={l} data-state={i < c.done ? 'done' : i === c.done ? 'next' : 'todo'} data-last={i === c.lessons.length - 1 ? '' : undefined} />
      ))}
    </span>
  );
}

export function M09OverviewPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<Filter>('all');
  const current = COURSES.find((c) => c.done > 0 && c.done < c.lessons.length) ?? COURSES[0];
  const shown = COURSES.filter((c) => filter === 'all' || c.kind === filter);
  const totalGain = COURSES.filter((c) => c.kind !== 'done').reduce((a, c) => a + c.gain, 0);

  return (
    <div className={styles.page} dir="rtl">
      <header className={styles.head}>
        <h1 className={styles.title}>تعلّم ما ينقصك، وأثبته بتحدٍّ</h1>
        <p className={styles.lead}>
          كل كورس هنا مربوط بقدرة في ملفك. آخر درس فيه تحدٍّ عملي يتحوّل إلى دليل، لا إلى شهادة.
          إن أنهيت الكورسات المفتوحة يرتفع ملفك حتى <b className="num">+{totalGain}%</b>.
        </p>
      </header>

      {/* ═══ تابع من حيث توقفت ═══ */}
      <section className={styles.continue} aria-labelledby="continue-title">
        <div className={styles.contText}>
          <span className={styles.kicker}>تابع من حيث توقفت</span>
          <h2 id="continue-title" className={styles.contTitle}>{current.title}</h2>
          <p className={styles.contNext}>
            الدرس التالي: <b>{current.lessons[current.done]}</b>
          </p>
          <Lessons c={current} />
          <p className={styles.contMeta}>
            <span className="num">{current.done}</span> من <span className="num">{current.lessons.length}</span> دروس
            <span aria-hidden="true">·</span>
            ينتهي بتحدي «<bdi dir="ltr">{current.challenge}</bdi>»
          </p>
        </div>
        <div className={styles.contSide}>
          <span className={styles.gain}><span className="num">+{current.gain}%</span></span>
          <span className={styles.gainLabel}>لملفك حين تنجح في التحدي</span>
          <button className="btn" onClick={() => navigate(`/learn/details?course=${current.id}`)}>
            <PlayCircle size={18} aria-hidden="true" /> تابع الدرس <span className="num">{current.done + 1}</span>
          </button>
        </div>
      </section>

      {/* ═══ الفلاتر ═══ */}
      <div className={styles.filters} role="group" aria-label="تصفية الكورسات">
        {FILTERS.map((f) => {
          const n = f.id === 'all' ? COURSES.length : COURSES.filter((c) => c.kind === f.id).length;
          return (
            <button key={f.id} type="button" className={styles.chip} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label} <span className="num">{n}</span>
            </button>
          );
        })}
      </div>

      {/* ═══ شبكة الكورسات ═══ */}
      <ul className={styles.grid}>
        {shown.map((c, i) => {
          const complete = c.kind === 'done';
          return (
            <li key={c.id} className={styles.card} data-kind={c.kind} style={{ '--hue': c.hue, '--i': i } as React.CSSProperties}>
              <div className={styles.cover} aria-hidden="true">
                <span className={styles.coverCap} dir="ltr">{c.capability}</span>
                <span className={styles.coverCount}><span className="num">{c.lessons.length}</span> دروس</span>
              </div>
              <div className={styles.body}>
                <span className={styles.kind} data-kind={c.kind}>
                  {complete && <BadgeCheck size={14} aria-hidden="true" />} {KIND_LABEL[c.kind]}
                </span>
                <h3 className={styles.cardTitle}>{c.title}</h3>
                <Lessons c={c} />
                <p className={styles.final}>
                  <Swords size={14} aria-hidden="true" /> <span>ينتهي بتحدٍّ: {c.challenge}</span>
                </p>
                <div className={styles.cardFoot}>
                  <span className={styles.minutes}><Clock size={13} aria-hidden="true" /> <span className="num">{c.minutes}</span> دقيقة</span>
                  {complete ? (
                    <button className="btn ghost sm" onClick={() => navigate(ROUTES.MASTER_PROFILE)}>
                      شاهد الدليل <ArrowLeft size={14} aria-hidden="true" />
                    </button>
                  ) : (
                    <button className="btn ghost sm" onClick={() => navigate(`/learn/details?course=${c.id}`)}>
                      {c.done > 0 ? 'تابع' : 'ابدأ'} <ArrowLeft size={14} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      {shown.length === 0 && <p className={styles.empty}>لا كورسات في هذا التصنيف بعد.</p>}
    </div>
  );
}

export default M09OverviewPage;
