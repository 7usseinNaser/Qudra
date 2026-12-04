/**
 * M12DetailsPage: صفحة تفاصيل ومحاور جلسة التحقق الشفهي.
 * تستخدم لغة PageKit وصفوف Ledger لعرض محاور النقاش وقائمة الأسئلة والأدلة الناتجة.
 */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/Button';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { LedgerSection, LedgerList, LedgerRow } from '../../../components/patterns/Ledger';
import { ROUTES } from '../../../constants/routes';
import k from '../../../components/patterns/PageKit.module.css';
import { CheckCircle2, Info, ShieldCheck } from 'lucide-react';

interface MockInterview {
  id: string;
  title: string;
  gapAddressed: string;
  capability: string;
  reviewer: string;
  reviewerRole: string;
  scheduledAt: string;
  durationMinutes: number;
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED';
  method: string;
  questions: string[];
  evidence: string[];
  progress: number;
  result?: 'PASS' | 'FAIL';
  score?: number;
  sourceUrl: string;
}

const mockInterviews: MockInterview[] = [
  {
    id: 'interview-1',
    title: 'مقابلة هندسية: معمارية الواجهات واستراتيجيات الاختبار',
    gapAddressed: 'أدلة اختبارات الواجهات الأمامية',
    capability: 'معمارية الواجهات بلغة TypeScript',
    reviewer: 'أحمد محمد',
    reviewerRole: 'قائد فريق تقني معتمد',
    scheduledAt: '2026-10-07T10:00:00Z',
    durationMinutes: 45,
    status: 'SCHEDULED',
    method: 'مقابلة شفهية تقنية بمراجعة خبير معتمد',
    questions: [
      'اشرح استراتيجية الاختبارات الهرمية في مشروعك الأخير وفصل المهام المعمارية',
      'كيف تتعامل مع اختبارات التكامل المعقدة وعزل التبعات الخارجية؟',
      'متى تفضل استخدام اختبارات العقد (Contract tests) على اختبارات النهاية للنهاية؟',
    ],
    evidence: [],
    progress: 0,
    sourceUrl: 'https://calendly.example/interview/react-testing',
  },
  {
    id: 'interview-2',
    title: 'مراجعة تقنية: معمارية البنية الخلفية وتوسيع الأنظمة',
    gapAddressed: 'قابلية التوسع ومعمارية قواعد البيانات',
    capability: 'هندسة الأنظمة الموزعة',
    reviewer: 'سارة أحمد',
    reviewerRole: 'مهندسة برمجيات أولى معتمدة',
    scheduledAt: '2026-10-10T14:00:00Z',
    durationMinutes: 60,
    status: 'COMPLETED',
    method: 'مقابلة شفهية تقنية بمراجعة خبير معتمد',
    questions: [
      'صمم آلية لتحديد معدل الطلبات (Rate Limiting) تعمل بكفاءة في بيئة موزعة',
      'كيف تضمن تكامل المعاملات المالية الموزعة عبر خدمات متعددة؟',
      'اشرح استراتيجية التخزين المؤقت متعدد المستويات المتبعة في مشروعك',
    ],
    evidence: ['تسجيل المقابلة التقنية', 'تقرير التقييم المعماري', 'ملاحظات المراجع الهندسي'],
    progress: 100,
    result: 'PASS',
    score: 87,
    sourceUrl: 'https://calendly.example/interview/node-backend',
  },
  {
    id: 'interview-3',
    title: 'مناقشة معمارية: تصميم النظم وتوزيع الأحمال (System Design)',
    gapAddressed: 'أدلة التصميم المعماري الموسع',
    capability: 'تصميم النظم وتوزيع البيانات',
    reviewer: 'د. محمد علي',
    reviewerRole: 'خبير هندسة نظم معتمد',
    scheduledAt: '2026-10-15T16:00:00Z',
    durationMinutes: 60,
    status: 'SCHEDULED',
    method: 'مقابلة شفهية تقنية بمراجعة خبير معتمد',
    questions: [
      'صمم معمارية واجهات مصغرة (Micro-frontends) لمؤسسة تقنية متنامية',
      'كيف تدير التوافق والاتساق بين فرق العمل المتعددة ومكتبة المكونات؟',
      'كيف تحدد ميزانيات الأداء البرمجي وتراقب الانهيارات في بيئة الإنتاج؟',
    ],
    evidence: [],
    progress: 0,
    sourceUrl: 'https://calendly.example/interview/system-design',
  },
];

