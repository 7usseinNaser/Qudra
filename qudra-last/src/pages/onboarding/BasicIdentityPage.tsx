import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Sparkles, Upload, Trash2, X } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { AuthService } from '../../services/auth.service';
import { QudraStore } from '../../services/store';
import { ProfileEditorService } from '../../services/profile-editor.service';
import { Button } from '../../components/ui/Button';
import { useRole } from '../../contexts/useRole';
import styles from './BasicIdentityPage.module.css';

export const BasicIdentityPage: React.FC = () => {
  const navigate = useNavigate();
  // UIUX: النص حسب الدور (شركة / مهندس). عرض فقط.
  const { role } = useRole();
  const isCompany = role === 'c';
  const [headlineError, setHeadlineError] = useState<string | null>(null);
  const [headline, setHeadline] = useState('');
  const [bio, setBio] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(undefined);
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    AuthService.getCurrentUser().then(u => {
      if (u) {
        if (u.fullName) setName(u.fullName);
        if (u.headline) setHeadline(u.headline);
        if (u.bio) setBio(u.bio);
        if (u.avatarUrl) setAvatarUrl(u.avatarUrl);
      }
    });
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setAvatarUrl(result);
      QudraStore.updateUser({ avatarUrl: result });
      setShowAvatarModal(false);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAvatar = () => {
    setAvatarUrl(undefined);
    QudraStore.updateUser({ avatarUrl: undefined });
    setShowAvatarModal(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!headline.trim()) {
      setHeadlineError(isCompany ? 'اكتب اسم الشركة أو المشروع.' : 'اكتب مسماك المهني بكلمات قليلة.');
      return;
    }
    setHeadlineError(null);
    setLoading(true);
    const resolvedHeadline = headline.trim() || (isCompany ? 'منشأة تقنية' : 'مهندسة برمجيات أولى / Full-Stack & Systems');
    const resolvedBio = bio.trim() || (isCompany ? 'نطور حلولاً تقنية مبتكرة ونبحث عن الكفاءات الموثقة بالأدلة.' : 'متخصصة في بناء وتطوير الأنظمة عالية الأداء والتطبيقات الذكية معتمدة على إثباتات ملموسة.');
    try {
      await AuthService.completeBasicIdentity({
        headline: resolvedHeadline,
        bio: resolvedBio,
        avatarUrl
      });
      // Synchronize across QudraStore and ProfileEditorService for unified identity
      QudraStore.updateUser({
        headline: resolvedHeadline,
        bio: resolvedBio,
        ...(avatarUrl !== undefined ? { avatarUrl } : {})
      });
      try {
        ProfileEditorService.updateBasicInfo({
          headline: resolvedHeadline,
          bio: resolvedBio,
        });
        if (avatarUrl) {
          ProfileEditorService.updateAvatar(avatarUrl);
        }
      } catch {
        // Fallback
      }
      navigate(ROUTES.ONBOARDING_INTENT);
    } catch {
      navigate(ROUTES.ONBOARDING_INTENT);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container} dir="rtl">
      {/* Hidden File Inputs */}
      <input
        type="file"
        ref={fileInputRef}
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />
      <input
        type="file"
        ref={cameraInputRef}
        accept="image/*"
        capture="user"
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />

      {/* Avatar Options Modal */}
      {showAvatarModal && (
        <div className={styles.modalOverlay} onClick={() => setShowAvatarModal(false)}>
          <div
            className={styles.modalBox}
            onClick={e => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="avatarModalTitle"
          >
            <div className={styles.modalHeader}>
              <h3 id="avatarModalTitle" className={styles.modalTitle}>
                {isCompany ? 'تحديد شعار المنشأة' : 'تحديد الصورة الرمزية'}
              </h3>
              <button
                type="button"
                className={styles.modalClose}
                onClick={() => setShowAvatarModal(false)}
                aria-label="إغلاق النافذة"
              >
                <X size={20} />
              </button>
            </div>

            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-2)' }}>
              {isCompany
                ? 'اختر الطريقة المناسبة لرفع شعار شركتك أو منشأتك:'
                : 'اختر الطريقة التي تفضلها لإضافة صورتك المهنية:'}
            </p>

            <div className={styles.modalOptions}>
              <button
                type="button"
                className={styles.modalOptionBtn}
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={20} color="var(--proof-text)" />
                <span>تحميل صورة من جهازك</span>
              </button>

              <button
                type="button"
                className={styles.modalOptionBtn}
                onClick={() => cameraInputRef.current?.click()}
              >
                <Camera size={20} color="var(--proof-text)" />
                <span>التقاط صورة بالكاميرا</span>
              </button>

              {avatarUrl && (
                <button
                  type="button"
                  className={styles.modalOptionBtn}
                  style={{ color: 'var(--danger)' }}
                  onClick={handleRemoveAvatar}
                >
                  <Trash2 size={20} />
                  <span>إزالة الصورة والاعتماد على الأحرف الأولى</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <div className={styles.card}>
        <span className={styles.stepTag} aria-current="step">الخطوة 2 من 3 • تعريف الهوية</span>

        <div>
          <h1 className={styles.title}>{isCompany ? 'عرّفنا بشركتك أو منشأتك' : 'عرّف عن هويتك المهنية'}</h1>
          <p className={styles.description}>
            {isCompany
              ? 'تظهر هذه المعلومات للمرشحين والمهندسين عند دعوتهم للمشاريع لبناء الثقة والوضوح من الخطوة الأولى.'
              : 'نعتمد على الأدلة الموثقة، ومسماك المهني وخبراتك تمنح ملفك سياقاً واضحاً أمام أصحاب المشكلات وفرق العمل.'}
          </p>
        </div>

        <div className={styles.avatarSection}>
          <div
            className={styles.avatarPreview}
            title={isCompany ? 'انقر لتغيير الشعار' : 'انقر لتغيير الصورة'}
            onClick={() => setShowAvatarModal(true)}
            role="button"
            tabIndex={0}
            aria-label={isCompany ? 'تغيير شعار المنشأة' : 'تغيير الصورة الشخصية'}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') setShowAvatarModal(true); }}
          >
            {avatarUrl ? (
              <img src={avatarUrl} alt={name || (isCompany ? 'شعار المنشأة' : 'الصورة الشخصية')} className={styles.avatarImg} />
            ) : (
              <Camera size={26} color="var(--proof-text)" />
            )}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h4 style={{ margin: 0, fontSize: '0.96rem', fontWeight: 700 }}>{isCompany ? 'شعار المنشأة' : 'الصورة الشخصية'} <span style={{ fontWeight: 400, color: 'var(--ink-3)', fontSize: 'var(--t-small)' }}>(اختياري)</span></h4>
              <button
                type="button"
                onClick={() => setShowAvatarModal(true)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--proof-text)',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  padding: 0
                }}
              >
                تغيير
              </button>
            </div>
            <span className={styles.hint}>
              اختر صورة من جهازك أو التقطها بالكاميرا.
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className={styles.field}>
            <label htmlFor="headline">{isCompany ? 'اسم المنشأة أو الشركة' : 'المسمى المهني'}</label>
            <input
              id="headline"
              type="text"
              placeholder={isCompany ? 'مثال: شركة المنارة للحلول التقنية' : 'مثال: مهندسة برمجيات أولى / Full-Stack & Systems'}
              value={headline}
              onChange={e => { setHeadline(e.target.value); setHeadlineError(null); }}
              aria-invalid={!!headlineError}
              aria-describedby="headline-hint"
              required
            />
            {headlineError
              ? <span id="headline-hint" className={styles.hint} style={{ color: 'var(--danger)' }} role="alert">{headlineError}</span>
              : <span id="headline-hint" className={styles.hint}>{isCompany ? 'يظهر للمرشحين في دعوات المشاريع ومساحات العمل المشتركة.' : 'يظهر أعلى ملف قدراتك وفي نتائج البحث والمطابقة.'}</span>}
          </div>

          <div className={styles.field}>
            <label htmlFor="bio">{isCompany ? 'نبذة عن نشاط الشركة' : 'نبذة مهنية موجزة'} <span style={{ fontWeight: 400, color: 'var(--ink-3)' }}>(اختياري)</span></label>
            <textarea
              id="bio"
              rows={3}
              placeholder={isCompany ? 'مثال: نطور منصات رقمية للخدمات اللوجستية وإدارة سلاسل الإمداد.' : 'مثال: متخصصة في تصميم الأنظمة الموزعة وقواعد البيانات عالية الأداء والذكاء الاصطناعي.'}
              value={bio}
              onChange={e => setBio(e.target.value)}
            />
          </div>

          <Button
            type="submit"
            variant="proof"
            size="md"
            loading={loading}
            fullWidth
            rightIcon={<Sparkles size={16} />}
          >
            حفظ ومتابعة
          </Button>
          <button
            type="button"
            onClick={() => navigate(ROUTES.ONBOARDING_INTENT)}
            className={styles.skipBtn}
          >
            تخطَّ هذه الخطوة الآن
          </button>
        </form>
      </div>
    </div>
  );
};

export default BasicIdentityPage;
