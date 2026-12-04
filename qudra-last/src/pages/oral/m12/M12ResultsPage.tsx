import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { QudraStore } from '../../../services/store';
import { Button } from '../../../components/ui/Button';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { LedgerSection, LedgerList, LedgerRow } from '../../../components/patterns/Ledger';
import { M12AnchorNav } from './M12AnchorNav';
import { ROUTES } from '../../../constants/routes';
import k from '../../../components/patterns/PageKit.module.css';
import { AlertTriangle, CheckCircle2, Info, Mic, Plus } from 'lucide-react';

const EXPERTS = [
  { id: 'exp-1', name: 'أحمد محمد', role: 'قائد فريق الواجهات التقني' },
  { id: 'exp-2', name: 'سارة أحمد', role: 'مهندسة بنية خلفية أولى' },
  { id: 'exp-3', name: 'د. محمد علي', role: 'خبير هندسة وتصميم النظم' },
  { id: 'exp-4', name: 'فاطمة الزهراء', role: 'قائدة هندسة النشر السحابي' },
];

interface InterviewState {
  interview?: {
    id: string;
    title: string;
    gapAddressed: string;
    expertId: string;
    scheduledAt: string;
    durationMinutes: number;
    status: string;
    result?: string;
    score?: number;
    evidence?: string[];
    notes?: string;
    method?: string;
    capability?: string;
    createdAt: string;
  };
}

