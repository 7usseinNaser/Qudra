import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Ban, CheckCircle, History, Loader2, ShieldCheck, Sparkles } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { PageHeader } from '../../../components/patterns/PageHeader';
import styles from './m25.module.css';
import k from '../../../components/patterns/PageKit.module.css';
import { PrivacyService, ConsentItem, AccessLogEntry } from '../../../services/privacy.service';

export const M25DetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [consent, setConsent] = useState<ConsentItem | null>(null);
  const [log, setLog] = useState<AccessLogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [showExplain, setShowExplain] = useState(false);
  const [toggling, setToggling] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const [consents, entries] = await Promise.all([
        PrivacyService.getConsents(),
        PrivacyService.getAccessLog(),
      ]);
      setConsent(consents.find((c) => c.id === id) || null);
      setLog(entries);
      setLoading(false);
    };
    load();
  }, [id]);

  const handleToggle = async () => {
    if (!consent) return;
    setToggling(true);
    const updated = await PrivacyService.setConsent(consent.id, !consent.granted);
    setConsent(updated.find((c) => c.id === consent.id) || null);
    setToggling(false);
  };

  if (loading) {
    return (
      <main id="main" className={`${k.page} ${k.narrow}`} dir="rtl" tabIndex={-1}>
        <div className={styles.loadingBox} role="status">
          <Loader2 size={18} className={styles.spin} aria-hidden="true" />
          <span>جارٍ تحميل تفاصيل الإذن…</span>
        </div>
      </main>
    );
  }

  if (!consent) {
    return (
      <main id="main" className={`${k.page} ${k.narrow}`} dir="rtl" tabIndex={-1}>
        <div className={k.empty}>
          <ShieldCheck size={48} aria-hidden="true" style={{ color: 'var(--ink-3)' }} />
          <h2 className={k.h2}>الإذن غير موجود</h2>
          <p className={k.muted}>تعذر العثور على الإذن المطلوب.</p>
          <button type="button" className="btn" onClick={() => navigate(ROUTES.M25_OVERVIEW)}>
            العودة للخصوصية
          </button>
        </div>
      </main>
    );
  }

  const related = log.filter((e) => e.resource.includes(consent.scope) || e.resource.includes(consent.id));
  const day = (iso: string) => new Date(iso).toLocaleDateString('ar-u-nu-latn', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <main id="main" className={k.page} dir="rtl" tabIndex={-1}>
      <PageHeader
        eyebrow="تفاصيل الإذن والتحكم"
        title={consent.name}
        description={consent.description}
        back={{ label: 'الخصوصية', onClick: () => navigate(ROUTES.M25_OVERVIEW) }}
        actions={
          <div className={styles.actionsRow}>
            <button
              type="button"
              className="btn ghost sm"
              onClick={() => setShowExplain(!showExplain)}
            >
              <Sparkles size={15} aria-hidden="true" />
              {showExplain ? 'إخفاء التفسير' : 'اشرح لي هذا الإذن'}
            </button>
            <button
              type="button"
              className={consent.granted ? 'btn ghost sm' : 'btn sm'}
              onClick={handleToggle}
              disabled={toggling}
            >
              {toggling ? (
                <Loader2 size={15} className={styles.spin} aria-hidden="true" />
              ) : consent.granted ? (
                <Ban size={15} aria-hidden="true" />
              ) : (
                <CheckCircle size={15} aria-hidden="true" />
              )}
              {toggling ? 'جارٍ التحديث…' : consent.granted ? 'سحب الإذن فوراً' : 'منح هذا الإذن'}
            </button>
          </div>
        }
      />

      {showExplain && (
        <div className={styles.explainBox}>
          هذا الإذن يغطي النطاق التقني <bdi dir="ltr" style={{ fontFamily: 'var(--f-mono, monospace)', fontWeight: 700 }}>{consent.scope}</bdi>.
          الحالة الحالية: <strong>{consent.granted ? 'ممنوحة ومفعّلة' : 'مسحوبة وغير مفعّلة'}</strong> (آخر تحديث: {day(consent.updatedAt)}).
          سحب الإذن يسري فوراً على كافة استعلامات المطابقة والأنظمة المرتبطة دون أي مهلة انتظار.
        </div>
      )}

      {/* بطاقات الإحصاءات والمقاييس */}
      <div className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <span className={styles.metricLabel}>الحالة الحالية</span>
          <div style={{ marginTop: '4px' }}>
            <span className={k.stamp} data-state={consent.granted ? 'proven' : 'gap'}>
              {consent.granted ? 'ممنوحة ومفعّلة' : 'مسحوبة'}
            </span>
          </div>
        </div>
        <div className={styles.metricCard}>
          <span className={styles.metricLabel}>النطاق البرمجي</span>
          <span className={styles.metricValue} style={{ fontSize: 'var(--t-body)', fontFamily: 'var(--f-mono, monospace)', direction: 'ltr' }}>
            {consent.scope}
          </span>
        </div>
        <div className={styles.metricCard}>
          <span className={styles.metricLabel}>عمليات الوصول المسجلة</span>
          <span className={styles.metricValue}>
            <span className="num">{related.length}</span>
          </span>
        </div>
      </div>

      {/* سجل الوصول المرتبط */}
      <section className={k.card} aria-labelledby="h-related">
        <div className={k.cardHead}>
          <div>
            <h2 id="h-related" className={k.h2} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <History size={18} style={{ color: 'var(--proof-text)' }} aria-hidden="true" />
              الوصولات المرتبطة بهذا الإذن
            </h2>
            <p className={k.sub}>سجل الشفافية للعمليات التي طلبت أو استخدمت هذا النطاق.</p>
          </div>
        </div>

        {related.length > 0 ? (
          <div className={styles.tableWrap}>
            <table className={styles.logTable}>
              <thead>
                <tr>
                  <th scope="col">الفاعل</th>
                  <th scope="col">الإجراء</th>
                  <th scope="col">المورد</th>
                  <th scope="col">التاريخ</th>
                  <th scope="col">الحالة</th>
                </tr>
              </thead>
              <tbody>
                {related.map((e) => (
                  <tr key={e.id}>
                    <td><strong>{e.actor}</strong></td>
                    <td>{e.action}</td>
                    <td className={styles.monoCell}>{e.resource}</td>
                    <td>{day(e.at)}</td>
                    <td>
                      <span className={k.stamp} data-state={e.result === 'allowed' ? 'proven' : 'gap'}>
                        {e.result === 'allowed' ? 'سُمح' : 'رُفض'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className={k.empty}>
            <p className={k.muted}>لا توجد أي عمليات وصول مسجلة لهذا النطاق حتى الآن.</p>
          </div>
        )}
      </section>

      <div className={styles.actionsRow}>
        <button
          type="button"
          className="btn ghost sm"
          onClick={() => navigate(ROUTES.M25_OVERVIEW)}
        >
          <ArrowLeft size={15} aria-hidden="true" />
          العودة لقائمة الخصوصية
        </button>
      </div>
    </main>
  );
};

export default M25DetailsPage;
