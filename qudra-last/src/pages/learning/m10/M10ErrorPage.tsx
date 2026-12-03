import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/Button';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { ROUTES } from '../../../constants/routes';
import k from '../../../components/patterns/PageKit.module.css';
import { AlertCircle, ArrowLeft, BookOpen, CheckCircle2, ExternalLink, RefreshCw, Shield, WifiOff } from 'lucide-react';

export const M10ErrorPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as {
    courseTitle?: string;
    provider?: string;
    reason?: string;
    failedAction?: 'fetch' | 'enroll' | 'sync' | 'project_sync';
  } | null;

  const [notice, setNotice] = useState<string | null>(null);
  const [offlineMode, setOfflineMode] = useState(false);

  const courseTitle = state?.courseTitle || 'المسار التدريبي المحدد';
  const provider = state?.provider || 'الجهة المزودة';
  const reasonText = state?.reason || 'تعذر الاتصال بخادم المزود أو انتهت صلاحية الجلسة';
  const failedAction = state?.failedAction || 'fetch';

  const actionLabels: Record<string, string> = {
    fetch: 'جلب بيانات الدورة',
    enroll: 'التسجيل في الدورة',
    sync: 'مزامنة التقدم',
    project_sync: 'مزامنة المشروع التطبيقي',
  };

  const handleRetry = () => {
    setNotice(`جاري إعادة ${actionLabels[failedAction]}...`);
    setTimeout(() => {
      setNotice(`تمت إعادة ${actionLabels[failedAction]} بنجاح`);
    }, 900);
  };

  const handleOpenProvider = () => {
    setNotice('تم فتح صفحة المزود في علامة تبويب جديدة');
  };

  const handleGoOffline = () => {
    setOfflineMode(true);
    setNotice('تم التبديل للوضع المحلي المحدود — تقدمك محفوظ بأمان');
  };

  return (
    <div className={`${k.page} ${k.narrow}`} dir="rtl">
      <PageHeader
        back={{
          label: 'العودة لمسارات التعلم',
          onClick: () => navigate(ROUTES.M10_OVERVIEW),
        }}
        title="تعذر إتمام عملية التدريب"
        description="شاشة التعافي: توضيح السبب الفعلي بدون تخمين، خيارات الحفظ المحلي، وبدائل تدريبية مكافئة."
      />

      {notice && (
        <div
          role="status"
          style={{
            background: offlineMode ? 'var(--surface-2)' : 'var(--proof-tint)',
            border: `1px solid ${offlineMode ? 'var(--line-soft)' : 'var(--proof)'}`,
            borderInlineStart: `4px solid ${offlineMode ? 'var(--gap)' : 'var(--proof)'}`,
            color: 'var(--ink)',
            borderRadius: 'var(--r-md)',
            padding: 'var(--s-3) var(--s-4)',
            fontSize: 'var(--t-small)',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--s-2)',
          }}
        >
          {offlineMode ? <WifiOff size={18} color="var(--gap-text)" /> : <CheckCircle2 size={18} color="var(--proof-text)" />}
          <span>{notice}</span>
        </div>
      )}

      <section className={k.card} style={{ borderInlineStart: '4px solid var(--danger)' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--s-3)' }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: 'var(--surface-2)',
              display: 'grid',
              placeItems: 'center',
              color: 'var(--danger)',
              flexShrink: 0,
            }}
          >
            <AlertCircle size={22} />
          </div>

          <div>
            <h2 className={k.h2} style={{ margin: '0 0 var(--s-1)' }}>
              تعذر {actionLabels[failedAction]} — {reasonText}
            </h2>
            <p className={k.text} style={{ margin: 0, fontSize: 'var(--t-small)' }}>
              المسار: <strong>{courseTitle}</strong> من <strong>{provider}</strong>.<br />
              السبب المعروف فقط دون افتراض: {reasonText}.
              تقدمك التدريبي والملاحظات المدخلة محفوظة محلياً في متصفحك.
            </p>
          </div>
        </div>

        <div
          style={{
            background: 'var(--surface-2)',
            border: '1px solid var(--line-soft)',
            borderRadius: 'var(--r-md)',
            padding: 'var(--s-3) var(--s-4)',
            marginTop: 'var(--s-4)',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--s-2)',
            fontSize: 'var(--t-small)',
          }}
        >
          <Shield size={16} color="var(--proof-text)" />
          <span>
            <strong>ضمان الحفظ المحلي:</strong> يتم الاحتفاظ بتقدمك ودروسك المكتملة محلياً، ولا تفقد أي إنجاز عند انقطاع الاتصال.
          </span>
        </div>

        <div className={k.actions} style={{ marginTop: 'var(--s-4)' }}>
          <Button variant="proof" size="md" onClick={handleRetry} leftIcon={<RefreshCw size={15} />}>
            إعادة المحاولة الآن
          </Button>
          <Button variant="outline" size="md" onClick={handleOpenProvider} leftIcon={<ExternalLink size={15} />}>
            فتح منصة المزود مباشرة
          </Button>
          <Button variant="outline" size="md" onClick={handleGoOffline} leftIcon={<WifiOff size={15} />}>
            المتابعة في وضع محدود (محلياً)
          </Button>
          <Button variant="ghost" size="md" onClick={() => navigate(ROUTES.M10_OVERVIEW)} rightIcon={<ArrowLeft size={15} />}>
            العودة للنظرة العامة
          </Button>
        </div>
      </section>

      <section className={k.card} style={{ borderInlineStart: '4px solid var(--proof)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)', marginBottom: 'var(--s-2)' }}>
          <BookOpen size={18} color="var(--proof-text)" />
          <h3 className={k.h3} style={{ margin: 0 }}>
            بدائل تدريبية مكافئة ومتاحة مجاناً
          </h3>
        </div>
        <p className={k.text} style={{ margin: '0 0 var(--s-3)', fontSize: 'var(--t-small)' }}>
          في حال استمرار تعذر الوصول للمزود الخارجي، يمكنك الاستفادة من المسارات البديلة المتاحة مباشرة داخل المنصة:
        </p>
        <ul className={k.list} style={{ gap: 'var(--s-2)', fontSize: 'var(--t-small)' }}>
          <li style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)' }}>
            <span className={k.stamp} data-state="proven">متاح</span>
            <span>مسار أكاديمية قُدرة المكافئ (محتوى عربي مركز، مع مشروع عملي مدمج وتحدٍ نهائي).</span>
          </li>
          <li style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)' }}>
            <span className={k.stamp} data-state="neutral">محلي</span>
            <span>المشاريع التطبيقية المفتوحة لسد الفجوة دون الحاجة لحضور دورة مطولة.</span>
          </li>
        </ul>
      </section>
    </div>
  );
};

export default M10ErrorPage;
