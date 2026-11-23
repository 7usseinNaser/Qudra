import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QudraStore } from '../../../services/store';
import { Button } from '../../../components/ui/Button';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { LedgerSection, LedgerList, LedgerRow } from '../../../components/patterns/Ledger';
import { M10AnchorNav } from './M10AnchorNav';
import { ROUTES } from '../../../constants/routes';
import k from '../../../components/patterns/PageKit.module.css';
import { ArrowLeft, BookOpen, Info, ShieldCheck } from 'lucide-react';

export const M10OverviewPage: React.FC = () => {
  const navigate = useNavigate();
  const [showExplain, setShowExplain] = useState(false);

  const gaps = QudraStore.getGaps();
  const capabilities = QudraStore.getCapabilities();

  const activeGaps = gaps.filter((g) => g.status === 'OPEN');
  const inProgressCapabilities = capabilities.filter((c) => c.status === 'IN_PROGRESS');
  const provenCapabilities = capabilities.filter((c) => c.status === 'PROVEN');

  const primaryGap = activeGaps[0];

  return (
    <div className={k.page} dir="rtl">
      <PageHeader
        title="مسارات التعلم والدورات"
        description="مسارات تعليمية وتطبيقية موجهة لسد فجواتك المهارية، تنتهي بمشاريع عملية تُثبت جدارتك بأدلة موثقة."
        actions={
          <div style={{ display: 'flex', gap: 'var(--s-2)', flexWrap: 'wrap' }}>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowExplain(!showExplain)}
              leftIcon={<Info size={14} />}
            >
              {showExplain ? 'إخفاء التفسير' : 'اشرح لي: لماذا هذه الدورات؟'}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate(ROUTES.M10_CREATE)}
            >
              إضافة دورة خارجية
            </Button>
          </div>
        }
      />

      <M10AnchorNav />

      {showExplain && (
        <section className={k.card} aria-label="تفسير التوصيات">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)', marginBottom: 'var(--s-2)' }}>
            <Info size={16} color="var(--proof-text)" />
            <h2 className={k.h3} style={{ margin: 0, color: 'var(--proof-text)' }}>
              تفسير التوصيات الذكية
            </h2>
          </div>
          <p className={k.text} style={{ margin: 0, fontSize: 'var(--t-small)' }}>
            • <strong>معيار الاختيار:</strong> يتم ترتيب المسارات بحسب أولويتها للفجوة النشطة الحالية: {primaryGap?.description || 'لا توجد فجوة نشطة حالياً'}.<br />
            • <strong>الأدلة المعتمدة:</strong> {inProgressCapabilities.length} قدرات قيد التطور، {provenCapabilities.length} قدرات مثبتة، {activeGaps.length} فجوات مفتوحة.<br />
            • <strong>قاعدة الإثبات:</strong> إكمال التدريب = دليل مساعد فقط. الإثبات النهائي = مشروع تطبيقي ملموس أو تحدٍ عملي موثق.<br />
            • <strong>حق الاعتراض والتحكم:</strong> يمكنك رفض أي توصية أو إضافة مسارك التدريبي يدوياً دون أي تعبئة صامتة.
          </p>
        </section>
      )}

      {activeGaps.length === 0 && capabilities.length === 0 ? (
        <section className={k.card} style={{ textAlign: 'center', padding: 'var(--s-8) var(--s-6)' }}>
          <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--surface-2)', display: 'grid', placeItems: 'center', color: 'var(--proof)', margin: '0 auto var(--s-3)' }}>
            <BookOpen size={28} />
          </div>
          <h2 className={k.h2} style={{ marginBottom: 'var(--s-2)' }}>
            لا توجد مسارات تدريبية مسجلة بعد
          </h2>
          <p className={k.text} style={{ margin: '0 auto var(--s-5)', maxWidth: '52ch' }}>
            اختر فجوة نشطة من ملفك المهني ليقترح النظام مسارات تدريبية موجهة تنتهي بمشروع تطبيقي يرفع ثقة قدراتك.
          </p>
          <Button variant="proof" size="md" onClick={() => navigate(ROUTES.GAPS)} rightIcon={<ArrowLeft size={16} />}>
            الانتقال للفجوات المهنية لاختيار واحدة ←
          </Button>
        </section>
      ) : (
        <>
          {/* الكتلة القوية الوحيدة في الشاشة */}
          <section className={k.strong} aria-label="المسار المقترح الحالي">
            <span className={k.kicker}>المسار المقترح للفجوة النشطة</span>
            <h2 className={k.h2} style={{ margin: 0 }}>
              {primaryGap ? 'مكتبة اختبارات React — من الأساسيات إلى الإنتاج' : 'استعراض المسارات المتاحة'}
            </h2>
            <p className={k.text} style={{ margin: 0 }}>
              {primaryGap
                ? `بناءً على فجوتك في «${primaryGap.description}»، يقترح النظام هذا المسار المكثف لربط المفاهيم النظرية بمشروع تطبيقي مدمج ينتج دليلاً برمجياً موثقاً.`
                : 'حدد فجوة مهنية من صفحة الفجوات للحصول على مسار تدريبي مخصص لسدها.'}
            </p>

            <div style={{ display: 'flex', gap: 'var(--s-4)', flexWrap: 'wrap', fontSize: 'var(--t-small)', color: 'var(--ink-2)' }}>
              <span>📚 أكاديمية قُدرة</span>
              <span>⏱️ 6 ساعات تدريبية</span>
              <span>💰 تدريب مجاني</span>
              <span>🌐 اللغة العربية</span>
              <span>🎯 سد فجوة الأدلة التطبيقية</span>
            </div>

            <div className={k.actions} style={{ marginTop: 'var(--s-2)' }}>
              <Button
                variant="proof"
                size="md"
                onClick={() => navigate(`${ROUTES.M10_DETAILS}?course=testing-react`)}
                rightIcon={<ArrowLeft size={16} />}
              >
                بدء المسار وإنجاز التحدي
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate(ROUTES.M10_DETAILS)}
              >
                عرض تفاصيل الدروس
              </Button>
            </div>
          </section>

          {/* شريط الإحصائيات القياسي */}
          <section className={k.stats} aria-label="مؤشرات مسارات التعلم">
            <div className={k.stat}>
              <span className={k.statNum}>{primaryGap ? '3' : '0'}</span>
              <span className={k.statLabel}>مسارات مقترحة للفجوة النشطة</span>
            </div>
            <div className={k.stat}>
              <span className={k.statNum}>{inProgressCapabilities.length}</span>
              <span className={k.statLabel}>قدرات قيد التطور تحتاج تعلماً</span>
            </div>
            <div className={k.stat}>
              <span className={k.statNum} style={{ color: 'var(--proof-text)' }}>68%</span>
              <span className={k.statLabel}>التحويل من تدريب إلى مشروع</span>
            </div>
            <div className={k.stat}>
              <span className={k.statNum}>12$</span>
              <span className={k.statLabel}>التكلفة التقديرية لكل مهارة مثبتة</span>
            </div>
          </section>

          {/* قائمة المسارات بنمط Ledger */}
          <LedgerSection
            title="المسارات التدريبية الموصى بها"
            count={3}
            action={
              <button
                type="button"
                className={k.link}
                onClick={() => navigate(ROUTES.M10_RESULTS)}
              >
                عرض سجل الدورات ←
              </button>
            }
          >
            <LedgerList label="قائمة المسارات المقترحة">
              <LedgerRow
                primary="مكتبة اختبارات React — من الأساسيات إلى الإنتاج"
                secondary="أكاديمية قُدرة · 6 ساعات · مستوى متوسط · مشروع عملي مدمج"
                leading={<span className={k.stamp} data-state="gap">يسد فجوة</span>}
                trailing={
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate(`${ROUTES.M10_DETAILS}?course=testing-react`)}
                  >
                    عرض المحتوى
                  </Button>
                }
              />
              <LedgerRow
                primary="معمارية الواجهات وتصميم النظم بلغة TypeScript"
                secondary="أكاديمية قُدرة · 8 ساعات · مستوى متقدم · تحدٍ برمجي نهائي"
                leading={<span className={k.stamp} data-state="claimed">يُثبت ادعاء</span>}
                trailing={
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate(`${ROUTES.M10_DETAILS}?course=system-design`)}
                  >
                    عرض المحتوى
                  </Button>
                }
              />
              <LedgerRow
                primary="بناء خطوط النشر الآلي واختبارات التكامل المستمر"
                secondary="مجتمع قُدرة التقني · 5 ساعات · مستوى متوسط · إعداد بيئة CI"
                leading={<span className={k.stamp} data-state="claimed">يُثبت ادعاء</span>}
                trailing={
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate(`${ROUTES.M10_DETAILS}?course=devops`)}
                  >
                    عرض المحتوى
                  </Button>
                }
              />
            </LedgerList>
          </LedgerSection>

          {/* تنبيه قاعدة التحقق المعتمدة */}
          <section className={k.card} style={{ borderInlineStart: '4px solid var(--gap)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)', marginBottom: 'var(--s-2)' }}>
              <ShieldCheck size={18} color="var(--gap-text)" />
              <h2 className={k.h3} style={{ margin: 0 }}>
                قاعدة التحقق المعيارية
              </h2>
            </div>
            <p className={k.text} style={{ margin: 0, fontSize: 'var(--t-small)' }}>
              <strong>إكمال المسار التدريبي دليل مساعد فقط.</strong> لا تُعتبر أي شهادة أو تدريب بمفرده دليلاً نهائياً على إتقان المهارة (مستوى مثبت).
              الإثبات النهائي يتطلب: <strong>مشروعاً تطبيقياً حقيقياً</strong> أو <strong>تحدياً عملياً معتمداً</strong>، تماشياً مع مبدأ قُدرة: «الشهادة تُثبت إتمام التعلّم، والمشروع يُثبت الإتقان العملي».
            </p>
          </section>
        </>
      )}
    </div>
  );
};

export default M10OverviewPage;
