import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { QudraStore } from '../../../services/store';
import { Button } from '../../../components/ui/Button';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { LedgerSection, LedgerList, LedgerRow } from '../../../components/patterns/Ledger';
import { M10AnchorNav } from './M10AnchorNav';
import { ROUTES } from '../../../constants/routes';
import { displayLabel } from '../../../constants/labels';
import k from '../../../components/patterns/PageKit.module.css';
import { AlertTriangle, BookOpen, CheckCircle2, Info, Plus } from 'lucide-react';

interface CourseState {
  course?: {
    id: string;
    title: string;
    provider: string;
    level: string;
    durationHours: number;
    price: number;
    language: string;
    gapAddressed: string;
    description: string;
    evidence: string[];
    progress: number;
    status: string;
    enrolledAt: string;
  };
}

export const M10ResultsPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as CourseState | null;
  const [showExplain, setShowExplain] = useState(false);

  const courses = QudraStore.getCourses();
  const completedCourses = courses.filter((c) => c.status === 'COMPLETED');
  const inProgressCourses = courses.filter((c) => c.status === 'IN_PROGRESS');

  const newCourse = state?.course;

  return (
    <div className={k.page} dir="rtl">
      <PageHeader
        title="سجل ونتائج الدورات التدريبية"
        description="سجل شامل لكافة المسارات التدريبية وحالات تقدمها والأدلة التطبيقية الناتجة عن مشاريعها."
        actions={
          <div style={{ display: 'flex', gap: 'var(--s-2)', flexWrap: 'wrap' }}>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowExplain(!showExplain)}
              leftIcon={<Info size={14} />}
            >
              {showExplain ? 'إخفاء التفسير' : 'اشرح لي: كيف تُقاس النتائج؟'}
            </Button>
            <Button
              variant="proof"
              size="sm"
              onClick={() => navigate(ROUTES.M10_CREATE)}
              leftIcon={<Plus size={14} />}
            >
              إضافة دورة جديدة
            </Button>
          </div>
        }
      />

      <M10AnchorNav />

      {showExplain && (
        <section className={k.card} aria-label="تفسير معايير النتائج">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)', marginBottom: 'var(--s-2)' }}>
            <Info size={16} color="var(--proof-text)" />
            <h2 className={k.h3} style={{ margin: 0, color: 'var(--proof-text)' }}>
              تفسير مؤشرات التقييم والنتائج
            </h2>
          </div>
          <p className={k.text} style={{ margin: 0, fontSize: 'var(--t-small)' }}>
            • <strong>معدل التحويل إلى مشاريع:</strong> نسبة المتدربين الذين أنهوا مساراً وبدأوا مشروعاً تطبيقياً خلال 30 يوماً.<br />
            • <strong>معدل الإكمال:</strong> نسبة الدورات المكتملة مقارنة بإجمالي الدورات المسجلة.<br />
            • <strong>التكلفة لكل مهارة مثبتة:</strong> متوسط الإنفاق التدريبي مقسوماً على المهارات التي تم توثيقها بأدلة برمجية مثبتة.<br />
            • <strong>لا نتيجة بلا دليل:</strong> كل تقييم يوضح أثره ومخرجه الفعلي على ملف القدرات.
          </p>
        </section>
      )}

      {newCourse && (
        <section
          role="status"
          className={k.card}
          style={{
            borderInlineStart: '4px solid var(--proof)',
            background: 'var(--surface-2)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-3)' }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--proof-tint)', display: 'grid', placeItems: 'center', color: 'var(--proof-text)', flexShrink: 0 }}>
              <CheckCircle2 size={22} />
            </div>
            <div>
              <h2 className={k.h3} style={{ margin: 0 }}>
                تمت إضافة المسار بنجاح: {newCourse.title}
              </h2>
              <span className={k.muted}>
                الجهة: {newCourse.provider} · الفجوة المستهدفة: {newCourse.gapAddressed || 'غير محددة'}
              </span>
            </div>
          </div>
          <p className={k.text} style={{ margin: 'var(--s-2) 0 0', fontSize: 'var(--t-small)' }}>
            المسار محفوظ في سجلك. الخطوة التالية هي <strong>بدء التدريب</strong> ثم <strong>إنجاز المشروع التطبيقي</strong> لتوليد الدليل المعتمد.
          </p>
        </section>
      )}

      {/* مؤشرات الأداء القياسية */}
      <section className={k.stats} aria-label="مؤشرات الدورات التدريبية">
        <div className={k.stat}>
          <span className={k.statNum}>{courses.length}</span>
          <span className={k.statLabel}>إجمالي الدورات المسجلة</span>
          <span className={k.muted} style={{ fontSize: 'var(--t-micro)' }}>
            {completedCourses.length} مكتملة · {inProgressCourses.length} قيد التنفيذ
          </span>
        </div>
        <div className={k.stat}>
          <span className={k.statNum} style={{ color: courses.length > 0 ? 'var(--proof-text)' : 'inherit' }}>
            {courses.length > 0 ? Math.round((completedCourses.length / courses.length) * 100) : 0}%
          </span>
          <span className={k.statLabel}>معدل إكمال المسارات</span>
        </div>
        <div className={k.stat}>
          <span className={k.statNum} style={{ color: 'var(--proof-text)' }}>68%</span>
          <span className={k.statLabel}>التحويل من تدريب إلى مشروع</span>
        </div>
        <div className={k.stat}>
          <span className={k.statNum}>12$</span>
          <span className={k.statLabel}>التكلفة / مهارة مثبتة</span>
        </div>
      </section>

      {/* قائمة الدورات بنمط Ledger */}
      <LedgerSection title="سجل المسارات التدريبية" count={courses.length}>
        {courses.length === 0 ? (
          <div className={k.empty}>
            <BookOpen size={40} style={{ color: 'var(--ink-3)' }} />
            <div>
              <h3 className={k.h3} style={{ margin: 0 }}>لا توجد مسارات تدريبية مسجلة بعد</h3>
              <p className={k.muted} style={{ margin: 'var(--s-1) 0 0' }}>
                ابدأ باختيار فجوة مهارية أو إضافة دورة خارجية لمتابعة تقدمها.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate(ROUTES.M10_CREATE)}
            >
              إضافة مسار تدريبي ←
            </Button>
          </div>
        ) : (
          <LedgerList label="قائمة المسارات في السجل">
            {courses.map((course) => {
              const statusState =
                course.status === 'COMPLETED'
                  ? 'proven'
                  : course.status === 'IN_PROGRESS'
                  ? 'gap'
                  : 'neutral';
              const statusText =
                course.status === 'COMPLETED'
                  ? 'مكتملة'
                  : course.status === 'IN_PROGRESS'
                  ? 'قيد التنفيذ'
                  : 'لم تبدأ';

              return (
                <LedgerRow
                  key={course.id}
                  primary={course.title}
                  secondary={
                    <span>
                      {course.provider} · {course.durationHours} ساعة · {course.price === 0 ? 'مجاني' : `${course.price}$`} · {displayLabel(String(course.level))}
                      {course.gapAddressed && <> · الفجوة: {course.gapAddressed}</>}
                    </span>
                  }
                  leading={
                    <span className={k.stamp} data-state={statusState}>
                      {statusText}
                    </span>
                  }
                  trailing={
                    <div style={{ display: 'flex', gap: 'var(--s-2)' }}>
                      <button
                        type="button"
                        className={k.link}
                        onClick={() => navigate(ROUTES.M10_DETAILS)}
                      >
                        {course.status === 'NOT_STARTED'
                          ? 'بدء'
                          : course.status === 'IN_PROGRESS'
                          ? 'متابعة'
                          : 'مراجعة'}
                      </button>
                    </div>
                  }
                />
              );
            })}
          </LedgerList>
        )}
      </LedgerSection>

      {/* الأدلة المولدة */}
      <LedgerSection title="الأدلة التطبيقية الناتجة عن التدريب">
        {completedCourses.flatMap((c) => c.evidence).length === 0 ? (
          <p className={k.muted} style={{ margin: 0 }}>
            لا توجد أدلة مولدة بعد. أكمل مساراً تدريبياً وأنجز مشروعه العملي لتوثيق دليلك في السجل.
          </p>
        ) : (
          <LedgerList label="قائمة الأدلة المعتمدة">
            {completedCourses
              .flatMap((c) => c.evidence)
              .map((evidence, i) => (
                <LedgerRow
                  key={i}
                  primary={evidence}
                  secondary="مصدر الاعتماد: مشروع تطبيقي مراجع برمجياً"
                  leading={
                    <span className={k.stamp} data-state="proven">
                      دليل مثبت
                    </span>
                  }
                  trailing={
                    <span className={k.muted}>موثق</span>
                  }
                />
              ))}
          </LedgerList>
        )}
      </LedgerSection>

      {/* تنبيه قاعدة التحقق */}
      <section className={k.card} style={{ borderInlineStart: '4px solid var(--gap)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)', marginBottom: 'var(--s-2)' }}>
          <AlertTriangle size={18} color="var(--gap-text)" />
          <h2 className={k.h3} style={{ margin: 0 }}>
            قاعدة التحقق المعيارية
          </h2>
        </div>
        <p className={k.text} style={{ margin: 0, fontSize: 'var(--t-small)' }}>
          <strong>إكمال الدورة = دليل مساعد فقط.</strong> لا تُعتبر أي شهادة أو تدريب بمفرده إثباتاً نهائياً لجدارة مثبتة.
          الإثبات النهائي يتطلب: <strong>مشروعاً تطبيقياً حقيقياً</strong> (كود مفتوح، نشر، اختبارات خضراء) أو <strong>تحدياً عملياً موثقاً</strong>.
          شهادات الإتمام تُثبت حضور التعلم، بينما المشاريع تُثبت الإتقان العملي.
        </p>
      </section>
    </div>
  );
};

export default M10ResultsPage;
