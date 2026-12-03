/**
 * M21OverviewPage: «مشاريعي» للمهندس و«المشاريع» للجهة (سجل الأدلة والتنفيذ).
 *
 * هنا تُغلق حلقة قُدرة: مشكلة ← فريق ← مشروع ← **دليل جديد**.
 * - المشروع الجاري: الأسبوع، والمراحل، والفريق، وما يتحول إلى دليل مثبت عند التسليم.
 * - يوجه المستخدم فوراً إلى: لوحة مهام المشروع النشط (/workspace/m21/:id) أو مراجعة التسليمات.
 * - المهندس يرى «مهامي هذا الأسبوع» مع خيار تسليم العمل، والجهة ترى «ينتظر مراجعتك».
 * - المشاريع السابقة بختم «دليل» يفتح إيصال الإثبات المعتمد.
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, BadgeCheck, Check, Sparkles, FileText, Send } from 'lucide-react';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { ROUTES } from '../../../constants/routes';
import { useRole } from '../../../contexts/useRole';
import { hueFor } from '../../../components/domain/problemDemo';
import { ACTIVE, MY_TASKS, PAST, TO_REVIEW } from '../projectsDemo';
import styles from './ProjectsPage.module.css';

const av = (name: string) => ({ '--hue': hueFor(name) }) as React.CSSProperties;

export function M21OverviewPage() {
  const navigate = useNavigate();
  const { role } = useRole();
  const isCompany = role === 'c';
  const [tasks, setTasks] = useState(MY_TASKS);
  const me = ACTIVE.team[0];
  const doneMs = ACTIVE.milestones.filter((m) => m.state === 'done').length;
  const earnersCount = ACTIVE.team.length;
  const activeProjectId = ACTIVE.id;

  return (
    <div className={styles.page} dir="rtl">
      {/* ═══ الرأس الموحد ═══ */}
      <PageHeader
        title={isCompany ? 'مشاريع التنفيذ' : 'مشاريعي النشطة'}
        description={
          isCompany
            ? 'كل مشروع يُنفَّذ هنا. حين تقبل التسليم، يتحول عمل الفريق إلى أدلة مثبتة في ملفاتهم.'
            : 'هنا تنفّذ وتسلّم مهامك. وحين تقبل الجهة تسليمك، يتحول عملك إلى دليل معتمد في ملفك.'
        }
        eyebrow="مساحة العمل والتسليم"
        actions={
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            {isCompany ? (
              <button
                type="button"
                className="btn"
                onClick={() => navigate(`/workspace/m21/${activeProjectId}/review`)}
              >
                <FileText size={15} aria-hidden="true" />
                مراجعة التسليمات ({TO_REVIEW.length})
              </button>
            ) : (
              <button
                type="button"
                className="btn"
                onClick={() => navigate(`/workspace/m21/${activeProjectId}/tasks`)}
              >
                <Send size={15} aria-hidden="true" />
                لوحة مهام المشروع
              </button>
            )}
          </div>
        }
      />

      {/* ═══ المشروع الجاري (السطح القوي الوحيد) ═══ */}
      <section className={styles.active} aria-labelledby="active-title">
        <div className={styles.activeMain}>
          <span className={styles.kicker}>
            مشروع جارٍ الآن <span aria-hidden="true">·</span> الأسبوع <span className="num">{ACTIVE.week}</span> من <span className="num">{ACTIVE.weeks}</span>
          </span>
          <h2 id="active-title" className={styles.activeTitle}>{ACTIVE.title}</h2>
          <p className={styles.activeMeta}>{isCompany ? `فريق من ${earnersCount} أشخاص` : ACTIVE.company}</p>

          <ol className={styles.milestones} aria-label={`${doneMs} من ${ACTIVE.milestones.length} مراحل مكتملة`}>
            {ACTIVE.milestones.map((m) => (
              <li key={m.title} data-state={m.state} aria-current={m.state === 'current' ? 'step' : undefined}>
                <span className={styles.msDot} aria-hidden="true">{m.state === 'done' && <Check size={12} strokeWidth={3} />}</span>
                <span>{m.title}</span>
              </li>
            ))}
          </ol>

          <ul className={styles.team} aria-label="فريق المشروع">
            {ACTIVE.team.map((t) => (
              <li key={t.name}>
                <span className={styles.av} style={av(t.name)} aria-hidden="true">{t.name.charAt(0)}</span>
                <span className={styles.teamText}><b>{t.name}</b><small>{t.role}</small></span>
              </li>
            ))}
          </ul>
        </div>

        {/* لحظة إغلاق الحلقة: ماذا يتحول إلى دليل */}
        <div className={styles.delivery}>
          <span className={styles.deliveryTag}><Sparkles size={14} aria-hidden="true" /> أثر التسليم على الملف</span>
          {isCompany ? (
            <>
              <p className={styles.deliveryLead}>يحصل <b className="num">{earnersCount}</b> مهندسين على أدلة مثبتة عند قبولك للتسليم:</p>
              <ul className={styles.earns}>
                {ACTIVE.team.map((t) => (
                  <li key={t.name}><b>{t.name.split(' ')[0]}</b>: {t.earns.map((e) => <bdi key={e} dir="ltr">{e}</bdi>)}</li>
                ))}
              </ul>
              <button
                type="button"
                className="btn sm"
                onClick={() => navigate(`/workspace/m21/${activeProjectId}/tasks`)}
              >
                افتح لوحة المهام <ArrowLeft size={16} aria-hidden="true" />
              </button>
            </>
          ) : (
            <>
              <p className={styles.deliveryLead}>يُضاف إلى ملفك <b>{me.earns.length === 2 ? 'دليلان' : `${me.earns.length} أدلة`}</b> فور اعتماد الجهة للعمل:</p>
              <ul className={styles.earns}>
                {me.earns.map((e) => <li key={e}><BadgeCheck size={14} aria-hidden="true" /> <bdi dir="ltr">{e}</bdi></li>)}
              </ul>
              <button
                type="button"
                className="btn sm"
                onClick={() => navigate(`/workspace/m21/${activeProjectId}/tasks`)}
              >
                لوحة مهام المشروع والتسليم <ArrowLeft size={16} aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </section>

      <div className={styles.cols}>
        {/* ═══ مهامي / ينتظر مراجعتك ═══ */}
        {isCompany ? (
          <section className={styles.panel} aria-labelledby="review-title">
            <h2 id="review-title" className={styles.h2}>ينتظر مراجعتك</h2>
            <ul className={styles.reviews}>
              {TO_REVIEW.map((r) => (
                <li key={r.id}>
                  <span className={styles.avSm} style={av(r.who)} aria-hidden="true">{r.who.charAt(0)}</span>
                  <span className={styles.reviewText}><b>{r.who}</b> {r.what}<small>{r.time}</small></span>
                  <button
                    type="button"
                    className="btn ghost sm"
                    onClick={() => navigate(`/workspace/m21/${activeProjectId}/review`)}
                  >
                    مراجعة التسليم
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <section className={styles.panel} aria-labelledby="tasks-title">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h2 id="tasks-title" className={styles.h2}>
                مهامي هذا الأسبوع <span className={styles.count}><span className="num">{tasks.filter((t) => t.done).length}</span> من <span className="num">{tasks.length}</span></span>
              </h2>
              <button
                type="button"
                className="btn ghost sm"
                onClick={() => navigate(`/workspace/m21/${activeProjectId}/tasks`)}
              >
                عرض لوحة المهام الكاملة
              </button>
            </div>
            <ul className={styles.tasks}>
              {tasks.map((t) => (
                <li key={t.id} data-done={t.done ? '' : undefined}>
                  <label>
                    <input
                      type="checkbox"
                      checked={t.done}
                      onChange={() => setTasks((ts) => ts.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))}
                    />
                    <span className={styles.box} aria-hidden="true"><Check size={13} strokeWidth={3} /></span>
                    <span className={styles.taskTitle}>{t.title}</span>
                  </label>
                  <span className={styles.due} data-today={t.due === 'اليوم' ? '' : undefined}>{t.due}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* ═══ مشاريع سابقة (تحولت لأدلة مثبتة) ═══ */}
        <section className={styles.panel} aria-labelledby="past-title">
          <h2 id="past-title" className={styles.h2}>مشاريع سابقة مكتملة</h2>
          <ul className={styles.past}>
            {PAST.map((p) => (
              <li key={p.id}>
                <span className={styles.pastStamp} aria-hidden="true">دليل</span>
                <span className={styles.pastText}>
                  <b>{p.title}</b>
                  <small>{p.client} · {p.finished}</small>
                  <span className={styles.pastResult}>{p.result}</span>
                </span>
                {p.receiptId ? (
                  <Link to={`/evidence/${p.receiptId}`} className={styles.pastLink}>الإيصال <ArrowLeft size={13} aria-hidden="true" /></Link>
                ) : (
                  <Link to={ROUTES.MASTER_PROFILE} className={styles.pastLink}>في الملف <ArrowLeft size={13} aria-hidden="true" /></Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

export default M21OverviewPage;
