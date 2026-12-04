/**
 * M10DetailsPage: صفحة تفاصيل ومحتوى المسار التدريبي.
 * توزع الصف: الدرس الحالي في الكتلة القوية، وقائمة الدروس والأدلة في سجل Ledger.
 */
import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Check, CheckCircle2, Clock, Lock, PlayCircle, ShieldCheck, Swords } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { COURSES } from '../../next/learnDemo';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { LedgerSection, LedgerList, LedgerRow } from '../../../components/patterns/Ledger';
import k from '../../../components/patterns/PageKit.module.css';
import styles from './M10DetailsPage.module.css';

const KIND_LABEL = { gap: 'يسد فجوة', claimed: 'يُثبت ادعاءً', done: 'مكتمل' } as const;

export const M10DetailsPage: React.FC = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const course = COURSES.find((c) => c.id === params.get('course')) ?? COURSES[0];
  const total = course.lessons.length;
  const [done, setDone] = useState(course.done);
  const [active, setActive] = useState(Math.min(course.done, total - 1));

  const complete = done >= total;
  const isChallenge = active === total - 1;
  const locked = active > done;
  const pct = Math.round((done / total) * 100);

  const finishLesson = () => {
    const next = Math.max(done, active + 1);
    setDone(next);
    if (active < total - 1) setActive(active + 1);
  };

  return (
    <div className={k.page} dir="rtl">
      <PageHeader
        back={{
          label: 'العودة لمسارات التعلم',
          onClick: () => navigate(ROUTES.M10_OVERVIEW),
        }}
        eyebrow={
          <span
            className={k.stamp}
            data-state={course.kind === 'done' || complete ? 'proven' : course.kind === 'gap' ? 'gap' : 'claimed'}
          >
            {complete ? 'مكتمل' : KIND_LABEL[course.kind]} · <bdi dir="ltr">{course.capability}</bdi>
          </span>
        }
        title={course.title}
        description={
          <span style={{ display: 'flex', gap: 'var(--s-3)', flexWrap: 'wrap', alignItems: 'center' }}>
            <span>{total} وحدات تعليمية</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Clock size={13} aria-hidden="true" />
              <span className="num">{course.minutes}</span> دقيقة
            </span>
            <span>+{course.gain}% لملفك المهني عند الاجتياز</span>
          </span>
        }
      />

      <div className={k.split}>
        <main className={k.main}>
          {/* الدرس الحالي: السطح القوي الوحيد في الشاشة */}
          <section className={k.strong} aria-live="polite" aria-label="الدرس الحالي">
            <span className={k.kicker}>
              {isChallenge ? 'التحدي التطبيقي النهائي' : <>الوحدة <span className="num">{active + 1}</span> من <span className="num">{total}</span></>}
            </span>
            <h2 className={styles.lessonTitle} style={{ margin: 0 }}>
              {course.lessons[active]}
            </h2>
            <div className={styles.stage} data-locked={locked || undefined}>
              {locked ? (
                <Lock size={34} aria-hidden="true" />
              ) : isChallenge ? (
                <Swords size={38} aria-hidden="true" />
              ) : (
                <PlayCircle size={46} aria-hidden="true" />
              )}
              <p>
                {locked
                  ? 'أكمل الوحدات السابقة أولاً ليُفتح هذا الدرس.'
                  : isChallenge
                  ? `تحدٍّ عملي تطبيقي: ${course.challenge}. يتم التقييم بمعايير برمجية معتمدة ومفتوحة المصدر، والنجاح فيه يُسجل كدليل مثبت في ملفك.`
                  : 'محتوى الوحدة التدريبية: شرح تقني مركز، يعقبه تمرين تطبيقي مدمج.'}
              </p>
            </div>
            <div className={k.actions}>
              {complete ? (
                <Link to={course.receiptId ? `/evidence/${course.receiptId}` : ROUTES.MASTER_PROFILE} className="btn">
                  <CheckCircle2 size={17} aria-hidden="true" /> معاينة الدليل في ملفك المهني
                </Link>
              ) : (
                <button
                  type="button"
                  className="btn"
                  onClick={finishLesson}
                  disabled={locked || active < done}
                >
                  {active < done ? (
                    <>
                      <Check size={17} aria-hidden="true" /> تم إنجاز هذه الوحدة
                    </>
                  ) : isChallenge ? (
                    <>
                      <Swords size={17} aria-hidden="true" /> تسليم التحدي واعتماد الدليل
                    </>
                  ) : (
                    <>
                      أنهيت الوحدة، التالية <ArrowLeft size={17} aria-hidden="true" />
                    </>
                  )}
                </button>
              )}
              {active > 0 && (
                <button type="button" className={k.link} onClick={() => setActive(active - 1)}>
                  الوحدة السابقة
                </button>
              )}
            </div>
          </section>

          {/* قائمة وحدات المسار بنمط Ledger */}
          <LedgerSection title="خطة الدروس وقائمة الإنجاز" count={total}>
            <LedgerList label="وحدات المسار">
              {course.lessons.map((title, i) => {
                const isItemDone = i < done;
                const isCurrent = i === active;
                const isItemLocked = i > done;
                return (
                  <LedgerRow
                    key={title}
                    primary={title}
                    secondary={
                      i === total - 1
                        ? 'تحدٍّ عملي نهائي يُنتج الدليل'
                        : `وحدة تعليمية ${i + 1} مع تمرين تطبيقي`
                    }
                    leading={
                      <span
                        className={k.stamp}
                        data-state={isItemDone ? 'proven' : isItemLocked ? 'neutral' : 'gap'}
                      >
                        {isItemDone ? 'مكتمل' : isCurrent ? 'قيد الدراسة' : 'مغلق'}
                      </span>
                    }
                    trailing={
                      <button
                        type="button"
                        className={k.link}
                        disabled={isItemLocked}
                        onClick={() => setActive(i)}
                      >
                        {isCurrent ? 'الحالي' : isItemDone ? 'مراجعة' : 'فتح'}
                      </button>
                    }
                  />
                );
              })}
            </LedgerList>
          </LedgerSection>

          {/* مخرجات الدليل الناتج بنمط Ledger */}
          <LedgerSection title="الأدلة والمخرجات الناتجة عن المسار">
            <LedgerList label="الأدلة الناتجة">
              <LedgerRow
                primary="إيصال إثبات تطبيقي للمهارة"
                secondary={`كود مكتوب، اختبارات Passing، ومراجعة معمارية لـ ${course.capability}`}
                leading={
                  <span className={k.stamp} data-state={complete ? 'proven' : 'claimed'}>
                    {complete ? 'دليل مثبت' : 'في انتظار التحدي'}
                  </span>
                }
                trailing={
                  complete ? (
                    <Link
                      to={course.receiptId ? `/evidence/${course.receiptId}` : ROUTES.MASTER_PROFILE}
                      className={k.link}
                    >
                      عرض الإيصال ←
                    </Link>
                  ) : (
                    <span className={k.muted}>يتولد عند تسليم التحدي</span>
                  )
                }
              />
            </LedgerList>
          </LedgerSection>

          {/* سياق الهدف والفجوة */}
          <section className={k.card} aria-labelledby="h-why">
            <h2 id="h-why" className={k.h2}>
              لماذا هذا المسار التدريبي لك؟
            </h2>
            <p className={k.text}>
              {course.kind === 'gap' && (
                <>
                  مهارة «<bdi dir="ltr">{course.capability}</bdi>» تُعد فجوة موثقة في ملفك المهني، وتتطلبها فرص مناسبة لمسارك.
                  ينتهي هذا المسار بتحدٍّ عملي يسد هذه الفجوة بدليل تقني ملموس.
                </>
              )}
              {course.kind === 'claimed' && (
                <>
                  أضفت مهارة «<bdi dir="ltr">{course.capability}</bdi>» إلى ملفك لكنها ما زالت قيد الادعاء الذاتي.
                  إنجاز التحدي الأخير يحوّلها مباشرة إلى مهارة مثبتة بدليل مدقق.
                </>
              )}
              {course.kind === 'done' && (
                <>
                  أكملت هذا المسار بنجاح، ودليل إتقان «<bdi dir="ltr">{course.capability}</bdi>» موثق ومتاح في ملفك المهني العام.
                </>
              )}
            </p>
            <p className={k.text} style={{ fontSize: 'var(--t-small)', color: 'var(--ink-3)', display: 'flex', alignItems: 'center', gap: 'var(--s-2)' }}>
              <ShieldCheck size={16} aria-hidden="true" color="var(--proof-text)" />
              مشاهدة الدروس وحدها لا تُعتبر دليلاً، بل إنجاز التحدي التطبيقي وتقييمه برمجياً هو ما يمنح الاعتماد.
            </p>
          </section>
        </main>

        <aside className={k.rail} aria-label="ملخص التقدم">
          <div className={k.card}>
            <div className={k.cardHead}>
              <h2 className={k.h3} style={{ margin: 0 }}>نسبة الإنجاز</h2>
              <span className={k.muted}>
                <span className="num">{Math.min(done, total)}</span> من <span className="num">{total}</span>
              </span>
            </div>
            <div className={k.meter} role="img" aria-label={`أنجزت ${pct}%`}>
              <i style={{ width: `${pct}%` }} />
            </div>

            <ul className={k.kv} style={{ marginTop: 'var(--s-3)' }}>
              <li>
                <span>الحالة</span>
                <span>{complete ? 'مكتمل' : 'قيد التقدم'}</span>
              </li>
              <li>
                <span>المدة المقدرة</span>
                <span>{course.minutes} دقيقة</span>
              </li>
              <li>
                <span>مستوى الثقة</span>
                <span>{complete ? 'مثبت (Proven)' : 'قيد الاختبار'}</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default M10DetailsPage;
