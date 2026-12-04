import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/Button';
import { PageHeader } from '../../../components/patterns/PageHeader';
import { ROUTES } from '../../../constants/routes';
import k from '../../../components/patterns/PageKit.module.css';
import { ArrowLeft, BookOpen, Clock, ShieldCheck, Sparkles, Target } from 'lucide-react';

export const M10EmptyPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className={`${k.page} ${k.narrow}`} dir="rtl">
      <PageHeader
        back={{
          label: 'العودة لمسارات التعلم',
          onClick: () => navigate(ROUTES.M10_OVERVIEW),
        }}
        title="لا توجد مسارات تدريبية مسجلة حالياً"
        description="واجهة توجيهية لبدء حلقة التعلم الموجه بناءً على الفجوات المهارية الحقيقية في ملفك المهني."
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
          <BookOpen size={32} />
        </div>

        <h2 className={k.h2} style={{ marginBottom: 'var(--s-2)' }}>
          لا توجد دورات — اختر فجوة لنقترح مسارات موجهة
        </h2>
        <p className={k.text} style={{ margin: '0 auto var(--s-6)', maxWidth: '48ch' }}>
          لا توجد دورات مسجلة في خطتك حالياً. يقترح النظام دورات ومسارات موجهة خصيصاً لسد فجواتك النشطة،
          تتضمن مشروعاً تطبيقياً مدمجاً ينتج دليلاً موثقاً عند الإنجاز.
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
            <Clock size={16} color="var(--proof-text)" />
            مشروع تطبيقي مدمج
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 'var(--t-small)', color: 'var(--ink)' }}>
            <ShieldCheck size={16} color="var(--proof-text)" />
            إثبات نهائي بمشروع معتمد
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 'var(--t-small)', color: 'var(--proof-text)' }}>
            <Sparkles size={16} color="var(--proof-text)" />
            تفسير شفاف لكل توصية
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
          كيف تعمل حلقة التعلم في قُدرة؟
        </h3>
        <ol className={k.list} style={{ gap: 'var(--s-3)' }}>
          <li style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--s-3)' }}>
            <span className={k.stamp} data-state="proven">1</span>
            <span className={k.text}>اختر فجوة مهارية نشطة من صفحة <strong>الفجوات المهنية</strong>.</span>
          </li>
          <li style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--s-3)' }}>
            <span className={k.stamp} data-state="proven">2</span>
            <span className={k.text}>يقترح النظام مسارات تعليمية موثوقة ذات مشروع تطبيقي مدمج.</span>
          </li>
          <li style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--s-3)' }}>
            <span className={k.stamp} data-state="proven">3</span>
            <span className={k.text}>أكمل وحدات المسار وأنجز التحدي البرمجي النهائي.</span>
          </li>
          <li style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--s-3)' }}>
            <span className={k.stamp} data-state="proven">4</span>
            <span className={k.text}>يتم توثيق المشروع كدليل معتمد يرفع ثقة المهارة من ادعاء إلى إثبات.</span>
          </li>
        </ol>
      </section>
    </div>
  );
};

export default M10EmptyPage;
