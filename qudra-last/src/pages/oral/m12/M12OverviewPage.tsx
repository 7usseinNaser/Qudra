import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QudraStore } from '../../../services/store';
import { Button } from '../../../components/ui/Button';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { LedgerSection, LedgerList, LedgerRow } from '../../../components/patterns/Ledger';
import { M12AnchorNav } from './M12AnchorNav';
import { ROUTES } from '../../../constants/routes';
import k from '../../../components/patterns/PageKit.module.css';
import { ArrowLeft, Info, Mic, ShieldCheck } from 'lucide-react';

export const M12OverviewPage: React.FC = () => {
  const navigate = useNavigate();
  const [showExplain, setShowExplain] = useState(false);

  const gaps = QudraStore.getGaps();
  const capabilities = QudraStore.getCapabilities();

  const activeGaps = gaps.filter((g) => g.status === 'OPEN');
  const primaryGap = activeGaps[0];

  return (
    <div className={k.page} dir="rtl">
      <PageHeader
        title="التحقق والتقييم الشفهي"
        description="جلسات تقييم تقنية شفهية مع خبراء معتمدين لمراجعة الفهم المعماري والقرارات الهندسية بمستوى مراجعة خبير معتمد."
        actions={
          <div style={{ display: 'flex', gap: 'var(--s-2)', flexWrap: 'wrap' }}>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowExplain(!showExplain)}
              leftIcon={<Info size={14} />}
            >
              {showExplain ? 'إخفاء التفسير' : 'اشرح لي: منهجية المقابلة'}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate(ROUTES.M12_CREATE)}
            >
              جدولة مقابلة جديدة
            </Button>
          </div>
        }
      />

      <M12AnchorNav />

      {showExplain && (
        <section className={k.card} aria-label="تفسير المنهجية">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)', marginBottom: 'var(--s-2)' }}>
            <Info size={16} color="var(--proof-text)" />
            <h2 className={k.h3} style={{ margin: 0, color: 'var(--proof-text)' }}>
              تفسير منهجية التحقق الشفهي
            </h2>
          </div>
          <p className={k.text} style={{ margin: 0, fontSize: 'var(--t-small)' }}>
            • <strong>مستوى الثقة:</strong> المقابلة الشفهية تمنح مستوى ثقة «مراجعة خبير معتمد». لا تمنح اعتماداً نهائياً (Proven) وحدها دون دليل برمجي موثق (كود، مشروع، اختبارات Passing).<br />
            • <strong>مراحل الجلسة:</strong> تحضير للأسئلة المنهجية، جلسة نقاش فني تفاعلي، ثم إصدار تقرير تقييم تفصيلي بقرار واضح.<br />
            • <strong>طبيعة الجلسات:</strong> يتم فحص ومراجعة طريقة التفكير البرمجي وهندسة المعمارية؛ والواجهة الحالية تُحاكي تدفق التقييم خطوة بخطوة.<br />
            • <strong>حق الاعتراض:</strong> كل تقييم قابل للاعتراض مع تقديم أدلة إضافية ليُعاد فحصه بواسطة مراجع مستقل.
          </p>
        </section>
      )}

      {activeGaps.length === 0 && capabilities.length === 0 ? (
        <section className={k.card} style={{ textAlign: 'center', padding: 'var(--s-8) var(--s-6)' }}>
          <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--surface-2)', display: 'grid', placeItems: 'center', color: 'var(--proof)', margin: '0 auto var(--s-3)' }}>
            <Mic size={28} />
          </div>
          <h2 className={k.h2} style={{ marginBottom: 'var(--s-2)' }}>
            لا توجد مقابلات مجدولة حالياً
          </h2>
          <p className={k.text} style={{ margin: '0 auto var(--s-5)', maxWidth: '52ch' }}>
            اختر فجوة مهارية أو قدرة قيد التطوير من ملفك المهني لجدولة جلسة تحقق شفهية مع خبير تقني معتمد.
          </p>
          <div className={k.actions} style={{ justifyContent: 'center' }}>
            <Button variant="proof" size="md" onClick={() => navigate(ROUTES.GAPS)} rightIcon={<ArrowLeft size={16} />}>
              الانتقال للفجوات لاختيار واحدة ←
            </Button>
            <Button variant="ghost" size="md" onClick={() => navigate(ROUTES.CAPABILITIES)}>
              استعراض خريطة القدرات
            </Button>
          </div>
        </section>
      ) : (
        <>
          {/* الكتلة القوية الوحيدة في الشاشة */}
          <section className={k.strong} aria-label="المقابلة القادمة">
            <span className={k.kicker}>الجلسة الشفهية القادمة</span>
            <h2 className={k.h2} style={{ margin: 0 }}>
              {primaryGap
                ? 'مقابلة هندسية: معمارية الواجهات واستراتيجيات الاختبار'
                : 'جلسة مراجعة معمارية النظم المتقدمة'}
            </h2>
            <p className={k.text} style={{ margin: 0 }}>
              {primaryGap
                ? `بناءً على فجوتك في «${primaryGap.description}»، تم تنظيم جلسة تقييم متخصصة مع خبير معتمد لمناقشة التصميم المعماري ومنهجيات الفحص الآلي.`
                : 'جلسة نقاش معمارية متخصصة لمراجعة عمق الحلول الهندسية وإصدار تقرير تقييم معتمد.'}
            </p>

            <div style={{ display: 'flex', gap: 'var(--s-4)', flexWrap: 'wrap', fontSize: 'var(--t-small)', color: 'var(--ink-2)' }}>
              <span>⏱️ المدة: 45 دقيقة</span>
              <span>📅 الموعد: غداً في 10:00 ص</span>
              <span>👤 المراجع: أحمد محمد (قائد فريق تقني)</span>
              <span>🛡️ مستوى الثقة: مراجعة خبير معتمد</span>
            </div>

            <div className={k.actions} style={{ marginTop: 'var(--s-2)' }}>
              <Button
                variant="proof"
                size="md"
                onClick={() => navigate(ROUTES.M12_DETAILS)}
                rightIcon={<ArrowLeft size={16} />}
              >
                عرض تفاصيل الجلسة والتحضير
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate(ROUTES.M12_CREATE)}
              >
                طلب إعادة جدولة
              </Button>
            </div>
          </section>

          {/* شريط الإحصائيات القياسي */}
          <section className={k.stats} aria-label="مؤشرات التحقق الشفهي">
            <div className={k.stat}>
              <span className={k.statNum}>{primaryGap ? '2' : '0'}</span>
              <span className={k.statLabel}>مقابلات مجدولة هذا الشهر</span>
            </div>
            <div className={k.stat}>
              <span className={k.statNum}>5</span>
              <span className={k.statLabel}>مقابلات منجزة ومعتمدة</span>
            </div>
            <div className={k.stat}>
              <span className={k.statNum} style={{ color: 'var(--proof-text)' }}>92%</span>
              <span className={k.statLabel}>معدل الحضور والالتزام</span>
            </div>
            <div className={k.stat}>
              <span className={k.statNum} style={{ color: 'var(--proof-text)' }}>68%</span>
              <span className={k.statLabel}>معدل اجتياز التقييم الشفهي</span>
            </div>
          </section>

          {/* قائمة الجلسات بنمط Ledger */}
          <LedgerSection
            title="جلسات التحقق الشفهي المجدولة"
            count={3}
            action={
              <button
                type="button"
                className={k.link}
                onClick={() => navigate(ROUTES.M12_RESULTS)}
              >
                عرض سجل النتائج ←
              </button>
            }
          >
            <LedgerList label="جلسات التقييم">
              <LedgerRow
                primary="مقابلة هندسية: معمارية الواجهات واستراتيجيات الاختبار"
                secondary="الخبير: أحمد محمد · 45 دقيقة · غداً في 10:00 ص · الفجوة: أدلة الاختبارات"
                leading={<span className={k.stamp} data-state="gap">مجدولة</span>}
                trailing={
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate(ROUTES.M12_DETAILS)}
                  >
                    عرض التفاصيل
                  </Button>
                }
              />
              <LedgerRow
                primary="مراجعة تقنية: معمارية البنية الخلفية وقواعد البيانات"
                secondary="الخبير: سارة أحمد · 60 دقيقة · مكتملة بنجاح · النتيجة: 87% (اجتياز)"
                leading={<span className={k.stamp} data-state="proven">ناجح</span>}
                trailing={
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate(ROUTES.M12_RESULTS)}
                  >
                    عرض التقرير
                  </Button>
                }
              />
              <LedgerRow
                primary="مناقشة معمارية: تصميم النظم وتوزيع الأحمال (System Design)"
                secondary="الخبير: د. محمد علي · 60 دقيقة · الأسبوع القادم · الفجوة: معمارية النظم"
                leading={<span className={k.stamp} data-state="neutral">مجدولة</span>}
                trailing={
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate(ROUTES.M12_DETAILS)}
                  >
                    عرض التفاصيل
                  </Button>
                }
              />
            </LedgerList>
          </LedgerSection>

          {/* تنبيه قاعدة التحقق المعيارية */}
          <section className={k.card} style={{ borderInlineStart: '4px solid var(--gap)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)', marginBottom: 'var(--s-2)' }}>
              <ShieldCheck size={18} color="var(--gap-text)" />
              <h2 className={k.h3} style={{ margin: 0 }}>
                قاعدة التحقق المعيارية
              </h2>
            </div>
            <p className={k.text} style={{ margin: 0, fontSize: 'var(--t-small)' }}>
              <strong>المقابلة الشفهية تمنح مستوى ثقة «مراجعة خبير معتمد».</strong> لا تُعتبر المقابلة بمفردها إثباتاً نهائياً للمهارة (مستوى مثبت).
              الإثبات النهائي يتطلب: <strong>مشروعاً تطبيقياً ملموساً</strong> أو <strong>كوداً برمجياً مدققاً باختبارات آلية</strong>.
              المقابلة تُثبت الفهم المعماري والقدرة على التحليل، بينما الكود المفتوح والمشاريع تُثبت الإتقان التنفيذي.
            </p>
          </section>
        </>
      )}
    </div>
  );
};

export default M12OverviewPage;
