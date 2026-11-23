import React from 'react';
import { ShieldCheck, PlusCircle } from 'lucide-react';
import k from '../../../components/patterns/PageKit.module.css';

interface M25EmptyPageProps {
  onCreateClick?: () => void;
}

export const M25EmptyPage: React.FC<M25EmptyPageProps> = ({ onCreateClick }) => {
  return (
    <div className={k.empty} style={{ padding: 'var(--s-10) var(--s-6)' }}>
      <ShieldCheck size={56} style={{ color: 'var(--ink-3)' }} aria-hidden="true" />
      <h2 className={k.h2}>لا توجد أذونات مسجلة</h2>
      <p className={k.muted} style={{ maxWidth: '50ch', lineHeight: 1.8 }}>
        لم تمنح أي أذونات بعد. يمكنك إنشاء إذن وصول جديد وتحديد النطاق والغرض ومدة الصلاحية، وستظهر هنا مع مفاتيح تحكم فورية وسجل وصول موثّق.
      </p>
      {onCreateClick && (
        <button
          type="button"
          className="btn"
          onClick={onCreateClick}
        >
          <PlusCircle size={16} aria-hidden="true" />
          منح إذن جديد
        </button>
      )}
    </div>
  );
};

export default M25EmptyPage;
