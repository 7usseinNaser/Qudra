import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/Button';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { ROUTES } from '../../../constants/routes';
import k from '../../../components/patterns/PageKit.module.css';
import { ArrowLeft, Calendar, Mic, Sparkles, Target, UserCheck } from 'lucide-react';

export const M12EmptyPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className={`${k.page} ${k.narrow}`} dir="rtl">
      <PageHeader
        back={{
          label: 'العودة للمقابلات الشفوية',
          onClick: () => navigate(ROUTES.M12_OVERVIEW),
        }}
        title="لا توجد مقابلات مجدولة حالياً"
        description="واجهة توجيهية هادئة لبدء التحقق الشفهي مع خبراء تقنيين معتمدين لسد فجواتك المهارية."
      />

      <section className={k.card} style={{ textAlign: 'center', padding: 'var(--s-8) var(--s-6)' }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            background: 'var(--proof-tint)',
            display: 'grid',
            placeItems: 'center',
            color: 'var(--proof-text)',
            margin: '0 auto var(--s-4)',
          }}
        >
          <Mic size={32} />
        </div>

        <h2 className={k.h2} style={{ marginBottom: 'var(--s-2)' }}>
          لا توجد مقابلات مجدولة — اختر فجوة لجدولة تحقق شفهي
        </h2>
        <p className={k.text} style={{ margin: '0 auto var(--s-6)', maxWidth: '48ch' }}>
          لا توجد جلسات تقييم شفهية في خطتك حالياً. يقترح النظام خبراء معتمدين في مجالك لمناقشة التصميم المعماري لسد فجواتك، مع إصدار تقرير تقييم تفصيلي.
        </p>

        <div
          style={{
            display: 'flex',
            gap: 'var(--s-4)',
            justifyContent: 'center',
            flexWrap: 'wrap',
            margin: '0 auto var(--s-6)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 'var(--t-small)', color: 'var(--ink)' }}>
            <Target size={16} color="var(--proof-text)" />
            موجهة لسد فجواتك
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 'var(--t-small)', color: 'var(--ink)' }}>
            <Calendar size={16} color="var(--proof-text)" />
            مواعيد مرنة ومناسبة
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 'var(--t-small)', color: 'var(--ink)' }}>
            <UserCheck size={16} color="var(--proof-text)" />
            خبراء معتمدون فقط
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 'var(--t-small)', color: 'var(--ink)' }}>
            <Sparkles size={16} color="var(--proof-text)" />
            تفسير شفاف للتوصية
          </span>
        </div>

        <Button
          variant="proof"
          size="lg"
          onClick={() => navigate(ROUTES.GAPS)}
          rightIcon={<ArrowLeft size={18} />}
        >
          الانتقال للفجوات المهنية لاختيار واحدة ←
        </Button>
      </section>

      <section className={k.card} style={{ borderInlineStart: '4px solid var(--proof)' }}>
        <h3 className={k.h3} style={{ marginBottom: 'var(--s-3)' }}>
          كيف تعمل حلقة التحقق الشفهي في قُدرة؟
        </h3>
        <ol className={k.list} style={{ gap: 'var(--s-3)' }}>
          <li style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--s-3)' }}>
            <span className={k.stamp} data-state="proven">1</span>
            <span className={k.text}>اختر فجوة مهارية نشطة من صفحة <strong>الفجوات المهنية</strong> أو خريطة القدرات.</span>
          </li>
          <li style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--s-3)' }}>
            <span className={k.stamp} data-state="proven">2</span>
            <span className={k.text}>يقترح النظام خبراء تقنيين معتمدين في التخصص مع تحديد موعد مناسب.</span>
          </li>
          <li style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--s-3)' }}>
            <span className={k.stamp} data-state="proven">3</span>
            <span className={k.text}>انعقاد جلسة المقابلة ومناقشة المعمارية وحلول المشكلات.</span>
          </li>
          <li style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--s-3)' }}>
            <span className={k.stamp} data-state="proven">4</span>
            <span className={k.text}>إصدار تقرير التقييم المعماري وتوثيق مستوى «مراجعة خبير معتمد» في ملفك.</span>
          </li>
        </ol>
      </section>
    </div>
  );
};

export default M12EmptyPage;
