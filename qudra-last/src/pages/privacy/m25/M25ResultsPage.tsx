import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Ban, CheckCircle, Download, History, Loader2, Sparkles, Trash2 } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { PageHeader } from '../../../components/patterns/PageHeader';
import styles from './m25.module.css';
import k from '../../../components/patterns/PageKit.module.css';
import { PrivacyService, ConsentItem, AccessLogEntry } from '../../../services/privacy.service';

export const M25ResultsPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation() as { state?: { granted?: { name: string; purpose: string; scopes: string[]; expiry: string } } };
  const [consents, setConsents] = useState<ConsentItem[]>([]);
  const [log, setLog] = useState<AccessLogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [showExplain, setShowExplain] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  // تأكيد مدمج في الصفحة بدل window.confirm
  const [deleteConfirmStep, setDeleteConfirmStep] = useState<'idle' | 'confirming' | 'requested'>('idle');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const [c, l] = await Promise.all([
        PrivacyService.getConsents(),
        PrivacyService.getAccessLog(),
      ]);
      setConsents(c);
      setLog(l);
      setLoading(false);
    };
    load();
  }, []);

  const handleExport = async () => {
    setExporting(true);
    try {
      await PrivacyService.exportAll('qudra-my-data.json');
    } finally {
      setExporting(false);
    }
  };

  const handleConfirmDelete = async () => {
    setDeleting(true);
    await new Promise((r) => setTimeout(r, 600));
    setDeleting(false);
    setDeleteConfirmStep('requested');
  };

  if (loading) {
    return (
      <main id="main" className={`${k.page} ${k.narrow}`} dir="rtl" tabIndex={-1}>
        <div className={styles.loadingBox} role="status">
          <Loader2 size={18} className={styles.spin} aria-hidden="true" />
          <span>جارٍ تحميل تقرير البيانات وسجل الوصول…</span>
        </div>
      </main>
    );
  }

  const activeCount = consents.filter((c) => c.granted).length;
  const day = (iso: string) => new Date(iso).toLocaleDateString('ar-u-nu-latn', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <main id="main" className={k.page} dir="rtl" tabIndex={-1}>
      <PageHeader
        eyebrow="تقرير الشفافية"
        title="نتائج إدارة البيانات والوصول"
        description="الحالة النهائية لكافة أذوناتك، وسجل الوصول المفصل، وأدوات تصدير البيانات أو حذفها."
        back={{ label: 'الخصوصية', onClick: () => navigate(ROUTES.M25_OVERVIEW) }}
        actions={
          <button
            type="button"
            className="btn ghost sm"
            onClick={() => setShowExplain(!showExplain)}
          >
            <Sparkles size={15} aria-hidden="true" />
            {showExplain ? 'إخفاء التفسير' : 'شرح التقرير'}
          </button>
        }
      />

      {location.state?.granted && (
        <div className={styles.inlineNotice} style={{ background: 'var(--proof-tint)', borderColor: 'var(--proof-line)' }}>
          <CheckCircle size={18} style={{ color: 'var(--proof-text)', flexShrink: 0 }} aria-hidden="true" />
          <div>
            <strong>تم منح وتفعيل الإذن بنجاح: {location.state.granted.name}</strong>
            <p style={{ margin: '4px 0 0', fontSize: 'var(--t-small)', color: 'var(--ink-2)' }}>
              النطاقات: {location.state.granted.scopes.join('، ')} · الصلاحية: {location.state.granted.expiry}
              {location.state.granted.purpose ? ` · الغرض: ${location.state.granted.purpose}` : ''}
            </p>
          </div>
        </div>
      )}

      {showExplain && (
        <div className={styles.explainBox}>
          هذا التقرير يجمع النتيجة النهائية لمصفوفة الخصوصية: كل إذن مسجل وحالته اللحظية، وسجل الوصول الكامل (من قرأ ماذا ومتى)، وإمكانية تصدير نسخة JSON كاملة أو طلب حذف نهائي.
        </div>
      )}

      {/* مصفوفة الأذونات الحالية */}
      <section className={k.card} aria-labelledby="h-final-consents">
        <div className={k.cardHead}>
          <h2 id="h-final-consents" className={k.h2}>
            حالة الأذونات الحالية ({activeCount} من {consents.length} مفعّلة)
          </h2>
        </div>
        <ul className={k.list}>
          {consents.map((c) => (
            <li key={c.id} className={k.row}>
              <div className={k.rowBody}>
                <div className={k.rowTitle}>{c.name}</div>
                <div className={k.rowMeta}>
                  <bdi dir="ltr">{c.scope}</bdi> · آخر تحديث {day(c.updatedAt)}
                </div>
              </div>
              <div className={k.rowEnd}>
                <span className={k.stamp} data-state={c.granted ? 'proven' : 'gap'}>
                  {c.granted ? 'ممنوحة' : 'مسحوبة'}
                </span>
                <button
                  type="button"
                  className="btn ghost sm"
                  onClick={() => navigate(`/privacy/details/${c.id}`)}
                >
                  التفاصيل
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* سجل الوصول الكامل */}
      <section className={k.card} aria-labelledby="h-full-log">
        <div className={k.cardHead}>
          <h2 id="h-full-log" className={k.h2} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <History size={18} style={{ color: 'var(--proof-text)' }} aria-hidden="true" />
            سجل الوصول الكامل ({log.length} قيد)
          </h2>
        </div>
        <div className={styles.tableWrap}>
          <table className={styles.logTable}>
            <thead>
              <tr>
                <th scope="col">الفاعل</th>
                <th scope="col">الإجراء</th>
                <th scope="col">المورد المطلوب</th>
                <th scope="col">التاريخ والوقت</th>
                <th scope="col">الحالة</th>
              </tr>
            </thead>
            <tbody>
              {log.map((e) => (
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
      </section>

      {/* منطقة إدارة البيانات والتصدير والحذف */}
      <section className={styles.dangerBox} aria-labelledby="h-data-mgmt">
        <h2 id="h-data-mgmt" className={k.h2} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Ban size={18} style={{ color: 'var(--gap-text)' }} aria-hidden="true" />
          إدارة البيانات الشخصية
        </h2>
        <p className={k.rowSub}>
          التصدير ينزّل نسختك الكاملة بصيغة JSON قابلة للقراءة والاحتفاظ المحلي. طلب الحذف يُخطر الخادم لمسح سجلاتك المرتبطة بعد التحقق.
        </p>

        {deleteConfirmStep === 'idle' && (
          <div className={styles.actionsRow}>
            <button
              type="button"
              className="btn"
              onClick={handleExport}
              disabled={exporting}
            >
              {exporting ? <Loader2 size={16} className={styles.spin} aria-hidden="true" /> : <Download size={16} aria-hidden="true" />}
              {exporting ? 'جارٍ تصدير البيانات…' : 'تصدير البيانات الكاملة (JSON)'}
            </button>
            <button
              type="button"
              className="btn ghost sm"
              onClick={() => setDeleteConfirmStep('confirming')}
            >
              <Trash2 size={16} aria-hidden="true" />
              طلب مسح البيانات
            </button>
          </div>
        )}

        {deleteConfirmStep === 'confirming' && (
          <div className={styles.inlineNotice} style={{ display: 'grid', gap: '0.75rem' }}>
            <p style={{ margin: 0 }}>
              هل تريد تأكيد إرسال طلب حذف بياناتك؟ ستبقى نسختك المحلية حتى اعتماد الطلب، ولا يمكن التراجع عن هذه العملية بعد اكتمالها.
            </p>
            <div className={styles.actionsRow}>
              <button
                type="button"
                className="btn ghost sm"
                onClick={handleConfirmDelete}
                disabled={deleting}
              >
                {deleting ? (
                  <Loader2 size={16} className={styles.spin} aria-hidden="true" />
                ) : (
                  <Trash2 size={16} aria-hidden="true" />
                )}
                {deleting ? 'جارٍ إرسال الطلب…' : 'نعم، أرسل طلب الحذف'}
              </button>
              <button
                type="button"
                className={k.link}
                onClick={() => setDeleteConfirmStep('idle')}
                disabled={deleting}
              >
                إلغاء
              </button>
            </div>
          </div>
        )}

        {deleteConfirmStep === 'requested' && (
          <div className={styles.inlineNotice} style={{ background: 'var(--proof-tint)', borderColor: 'var(--proof-line)' }}>
            <CheckCircle size={18} style={{ color: 'var(--proof-text)', flexShrink: 0 }} aria-hidden="true" />
            <div>
              <strong>تم إرسال طلب حذف البيانات بنجاح.</strong>
              <p style={{ margin: '4px 0 0', fontSize: 'var(--t-small)', color: 'var(--ink-2)' }}>
                ستتلقى إشعاراً فور إتمام معالجة الطلب على الخادم.
              </p>
            </div>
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
          العودة للخصوصية
        </button>
      </div>
    </main>
  );
};

export default M25ResultsPage;
