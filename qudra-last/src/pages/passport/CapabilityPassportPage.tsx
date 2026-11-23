import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Clock, Copy, MapPin, Share2 } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { ProfileEditorService } from '../../services/profile-editor.service';
import { QudraLogo } from '../../components/ui/QudraLogo';
import { ProofStrip } from '../../components/domain/ProofStrip';
import k from '../../components/patterns/PageKit.module.css';

const countOf = (n: number, one: string, two: string, many: string) =>
  n === 1 ? one : n === 2 ? two : `${n} ${many}`;

export const CapabilityPassportPage: React.FC = () => {
  const profile = ProfileEditorService.getProfile();
  const [copiedContext, setCopiedContext] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const passportSerial = `QDR-2026-${profile.fullName.length * 107}-${profile.skills.length}`;
  const shareUrl = `${window.location.origin}/u/${encodeURIComponent(profile.githubUsername || 'hussein')}`;

  const handleCopyAIContext = async () => {
    const provenSkills = profile.skills.filter(s => s.isProven).map(s => `- ${s.name} (${s.evidenceCount} أدلة موثقة في الكود)`).join('\n');
    const claimedSkills = profile.skills.filter(s => !s.isProven).map(s => `- ${s.name} (ادعاء ذاتي قيد الإثبات)`).join('\n');
    const recentProjects = profile.projects.map(p => `- ${p.title}: ${p.description} [التقنيات: ${p.technologies.join(', ')}]`).join('\n');

    const contextPrompt = `
# QUDRA Capability Passport Context
**المهندس:** ${profile.fullName}
**المسمى:** ${profile.headline}
**الموقع:** ${profile.location}
**الموثوقية الهندسية:** 88% (معتمد بمنهجية Evidence-Driven)
**الرقم التسلسلي في قُدرة:** ${passportSerial}

## النبذة المهنية:
${profile.bio}

## الكفاءات المبرهنة بأدلة كود حقيقية:
${provenSkills}

## المهارات المدعاة ذاتياً:
${claimedSkills}

## أبرز المشاريع البرمجية المعتمدة:
${recentProjects}

## أوزان التقييم المعتمدة في قُدرة:
- الاختبارات العملية: 40% (Score: 92/100)
- المشاريع المنجزة: 30% (Score: 86/100)
- التقييم الشفوي/المعماري: 20% (Score: 84/100)
- حداثة النشاط: 10% (Score: 90/100)

## الفجوة الحالية والخطوة القادمة:
- الفجوة المرصودة: بنية الأنظمة الموزعة عالية التزامن (High-Concurrency Distributed Systems).
- التحدي الموصى به: حل تحدي معالجة 10 آلاف طلب متزامن على FastAPI.
`.trim();

    try {
      await navigator.clipboard.writeText(contextPrompt);
      setCopiedContext(true);
      setTimeout(() => setCopiedContext(false), 2500);
    } catch {
      alert('تم تجهيز السياق بنجاح');
    }
  };

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // ignore
    }
  };

  const provenSkills = profile.skills.filter(s => s.isProven);
  const claimedSkills = profile.skills.filter(s => !s.isProven);

  // UIUX 2026-11-16: الجواز وثيقة واحدة تُقرأ من فوق لتحت: من أنت، كم مثبت، ممّ يتكوّن الرقم، ثم التفاصيل
  const FACTORS = [
    { label: 'الأدلة العملية والكود', weight: 40, score: 92 },
    { label: 'المشاريع المنجزة', weight: 30, score: 86 },
    { label: 'التقييم المعماري والشفهي', weight: 20, score: 84 },
    { label: 'حداثة النشاط', weight: 10, score: 90 },
  ];
  const SOURCES = [
    { label: 'مستودعات GitHub', detail: profile.githubUsername ? `@${profile.githubUsername}` : 'غير مربوط', how: 'فُحصت آلياً' },
    { label: 'الشهادات المهنية', detail: countOf(profile.certifications.length, 'شهادة واحدة', 'شهادتان', 'شهادات'), how: 'تحقّقنا من المُصدِر' },
    { label: 'المشاريع المسلّمة', detail: countOf(profile.projects.length, 'مشروع واحد', 'مشروعان', 'مشاريع'), how: 'دليل تطبيقي' },
  ];

  return (
    <div className={`${k.page} ${k.narrow}`} dir="rtl">
      <header className={k.head}>
        <Link to={ROUTES.MASTER_PROFILE} className={k.back}><ArrowRight size={15} aria-hidden="true" /> ملفي</Link>
        <div className={k.headRow}>
          <div className={k.headText}>
            <h1 className={k.title}>جواز القدرات</h1>
            <p className={k.lead}>وثيقة واحدة بما أثبتّه، تشاركها برابط بدل السيرة الذاتية.</p>
          </div>
          <div className={k.actions}>
            <button type="button" className="btn ghost sm" onClick={handleCopyShareLink}>
              {copiedLink ? <Check size={15} aria-hidden="true" /> : <Share2 size={15} aria-hidden="true" />}
              {copiedLink ? 'نُسخ الرابط' : 'انسخ رابط الجواز'}
            </button>
          </div>
        </div>
      </header>

      {/* الغلاف: الكتلة القوية الوحيدة */}
      <section className={k.strong} aria-label="هوية الجواز">
        <div className={k.cardHead}>
          <span className={k.kicker} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><QudraLogo size={22} /> جواز قُدرة</span>
          <span className={k.muted}>الرقم <bdi dir="ltr" className="num" style={{ display: 'inline' }}>{passportSerial}</bdi></span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-4)', flexWrap: 'wrap' }}>
          <img src={profile.avatarUrl} alt="" style={{ width: 72, height: 72, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 0 0 3px var(--proof)' }} />
          <div style={{ flex: 1, minWidth: 200, display: 'grid', gap: 2 }}>
            <h2 className={k.h2} style={{ fontSize: 'var(--t-h2)' }}>{profile.fullName}</h2>
            <p className={k.rowSub} dir="auto" style={{ textAlign: 'start' }}>{profile.headline}</p>
            <span className={k.muted} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><MapPin size={13} aria-hidden="true" /> {profile.location}</span>
          </div>
          <div style={{ display: 'grid', justifyItems: 'end', gap: 2 }}>
            <span className={k.muted}>الموثوقية</span>
            <p className={k.bigNum}><span className="num">88%</span></p>
          </div>
        </div>
        <ProofStrip
          legend
          label="المهارات: المثبتة والمدّعاة"
          segments={[...provenSkills, ...claimedSkills].map(s => ({ id: s.id, label: s.name, state: s.isProven ? 'proven' as const : 'claimed' as const }))}
        />
        <p className={k.rowSub}>
          <span className="num" style={{ display: 'inline' }}>{provenSkills.length}</span> من <span className="num" style={{ display: 'inline' }}>{profile.skills.length}</span> مهارات مثبتة بدليل. الباقي ادعاءات تنتظر إثباتاً.
        </p>
      </section>

      <div className={k.cols2}>
        <section className={k.card} aria-labelledby="h-factors">
          <div>
            <h2 id="h-factors" className={k.h2}>ممّ يتكوّن الرقم؟</h2>
            <p className={k.sub}>أربعة عوامل، لكل واحد وزنه.</p>
          </div>
          <ul className={k.list}>
            {FACTORS.map(f => (
              <li key={f.label} className={k.row} style={{ display: 'grid', gap: 'var(--s-2)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 'var(--s-3)', fontSize: 'var(--t-small)' }}>
                  <span style={{ color: 'var(--ink)', fontWeight: 600 }}>{f.label} <span className={k.muted}>· وزنه {f.weight}%</span></span>
                  <b className="num" style={{ color: 'var(--proof-text)' }}>{f.score}%</b>
                </div>
                <div className={k.meter} role="img" aria-label={`${f.label}: ${f.score}%`}><i style={{ width: `${f.score}%` }} /></div>
              </li>
            ))}
          </ul>
        </section>

        <section className={k.card} aria-labelledby="h-sources">
          <div className={k.cardHead}>
            <div>
              <h2 id="h-sources" className={k.h2}>من أين جاءت الأدلة؟</h2>
              <p className={k.sub}>كل مصدر فُحص قبل أن يُحسب.</p>
            </div>
            <Link to="/profile/sources" className={k.link}>المصادر <ArrowLeft size={14} aria-hidden="true" /></Link>
          </div>
          <ul className={k.list}>
            {SOURCES.map(src => (
              <li key={src.label} className={k.row}>
                <span className={k.rowIcon} data-state="proven" aria-hidden="true"><CheckCircle2 size={18} /></span>
                <div className={k.rowBody}>
                  <div className={k.rowTitle}>{src.label}</div>
                  <div className={k.rowMeta}><bdi>{src.detail}</bdi> · {src.how}</div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className={k.card} aria-labelledby="h-proven">
        <div className={k.cardHead}>
          <h2 id="h-proven" className={k.h2}>مهارات مثبتة</h2>
          <span className={k.muted}>{countOf(provenSkills.length, 'مهارة واحدة', 'مهارتان', 'مهارات')}</span>
        </div>
        <div className={k.tags}>
          {provenSkills.map(skill => (
            <span key={skill.id} className={k.stamp} data-state="proven" style={{ fontSize: 'var(--t-small)', padding: '4px var(--s-3)' }}>
              <CheckCircle2 size={13} aria-hidden="true" /> <bdi dir="ltr">{skill.name}</bdi> · {countOf(skill.evidenceCount || 1, 'دليل', 'دليلان', 'أدلة')}
            </span>
          ))}
        </div>
        {claimedSkills.length > 0 && (
          <>
            <div className={k.cardHead} style={{ marginTop: 'var(--s-2)' }}>
              <h3 className={k.h3}>ادعاءات لم تُثبت بعد</h3>
              <Link to={ROUTES.CHALLENGES} className={k.link}>أثبتها بتحدٍّ <ArrowLeft size={14} aria-hidden="true" /></Link>
            </div>
            <div className={k.tags}>
              {claimedSkills.map(skill => (
                <span key={skill.id} className={k.stamp} data-state="claimed" style={{ fontSize: 'var(--t-small)', padding: '4px var(--s-3)' }}>
                  <bdi dir="ltr">{skill.name}</bdi>
                </span>
              ))}
            </div>
          </>
        )}
      </section>

      <section className={k.card} aria-labelledby="h-ai">
        <div className={k.cardHead}>
          <div style={{ flex: 1, minWidth: 240 }}>
            <h2 id="h-ai" className={k.h2}>استعمل جوازك مع أدوات الذكاء الاصطناعي</h2>
            <p className={k.sub}>انسخ ملخّص جوازك والصقه في أي مساعد، فيعرف ما أثبتّه وما ينقصك بلا شرح من الصفر.</p>
          </div>
          <button type="button" className="btn" onClick={handleCopyAIContext}>
            {copiedContext ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {copiedContext ? 'نُسخ الملخّص' : 'انسخ الملخّص'}
          </button>
        </div>
      </section>

      <footer className={k.muted} style={{ display: 'flex', justifyContent: 'space-between', gap: 'var(--s-3)', flexWrap: 'wrap' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Clock size={14} aria-hidden="true" /> آخر تحقق: قبل ساعتين</span>
        <bdi dir="ltr" style={{ overflowWrap: 'anywhere' }}>{shareUrl}</bdi>
      </footer>
    </div>
  );
};

export default CapabilityPassportPage;
