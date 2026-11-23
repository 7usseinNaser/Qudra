import React from 'react';
import { AlertCircle, RefreshCw, ArrowLeft, ShieldCheck } from 'lucide-react';
import styles from './m25.module.css';
import k from '../../../components/patterns/PageKit.module.css';

interface M25ErrorPageProps {
  message?: string;
  onRetry?: () => void;
  onBack?: () => void;
}

export const M25ErrorPage: React.FC<M25ErrorPageProps> = ({
  message = 'تعذر تحميل بيانات الخصوصية. إعداداتك وأذوناتك محفوظة محلياً ويمكنك إعادة المحاولة.',
  onRetry,
  onBack,
}) => {
  return (
    <div className={k.empty} style={{ padding: 'var(--s-10) var(--s-6)', maxWidth: '640px', marginInline: 'auto' }}>
      <AlertCircle size={56} style={{ color: 'var(--gap-text)' }} aria-hidden="true" />
      <h2 className={k.h2}>تعذر تحميل إعدادات الخصوصية</h2>
      <p className={k.muted} style={{ lineHeight: 1.8 }}>{message}</p>

      <div className={styles.actionsRow} style={{ marginTop: 'var(--s-2)' }}>
        <button
          type="button"
          className="btn"
          onClick={onRetry || (() => window.location.reload())}
        >
          <RefreshCw size={15} aria-hidden="true" />
          إعادة المحاولة
        </button>
        <button
          type="button"
          className="btn ghost sm"
          onClick={onBack || (() => window.history.back())}
        >
          <ArrowLeft size={15} aria-hidden="true" />
          العودة
        </button>
      </div>

      <div className={styles.explainBox} style={{ marginTop: 'var(--s-6)', textAlign: 'start', width: '100%' }}>
        <h4 style={{ margin: '0 0 var(--s-2)', fontSize: 'var(--t-small)', fontWeight: 700, color: 'var(--ink)', display: 'flex', alignItems: 'center', gap: 6 }}>
          <ShieldCheck size={16} style={{ color: 'var(--proof-text)' }} aria-hidden="true" />
          ضمانات الخصوصية:
        </h4>
        <ul style={{ margin: 0, paddingInlineStart: 'var(--s-4)', lineHeight: 1.8, fontSize: 'var(--t-micro)' }}>
          <li>سحب الأذونات يسري محلياً فوراً حتى عند انقطاع الاتصال.</li>
          <li>تصدير البيانات يعمل من النسخة المحلية المحفوظة في أي وقت.</li>
          <li>بياناتك وأذوناتك السابقة تظل محمية ولا يتم إعادة تعيينها.</li>
        </ul>
      </div>
    </div>
  );
};

export default M25ErrorPage;
