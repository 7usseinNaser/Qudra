import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './m17.module.css';
import { Target, ArrowRight, ShieldCheck, GitBranch } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';

export const M17EmptyPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container} dir="rtl">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <button
          type="button"
          className="btn ghost sm"
          onClick={() => navigate(ROUTES.M17_OVERVIEW)}
        >
          <ArrowRight size={15} aria-hidden="true" /> العودة للفرص
        </button>
      </div>

      <div className={styles.emptyState}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--surface-2)', display: 'grid', placeItems: 'center', color: 'var(--proof-text)', margin: '0 auto 1.25rem' }}>
          <Target size={28} aria-hidden="true" />
        </div>
        <h1 className={styles.emptyTitle}>لا توجد فرص مطابقة حالياً</h1>
        <p className={styles.emptyDesc}>
          المحرك يطابق الفرص بناءً على أدلتك المثبتة لا الادعاءات الذاتية. أضف أدلة جديدة إلى ملفك لتظهر لك الفرص المتوافقة بدقة.
        </p>

        <div style={{ textAlign: 'right', margin: '2rem 0', display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: '540px', marginInline: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.85rem 1rem', background: 'var(--surface-2)', border: '1px solid var(--line-soft)', borderRadius: '10px' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '28px', height: '28px', borderRadius: '50%', background: 'var(--proof)', color: 'var(--surface)', fontWeight: 700, fontSize: '0.85rem' }}>1</span>
            <div>
              <div style={{ fontWeight: 600, color: 'var(--ink)' }}>اربط GitHub وامسح مستودعاتك</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--ink-2)' }}>استخراج القدرات البرمجية من كودك الحقيقي واختباراته</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.85rem 1rem', background: 'var(--surface-2)', border: '1px solid var(--line-soft)', borderRadius: '10px' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '28px', height: '28px', borderRadius: '50%', background: 'var(--proof)', color: 'var(--surface)', fontWeight: 700, fontSize: '0.85rem' }}>2</span>
            <div>
              <div style={{ fontWeight: 600, color: 'var(--ink)' }}>وثّق مشاريعك الإنتاجية</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--ink-2)' }}>إرفاق روابط وأدلة تسليم معتمدة من جهات عمل سابقة</div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.5rem' }}>
          <button type="button" className="btn" onClick={() => navigate('/profile/sources/github')}>
            <GitBranch size={16} aria-hidden="true" /> ربط GitHub والمسح
          </button>
          <button type="button" className="btn ghost" onClick={() => navigate('/profile/master')}>
            <ShieldCheck size={16} aria-hidden="true" /> استعراض ملفك المهاري
          </button>
          <button type="button" className="btn ghost" onClick={() => navigate(ROUTES.M17_OVERVIEW)}>
            تصفح جميع الفرص المتاحة
          </button>
        </div>
      </div>
    </div>
  );
};

export default M17EmptyPage;