export const M12ResultsPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as InterviewState | null;
  const [showExplain, setShowExplain] = useState(false);

  const interviews = QudraStore.getInterviews();
  const completedInterviews = interviews.filter((i) => i.status === 'COMPLETED');
  const scheduledInterviews = interviews.filter((i) => i.status === 'SCHEDULED');
  const inProgressInterviews = interviews.filter((i) => i.status === 'IN_PROGRESS');

  const newInterview = state?.interview;
  const passedInterviews = completedInterviews.filter((i) => i.result === 'PASS');
  const passRate =
    completedInterviews.length > 0
      ? Math.round((passedInterviews.length / completedInterviews.length) * 100)
      : 0;

  return (
    <div className={k.page} dir="rtl">
      <PageHeader
        title="سجل ونتائج المقابلات الشفوية"
        description="سجل شامل لكافة جلسات التقييم الشفهي مع الخبراء المعتمدين، وقرارات اللجان والدرجات الموثقة."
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
              onClick={() => navigate(ROUTES.M12_CREATE)}
              leftIcon={<Plus size={14} />}
            >
              جدولة مقابلة جديدة
            </Button>
          </div>
        }
      />

      <M12AnchorNav />

      {showExplain && (
        <section className={k.card} aria-label="تفسير معايير النتائج">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)', marginBottom: 'var(--s-2)' }}>
            <Info size={16} color="var(--proof-text)" />
            <h2 className={k.h3} style={{ margin: 0, color: 'var(--proof-text)' }}>
              تفسير مؤشرات نتائج المقابلات الشفوية
            </h2>
          </div>
          <p className={k.text} style={{ margin: 0, fontSize: 'var(--t-small)' }}>
            • <strong>معدل الحضور والالتزام:</strong> نسبة الحضور الفعلي في الموعد المحدد من إجمالي المقابلات المجدولة.<br />
            • <strong>معدل الاجتياز:</strong> نسبة المتقدمين الذين حققوا درجة 70% فأعلى في التقييم المعماري.<br />
            • <strong>متوسط وقت إصدار النتيجة:</strong> الفترة المستغرقة من انتهاء الجلسة حتى اعتماد التقرير من المراجع.<br />
            • <strong>شفافية القرار:</strong> توثيق حيثيات التقييم والملاحظات الهندسية لكل جلسة.
          </p>
        </section>
      )}

      {newInterview && (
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
                تمت جدولة المقابلة بنجاح: {newInterview.title}
              </h2>
              <span className={k.muted}>
                الخبير: {EXPERTS.find((e) => e.id === newInterview.expertId)?.name || 'مراجع معتمد'} · الفجوة: {newInterview.gapAddressed}
              </span>
            </div>
          </div>
          <p className={k.text} style={{ margin: 'var(--s-2) 0 0', fontSize: 'var(--t-small)' }}>
            تم حفظ موعد الجلسة في سجلك. الخطوة التالية هي <strong>مراجعة محاور النقاش</strong> والتحضير لحضور الجلسة في الموعد المحدد.
          </p>
        </section>
      )}

      {/* شريط الإحصائيات القياسي */}
      <section className={k.stats} aria-label="مؤشرات التقييم الشفهي">
        <div className={k.stat}>
          <span className={k.statNum}>{interviews.length}</span>
          <span className={k.statLabel}>إجمالي المقابلات</span>
          <span className={k.muted} style={{ fontSize: 'var(--t-micro)' }}>
            {completedInterviews.length} مكتملة · {inProgressInterviews.length} قيد التنفيذ · {scheduledInterviews.length} مجدولة
          </span>
        </div>
        <div className={k.stat}>
          <span className={k.statNum} style={{ color: 'var(--proof-text)' }}>92%</span>
          <span className={k.statLabel}>معدل الحضور والالتزام</span>
        </div>
        <div className={k.stat}>
          <span className={k.statNum} style={{ color: passRate > 0 ? 'var(--proof-text)' : 'inherit' }}>
            {passRate}%
          </span>
          <span className={k.statLabel}>معدل اجتياز التقييم</span>
        </div>
        <div className={k.stat}>
          <span className={k.statNum}>2.3 يوم</span>
          <span className={k.statLabel}>متوسط وقت إصدار التقرير</span>
        </div>
      </section>

      {/* قائمة المقابلات بنمط Ledger */}
      <LedgerSection title="سجل المقابلات الشفوية" count={interviews.length}>
        {interviews.length === 0 ? (
          <div className={k.empty}>
            <Mic size={40} style={{ color: 'var(--ink-3)' }} />
            <div>
              <h3 className={k.h3} style={{ margin: 0 }}>لا توجد مقابلات مجدولة بعد</h3>
              <p className={k.muted} style={{ margin: 'var(--s-1) 0 0' }}>
                ابدأ بجدولة مقابلة شفوية لسد فجوة مهارية نشطة مع خبير معتمد.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate(ROUTES.M12_CREATE)}
            >
              جدولة أول مقابلة ←
            </Button>
          </div>
        ) : (
          <LedgerList label="قائمة المقابلات في السجل">
            {interviews.map((interview) => {
              const expert = EXPERTS.find((e) => e.id === interview.expertId);
              const isPass = interview.result === 'PASS';
              const statusState =
                interview.status === 'COMPLETED'
                  ? isPass
                    ? 'proven'
                    : 'gap'
                  : interview.status === 'IN_PROGRESS'
                  ? 'gap'
                  : 'neutral';
              const statusText =
                interview.status === 'COMPLETED'
                  ? isPass
                    ? 'ناجح'
                    : 'غير مجتاز'
                  : interview.status === 'IN_PROGRESS'
                  ? 'قيد التنفيذ'
                  : 'مجدولة';

              return (
                <LedgerRow
                  key={interview.id}
                  primary={interview.title}
                  secondary={
                    <span>
                      الخبير: {expert?.name || 'مراجع معتمد'} · {interview.durationMinutes} دقيقة · {new Date(interview.scheduledAt).toLocaleDateString('ar-u-nu-latn', { month: 'short', day: 'numeric' })} · مستوى خبير معتمد
                      {interview.gapAddressed && <> · الفجوة: {interview.gapAddressed}</>}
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
                        onClick={() => navigate(ROUTES.M12_DETAILS)}
                      >
                        {interview.status === 'SCHEDULED'
                          ? 'بدء'
                          : interview.status === 'IN_PROGRESS'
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

      {/* المقابلات المكتملة والمعتمدة */}
      <LedgerSection title="المقابلات المكتملة والمجازة بنجاح">
        {passedInterviews.length === 0 ? (
          <p className={k.muted} style={{ margin: 0 }}>
            لا توجد مقابلات مكتملة بنجاح حتى الآن. أكمل مقابلتك الشفوية المجدولة لاعتماد التقرير في سجلك.
          </p>
        ) : (
          <LedgerList label="قائمة المقابلات المجازة">
            {passedInterviews.map((interview, i) => (
              <LedgerRow
                key={i}
                primary={interview.title}
                secondary={`الدرجة المحققة: ${interview.score || 85}% · مستوى التحقق: مراجعة خبير معتمد`}
                leading={
                  <span className={k.stamp} data-state="proven">
                    اجتياز معتمد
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
          <strong>المقابلة الشفهية تمنح مستوى ثقة «مراجعة خبير معتمد».</strong> لا تُعتبر المقابلة بمفردها إثباتاً نهائياً للمهارة (مستوى مثبت).
          الإثبات النهائي يتطلب: <strong>مشروعاً تطبيقياً ملموساً</strong> (كود مفتوح، نشر، اختبارات خضراء) أو <strong>تحدياً عملياً موثقاً</strong>.
          المقابلة تُثبت الفهم المعماري والقدرة على الشرح، بينما الكود المفتوح والمشاريع تُثبت الإتقان التنفيذي.
        </p>
      </section>
    </div>
  );
};

export default M12ResultsPage;
