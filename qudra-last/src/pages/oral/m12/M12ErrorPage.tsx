import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/Button';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { ROUTES } from '../../../constants/routes';
import k from '../../../components/patterns/PageKit.module.css';
import styles from './m12.module.css';
import { AlertCircle, ArrowLeft, RefreshCw, Shield, UserCheck } from 'lucide-react';

type ErrorType =
  | 'expert_unavailable'
  | 'scheduling_conflict'
  | 'recording_failed'
  | 'analysis_failed'
  | 'network'
  | 'unknown';

const ERROR_TYPES: Record<
  ErrorType,
  { title: string; description: string; suggestedAction?: string }
> = {
  expert_unavailable: {
    title: 'الخبير المراجع غير متاح حالياً',
    description: 'الخبير المعين للجلسة غير متاح في الوقت الحالي. يمكنك إعادة إسناد المقابلة لخبير بديل معتمد في نفس التخصص.',
    suggestedAction: 'إعادة إسناد لخبير بديل',
  },
  scheduling_conflict: {
    title: 'تعارض في المواعيد المحددة',
    description: 'الموعد المحدد يتعارض مع التزامات أخرى مجدولة. يمكنك اختيار موعد بديل متاح للطرفين.',
    suggestedAction: 'اختيار موعد بديل',
  },
  recording_failed: {
    title: 'تعذر توثيق الجلسة صوتياً',
    description: 'تعذر تسجيل الجلسة الصوتية تقنياً. تم الاحتفاظ بنموذج التقييم اليدوي وملاحظات الخبير كتابياً.',
    suggestedAction: 'متابعة التقييم الكتابي',
  },
  analysis_failed: {
    title: 'تعذر معالجة تقرير التقييم الآلي',
    description: 'تعذر توليد ملخص التقرير الآلي للجلسة. سيقوم المراجع المعتمد برفع التقييم يدوياً.',
    suggestedAction: 'اعتماد التقييم اليدوي',
  },
  network: {
    title: 'انقطاع الاتصال بالشبكة',
    description: 'انقطع الاتصال بخدمة الجدولة. تم حفظ بيانات الجلسة والملاحظات محلياً ويمكن استئنافها فور عودة الاتصال.',
  },
  unknown: {
    title: 'حدث خطأ غير متوقع',
    description: 'حدث خطأ أثناء معالجة الجلسة. يمكنك إعادة المحاولة أو التواصل مع الدعم الفني.',
  },
};

export const M12ErrorPage: React.FC = () => {
  const navigate = useNavigate();
  const [errorType, setErrorType] = useState<ErrorType>('unknown');
  const [retrying, setRetrying] = useState(false);

  const errorInfo = ERROR_TYPES[errorType];

  const handleRetry = async () => {
    setRetrying(true);
    await new Promise((res) => setTimeout(res, 800));
    setRetrying(false);
    navigate(ROUTES.M12_OVERVIEW);
  };

  const handleSuggestedAction = () => {
    navigate(ROUTES.M12_CREATE);
  };

  return (
    <div className={`${k.page} ${k.narrow}`} dir="rtl">
      <PageHeader
        back={{
          label: 'العودة للمقابلات الشفوية',
          onClick: () => navigate(ROUTES.M12_OVERVIEW),
        }}
        title="تعذر إتمام عملية المقابلة الشفوية"
        description="شاشة التعافي: توضيح السبب الفعلي بدون تخمين، خيارات الحفظ المحلي، وبدائل الجدولة المتاحة."
      />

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

          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--s-2)', flexWrap: 'wrap' }}>
              <h2 className={k.h2} style={{ margin: '0 0 var(--s-1)' }}>
                {errorInfo.title}
              </h2>
              <select
                className={styles.input}
                style={{ width: 'auto', minHeight: 36, padding: '0 var(--s-2)', fontSize: 'var(--t-small)' }}
                value={errorType}
                onChange={(e) => setErrorType(e.target.value as ErrorType)}
                aria-label="نوع الخطأ للاختبار"
              >
                <option value="expert_unavailable">خبير غير متاح</option>
                <option value="scheduling_conflict">تعارض مواعيد</option>
                <option value="recording_failed">تعذر التوثيق الصوتي</option>
                <option value="analysis_failed">تعذر التقرير الآلي</option>
                <option value="network">انقطاع الاتصال</option>
                <option value="unknown">خطأ غير معروف</option>
              </select>
            </div>
            <p className={k.text} style={{ margin: 0, fontSize: 'var(--t-small)' }}>
              {errorInfo.description}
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
            <strong>ضمان الحفظ المحلي:</strong> بيانات المقابلة، الأسئلة المخصصة، والملاحظات المدخلة محفوظة بأمان محلياً.
          </span>
        </div>

        <div className={k.actions} style={{ marginTop: 'var(--s-4)' }}>
          <Button
            variant="proof"
            size="md"
            onClick={handleRetry}
            loading={retrying}
            leftIcon={<RefreshCw size={15} />}
          >
            إعادة المحاولة الآن
          </Button>
          {errorInfo.suggestedAction && (
            <Button
              variant="outline"
              size="md"
              onClick={handleSuggestedAction}
              leftIcon={<UserCheck size={15} />}
            >
              {errorInfo.suggestedAction}
            </Button>
          )}
          <Button
            variant="ghost"
            size="md"
            onClick={() => navigate(ROUTES.M12_OVERVIEW)}
            rightIcon={<ArrowLeft size={15} />}
          >
            العودة للنظرة العامة
          </Button>
        </div>
      </section>
    </div>
  );
};

export default M12ErrorPage;