export const M12DetailsPage: React.FC = () => {
  const navigate = useNavigate();
  const [showExplain, setShowExplain] = useState(false);
  const [selectedInterview, setSelectedInterview] = useState<MockInterview>(mockInterviews[0]);

  const isCompleted = selectedInterview.status === 'COMPLETED';
  const isInProgress = selectedInterview.status === 'IN_PROGRESS';

  return (
    <div className={k.page} dir="rtl">
      <PageHeader
        back={{
          label: 'العودة للمقابلات الشفوية',
          onClick: () => navigate(ROUTES.M12_OVERVIEW),
        }}
        eyebrow={
          <span
            className={k.stamp}
            data-state={isCompleted ? 'proven' : isInProgress ? 'gap' : 'neutral'}
          >
            {isCompleted ? 'مكتملة بنجاح' : isInProgress ? 'قيد التنفيذ' : 'جلسة مجدولة'} · {selectedInterview.capability}
          </span>
        }
        title={selectedInterview.title}
        description={
          <span style={{ display: 'flex', gap: 'var(--s-3)', flexWrap: 'wrap', alignItems: 'center' }}>
            <span>⏱️ {selectedInterview.durationMinutes} دقيقة</span>
            <span>
              📅 {new Date(selectedInterview.scheduledAt).toLocaleDateString('ar-u-nu-latn', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
            <span>👤 المراجع: {selectedInterview.reviewer} ({selectedInterview.reviewerRole})</span>
          </span>
        }
        actions={
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowExplain(!showExplain)}
            leftIcon={<Info size={14} />}
          >
            {showExplain ? 'إخفاء التفسير' : 'اشرح لي: معايير التقييم'}
          </Button>
        }
      />

      {/* شريط اختيار الجلسة النظيف */}
      <div className={k.chips} role="tablist" aria-label="اختيار الجلسة">
        {mockInterviews.map((item) => (
          <button
            key={item.id}
            type="button"
            className={k.chip}
            aria-pressed={selectedInterview.id === item.id}
            onClick={() => setSelectedInterview(item)}
          >
            {item.title.split(':')[0]}
          </button>
        ))}
      </div>

      {showExplain && (
        <section className={k.card} aria-label="تفسير معايير التقييم">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)', marginBottom: 'var(--s-2)' }}>
            <Info size={16} color="var(--proof-text)" />
            <h2 className={k.h3} style={{ margin: 0, color: 'var(--proof-text)' }}>
              تفسير منهجية المقابلة ومعايير الخبير
            </h2>
          </div>
          <p className={k.text} style={{ margin: 0, fontSize: 'var(--t-small)' }}>
            • <strong>معيار الاختيار:</strong> تستهدف المقابلة الفجوة النشطة بشكل مباشر مع خبير معتمد في المجال المحدد.<br />
            • <strong>بنك الأسئلة المعتمد:</strong> الأسئلة مصممة لفحص عمق الفهم المعماري والتفكير التحليلي، وليست مجرد أسئلة حفظ نظرية.<br />
            • <strong>مستوى الثقة الناتج:</strong> المقابلة تمنح اعتماد «مراجعة خبير معتمد»، والإثبات النهائي يتطلب دائماً مشروعاً تطبيقياً موثقاً.
          </p>
        </section>
      )}

      <div className={k.split}>
        <main className={k.main}>
          {/* الجلسة المحددة: السطح القوي الوحيد في الشاشة */}
          <section className={k.strong} aria-label="تفاصيل الجلسة الحالية">
            <span className={k.kicker}>الجلسة المحددة للتحقق</span>
            <h2 className={k.h2} style={{ margin: 0 }}>
              {selectedInterview.title}
            </h2>
            <p className={k.text} style={{ margin: 0 }}>
              جلسة تقييم تقنية لمناقشة القرارات الهندسية ومعالجة فجوة «{selectedInterview.gapAddressed}».
              يقود النقاش {selectedInterview.reviewer} ({selectedInterview.reviewerRole}).
            </p>

            <div className={k.actions} style={{ marginTop: 'var(--s-2)' }}>
              {isCompleted ? (
                <button
                  type="button"
                  className="btn"
                  onClick={() => navigate(ROUTES.M12_RESULTS)}
                >
                  <CheckCircle2 size={17} aria-hidden="true" /> معاينة التقرير في سجل النتائج
                </button>
              ) : isInProgress ? (
                <button
                  type="button"
                  className="btn"
                  onClick={() =>
                    setSelectedInterview({
                      ...selectedInterview,
                      status: 'COMPLETED',
                      progress: 100,
                      result: 'PASS',
                      score: 88,
                      evidence: ['تسجيل المقابلة التقنية', 'تقرير المراجع المعتمد'],
                    })
                  }
                >
                  إكمال الجلسة واعتماد النتيجة
                </button>
              ) : (
                <button
                  type="button"
                  className="btn"
                  onClick={() =>
                    setSelectedInterview({
                      ...selectedInterview,
                      status: 'IN_PROGRESS',
                      progress: 50,
                    })
                  }
                >
                  بدء الجلسة الشفهية (محاكاة تفاعلية)
                </button>
              )}
              <button
                type="button"
                className={k.link}
                onClick={() => navigate(ROUTES.M12_CREATE)}
              >
                طلب موعد بديل
              </button>
            </div>
          </section>

          {/* محاور النقاق وقائمة الأسئلة بنمط Ledger */}
          <LedgerSection
            title="محاور النقاش وأسئلة المقابلة المعمارية"
            count={selectedInterview.questions.length}
          >
            <LedgerList label="قائمة الأسئلة المعمارية">
              {selectedInterview.questions.map((q, idx) => (
                <LedgerRow
                  key={idx}
                  primary={q}
                  secondary="محور فحص معماري · معايير إجابة محددة ومراجعة مسبقاً"
                  leading={
                    <span className={k.stamp} data-state="neutral">
                      سؤال {idx + 1}
                    </span>
                  }
                  trailing={
                    <span className={k.muted}>
                      {isCompleted ? 'تمت مناقشته' : 'مطلوب'}
                    </span>
                  }
                />
              ))}
            </LedgerList>
          </LedgerSection>

          {/* الأدلة والمخرجات الناتجة بنمط Ledger */}
          <LedgerSection title="الأدلة والمخرجات الناتجة عن الجلسة">
            <LedgerList label="مخرجات الجلسة">
              {selectedInterview.evidence.length > 0 ? (
                selectedInterview.evidence.map((ev, i) => (
                  <LedgerRow
                    key={i}
                    primary={ev}
                    secondary="مستوى التحقق: مراجعة خبير معتمد"
                    leading={<span className={k.stamp} data-state="proven">دليل مسجل</span>}
                    trailing={<span className={k.muted}>موثق</span>}
                  />
                ))
              ) : (
                <LedgerRow
                  primary="تقرير التقييم المعماري والتسجيل الصوتي للجلسة"
                  secondary="يتم إصدار التقرير تلقائياً وتوثيقه في ملفك فور انتهاء الجلسة مع الخبير"
                  leading={<span className={k.stamp} data-state="claimed">في الانتظار</span>}
                  trailing={<span className={k.muted}>بعد إتمام الجلسة</span>}
                />
              )}
            </LedgerList>
          </LedgerSection>

          {/* نتيجة التقييم إذا كانت مكتملة */}
          {isCompleted && (
            <LedgerSection title="القرار ونتيجة التقييم النهائي">
              <LedgerList label="نتائج الجلسة">
                <LedgerRow
                  primary={`قرار اللجنة: ${selectedInterview.result === 'PASS' ? 'اجتياز معتمد (ناجح)' : 'غير مجتاز'}`}
                  secondary="مستوى الثقة: مراجعة خبير معتمد — لا تمنح اعتماداً نهائياً دون كود أو مشروع"
                  leading={
                    <span
                      className={k.stamp}
                      data-state={selectedInterview.result === 'PASS' ? 'proven' : 'gap'}
                    >
                      {selectedInterview.result === 'PASS' ? 'ناجح' : 'مطلوب إعادة تقييم'}
                    </span>
                  }
                  trailing={
                    <span className={k.h3} style={{ color: 'var(--proof-text)', margin: 0 }}>
                      الدرجة: {selectedInterview.score}%
                    </span>
                  }
                />
              </LedgerList>
            </LedgerSection>
          )}

          {/* سياق الجلسة وسجل التحديثات */}
          <section className={k.card} aria-labelledby="h-context">
            <h2 id="h-context" className={k.h2}>
              سياق التحقق ومصدر البيانات
            </h2>
            <p className={k.text}>
              تمت جدولة هذه المقابلة استجابة لفجوة «{selectedInterview.gapAddressed}» المسجلة في ملفك المهني.
              الأسئلة مستخرجة من بنك الأسئلة المعتمد للخبراء في مجال {selectedInterview.capability}.
            </p>
            <p className={k.text} style={{ fontSize: 'var(--t-small)', color: 'var(--ink-3)', display: 'flex', alignItems: 'center', gap: 'var(--s-2)' }}>
              <ShieldCheck size={16} aria-hidden="true" color="var(--proof-text)" />
              التقييم الشفهي يثبت القدرة على الشرح والتحليل المعماري، بينما الإثبات النهائي للجدارة يتطلب دائماً مشروعاً برمجياً مدققاً.
            </p>
          </section>
        </main>

        <aside className={k.rail} aria-label="ملخص المقابلة والمراجع">
          <div className={k.card}>
            <div className={k.cardHead}>
              <h2 className={k.h3} style={{ margin: 0 }}>بيانات المراجع</h2>
            </div>
            <ul className={k.kv}>
              <li>
                <span>الاسم</span>
                <span>{selectedInterview.reviewer}</span>
              </li>
              <li>
                <span>الصفة</span>
                <span>{selectedInterview.reviewerRole}</span>
              </li>
              <li>
                <span>المدة</span>
                <span>{selectedInterview.durationMinutes} دقيقة</span>
              </li>
              <li>
                <span>الحالة</span>
                <span>
                  {isCompleted ? 'مكتملة' : isInProgress ? 'جارية' : 'مجدولة'}
                </span>
              </li>
              <li>
                <span>مستوى الثقة</span>
                <span>مراجعة خبير معتمد</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default M12DetailsPage;
