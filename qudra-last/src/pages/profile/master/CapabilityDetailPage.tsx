import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, HelpCircle, Plus } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { CapabilitiesService } from '../../../services/capabilities.service';
import { EvidenceService } from '../../../services/evidence.service';
import { MasterProfileService } from '../../../services/master-profile.service';
import { Capability, Evidence } from '../../../services/types';
import { EvidenceCard } from '../../../components/domain/EvidenceCard';
import { displayLabel } from '../../../constants/labels';
import k from '../../../components/patterns/PageKit.module.css';

const countOf = (n: number, one: string, two: string, many: string) =>
  n === 0 ? `لا ${many}` : n === 1 ? one : n === 2 ? two : `${n} ${many}`;

export const CapabilityDetailPage: React.FC = () => {
  const { skill } = useParams<{ skill: string }>();
  const navigate = useNavigate();
  const [cap, setCap] = useState<Capability | null>(null);
  const [evidences, setEvidences] = useState<Evidence[]>([]);
  const [missing, setMissing] = useState(false);

  // UIUX 2026-11-14: كانت الصفحة تعلق على «جاري التحميل» حين يفشل طلب الـ API.
  // نعرض المهارة فوراً من بيانات الملف المحلية، ونُبقي طلب الـ API كما هو: إن أجاب تُستبدل بياناته.
  useEffect(() => {
    if (!skill) return;
    let alive = true;
    setCap(null);
    setMissing(false);
    const show = (c: Capability) => {
      if (!alive) return;
      setCap(c);
      EvidenceService.getByCapabilityId(c.id)
        .then(list => { if (alive) setEvidences(list.length ? list : c.evidences ?? []); })
        .catch(() => { if (alive) setEvidences(c.evidences ?? []); });
    };
    const local = MasterProfileService.getProfile()
      .then(p => p.capabilities.find(c => c.id === skill || c.name === skill) ?? null)
      .catch(() => null);
    local.then(c => { if (c) show(c); });
    CapabilitiesService.getById(skill)
      .then(c => { if (c) show(c); else throw new Error('not found'); })
      .catch(async () => { if (!(await local) && alive) setMissing(true); });
    return () => { alive = false; };
  }, [skill]);

  if (!cap) {
    return (
      <div style={{ padding: '4rem 1.25rem', textAlign: 'center', display: 'grid', gap: '1rem', justifyItems: 'center' }} dir="rtl">
        {missing ? (
          <>
            <h1 style={{ fontSize: 'var(--t-h2)', fontWeight: 700, color: 'var(--ink)' }}>لم نجد هذه المهارة</h1>
            <p style={{ color: 'var(--ink-2)' }}>ربما حُذفت من ملفك أو تغيّر اسمها.</p>
            <button type="button" className="btn ghost" onClick={() => navigate(ROUTES.MASTER_PROFILE)}>العودة إلى ملفي</button>
          </>
        ) : (
          <p style={{ color: 'var(--ink-3)' }} role="status">جارٍ تحميل تفاصيل المهارة…</p>
        )}
      </div>
    );
  }

  const proven = cap.isVerified || evidences.length > 0;

  return (
    <div className={`${k.page} ${k.narrow}`} dir="rtl">
      <header className={k.head}>
        <Link to={ROUTES.MASTER_PROFILE} className={k.back}><ArrowRight size={15} aria-hidden="true" /> ملفي</Link>
        <div className={k.headRow}>
          <div className={k.headText}>
            <span className={k.stamp} data-state={proven ? 'proven' : 'claimed'} style={{ justifySelf: 'start' }}>
              {proven ? <><CheckCircle2 size={12} aria-hidden="true" /> مهارة مثبتة</> : 'ادعاء لم يُثبت بعد'}
            </span>
            <h1 className={k.title}><bdi dir="ltr">{cap.name}</bdi></h1>
            <p className={k.muted}>{cap.category} · المستوى: {displayLabel(String(cap.level))}</p>
          </div>
          <div className={k.actions}>
            <Link to={`/profile/master/${cap.id}/why`} className="btn ghost sm"><HelpCircle size={15} aria-hidden="true" /> لماذا هذا المستوى؟</Link>
          </div>
        </div>
        {cap.description && <p className={k.lead}>{cap.description}</p>}
      </header>

      <section className={k.strong} aria-label="قوة المهارة">
        <span className={k.kicker}>قوة الإثبات</span>
        <p className={k.bigNum}><span className="num">{cap.strength}%</span></p>
        <div className={k.meter} role="img" aria-label={`قوة الإثبات ${cap.strength}%`}><i style={{ width: `${cap.strength}%` }} /></div>
        <p className={k.rowSub}>
          مبنية على {countOf(evidences.length || cap.evidenceCount || 0, 'دليل واحد', 'دليلين', 'أدلة')}، وثقة التحليل <span className="num" style={{ display: 'inline' }}>{cap.confidence}%</span>. كل دليل جديد يرفعها.
        </p>
        <div className={k.actions}>
          <Link to={ROUTES.GITHUB_CONNECT} className="btn"><Plus size={16} aria-hidden="true" /> أضف دليلاً</Link>
        </div>
      </section>

      <section className={k.main} aria-labelledby="h-ev">
        <div className={k.cardHead}>
          <h2 id="h-ev" className={k.h2}>الأدلة على هذه المهارة</h2>
          <span className={k.muted}>{countOf(evidences.length, 'دليل واحد', 'دليلان', 'أدلة')}</span>
        </div>
        {evidences.length === 0 ? (
          <div className={k.empty}>
            <p>لا دليل مرتبط بهذه المهارة بعد. اربط مستودعاً أو أنهِ تحدياً ليظهر هنا.</p>
            <Link to={ROUTES.CHALLENGES} className="btn ghost sm">تصفّح التحديات</Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))', gap: 'var(--s-4)' }}>
            {evidences.map(ev => <EvidenceCard key={ev.id} evidence={ev} />)}
          </div>
        )}
      </section>
    </div>
  );
};

export default CapabilityDetailPage;
