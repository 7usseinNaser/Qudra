import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Ban, CheckCircle, Download, Loader2, PlusCircle, ShieldCheck, XCircle } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { PageHeader } from '../../../components/patterns/PageHeader';
import styles from './m25.module.css';
import k from '../../../components/patterns/PageKit.module.css';
import { M25EmptyPage } from './M25EmptyPage';
import { PrivacyService, ConsentItem, AccessLogEntry } from '../../../services/privacy.service';

export const M25OverviewPage: React.FC = () => {
  const navigate = useNavigate();
  const [consents, setConsents] = useState<ConsentItem[]>([]);
  const [log, setLog] = useState<AccessLogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [revokingAll, setRevokingAll] = useState(false);
  const [toggling, setToggling] = useState<string | null>(null);
  // تأكيد مدمج في الصفحة دون استخدام window.confirm
  const [confirmRevoke, setConfirmRevoke] = useState(false);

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

  const handleToggle = async (id: string, granted: boolean) => {
    setToggling(id);
    const updated = await PrivacyService.setConsent(id, !granted);
    setConsents(updated);
    setToggling(null);
  };

  const handleRevokeAll = async () => {
    setConfirmRevoke(false);
    setRevokingAll(true);
    const updated = await PrivacyService.revokeAll();
    setConsents(updated);
    setRevokingAll(false);
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      await PrivacyService.exportAll('qudra-my-data.json');
    } finally {
      setExporting(false);
    }
  };

  if (loading) {
    return (
      <main id="main" className={`${k.page} ${k.narrow}`} dir="rtl" tabIndex={-1}>
        <div className={styles.loadingBox} role="status">
          <Loader2 size={18} className={styles.spin} aria-hidden="true" />
          <span>جارٍ تحميل إعدادات الخصوصية…</span>
        </div>
      </main>
    );
  }

  if (consents.length === 0) {
    return (
      <main id="main" className={`${k.page} ${k.narrow}`} dir="rtl" tabIndex={-1}>
        <M25EmptyPage onCreateClick={() => navigate(ROUTES.M25_CREATE)} />
      </main>
    );
  }

  const granted = consents.filter((c) => c.granted).length;
  const deniedAccess = log.filter((e) => e.result === 'denied').length;
  const day = (iso: string) => new Date(iso).toLocaleDateString('ar-u-nu-latn', { day: 'numeric', month: 'short' });

  return (
    <main id="main" className={k.page} dir="rtl" tabIndex={-1}>
      <PageHeader
        title="الخصوصية وإدارة البيانات"
        description="أنت تقرّر من يقرأ بياناتك ولماذا. أي إذن تسحبه يتوقف مفعوله فوراً دون تأخير."
        back={{ label: 'الإعدادات', onClick: () => navigate(ROUTES.SETTINGS) }}
        actions={
          <Link to={ROUTES.M25_CREATE} className="btn ghost sm">
            <PlusCircle size={15} aria-hidden="true" />
            منح إذن جديد
          </Link>
        }
      />

      <div className={k.split}>
        <div className={k.main}>
          {/* قسم مفاتيح الأذونات */}
          <section className={k.card} aria-labelledby="h-consents">
            <div className={k.cardHead}>
              <h2 id="h-consents" className={k.h2}>الأذونات ومفاتيح التحكم</h2>
              <span className={k.muted}>
                <span className="num" style={{ display: 'inline' }}>{granted}</span> من <span className="num" style={{ display: 'inline' }}>{consents.length}</span> مفعّلة
              </span>
            </div>
            <ul className={k.list}>
              {consents.map((c) => (
                <li key={c.id} className={k.row}>
                  <div className={k.rowBody}>
                    <div className={k.rowTitle}>{c.name}</div>
                    <p className={k.rowSub}>{c.description}</p>
                    <div className={k.rowMeta}>
                      آخر تحديث {day(c.updatedAt)} · <Link to={`/privacy/details/${c.id}`} className={k.link} style={{ fontSize: 'inherit' }}>التفاصيل والشفافية</Link>
                    </div>
                  </div>
                  <div className={k.rowEnd}>
                    <button
                      type="button"
                      className={k.switch}
                      role="switch"
                      aria-checked={c.granted}
                      aria-label={`${c.granted ? 'اسحب' : 'امنح'} إذن ${c.name}`}
                      disabled={toggling === c.id}
                      onClick={() => handleToggle(c.id, c.granted)}
                    >
                      <span aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* قسم من قرأ بياناتك */}
          <section className={k.card} aria-labelledby="h-log">
            <div className={k.cardHead}>
              <div>
                <h2 id="h-log" className={k.h2}>من قرأ بياناتك؟</h2>
                <p className={k.sub}>كل عملية وصول تُسجّل بشفافية كاملة: الفاعل، والبيانات، والوقت.</p>
              </div>
              <Link to={ROUTES.M25_RESULTS} className={k.link}>
                السجل كاملاً <ArrowLeft size={14} aria-hidden="true" />
              </Link>
            </div>
            <ul className={k.list}>
              {log.slice(0, 5).map((e) => (
                <li key={e.id} className={k.row}>
                  <span className={k.rowIcon} data-state={e.result === 'allowed' ? 'proven' : 'gap'} aria-hidden="true">
                    {e.result === 'allowed' ? <CheckCircle size={18} /> : <XCircle size={18} />}
                  </span>
                  <div className={k.rowBody}>
                    <div className={k.rowTitle}>{e.actor}</div>
                    <div className={k.rowMeta}>{e.action} · <bdi dir="ltr">{e.resource}</bdi> · {day(e.at)}</div>
                  </div>
                  <div className={k.rowEnd}>
                    <span className={k.stamp} data-state={e.result === 'allowed' ? 'proven' : 'gap'}>
                      {e.result === 'allowed' ? 'سُمح' : 'رُفض'}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* العمود الجانبي */}
        <aside className={k.rail} aria-label="حقوقك وبياناتك">
          {/* السطح القوي الوحيد على الشاشة */}
          <div className={k.strong}>
            <span className={k.kicker} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <ShieldCheck size={15} aria-hidden="true" /> بياناتك ملكك
            </span>
            <p className={k.h2}>نزّل نسخة كاملة منها متى شئت.</p>
            <p className={k.rowSub}>
              ملف واحد منظم بصيغة قياسية يحوي ملفك وأدلتك وسجل الوصول الكامل.
              {deniedAccess > 0 && (
                <> تم رفض <span className="num" style={{ display: 'inline' }}>{deniedAccess}</span> محاولات وصول غير مصرح بها.</>
              )}
            </p>
            <button type="button" className="btn" onClick={handleExport} disabled={exporting}>
              {exporting ? <Loader2 size={16} className={styles.spin} aria-hidden="true" /> : <Download size={16} aria-hidden="true" />}
              {exporting ? 'جارٍ تجهيز النسخة…' : 'نزّل بياناتي'}
            </button>
          </div>

          <div className={k.card}>
            <h2 className={k.h2}>حقوقك المضمونة</h2>
            <ul className={k.steps}>
              <li>السحب فوري ومحلي، ولا ينتظر موافقة أحد.</li>
              <li>لا تُستخدم بياناتك لتدريب النماذج العامة إلا بموافقة صريحة.</li>
              <li>كل قراءة أو طلب وصول يُوثّق في السجل فوراً.</li>
            </ul>
          </div>

          <div className={k.card}>
            <h2 className={k.h2}>تعطيل كافة الأذونات</h2>
            {confirmRevoke ? (
              <div className={styles.inlineNotice} style={{ display: 'grid', gap: '0.75rem' }}>
                <p style={{ margin: 0 }}>
                  هل أنت متأكد من سحب كل الأذونات؟ سيتم إخفاء ملفك من نتائج المطابقة وإيقاف التحليلات فوراً.
                </p>
                <div className={styles.actionsRow}>
                  <button type="button" className="btn ghost sm" onClick={handleRevokeAll} disabled={revokingAll}>
                    {revokingAll ? 'جارٍ السحب…' : 'نعم، اسحب الكل فوراً'}
                  </button>
                  <button type="button" className={k.link} onClick={() => setConfirmRevoke(false)}>
                    إلغاء
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className={k.muted}>يوقف ظهورك للجهات وأي تحليل لبياناتك دفعة واحدة بضغطة زر.</p>
                <button
                  type="button"
                  className="btn ghost sm"
                  style={{ justifySelf: 'start' }}
                  onClick={() => setConfirmRevoke(true)}
                  disabled={revokingAll || granted === 0}
                >
                  <Ban size={15} aria-hidden="true" /> {revokingAll ? 'جارٍ السحب…' : 'اسحب الكل'}
                </button>
              </>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
};

export default M25OverviewPage;
