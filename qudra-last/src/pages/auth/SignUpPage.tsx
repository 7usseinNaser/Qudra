/**
 * SignUpPage — شاشة إنشاء الحساب الشخصي.
 * تدعم التحقق من كلمة المرور، الموافقة على الشروط، واستدعاء AuthService والتحويل إلى /verify-email.
 */

import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import { useRole } from '../../contexts/useRole';
import { AuthService } from '../../services/auth.service';
import { QudraLogo } from '../../components/ui/QudraLogo';
import { Button } from '../../components/ui/Button';
import { AuthPitch } from './AuthPitch';
import styles from './SignUpPage.module.css';

export function SignUpPage() {
  const navigate = useNavigate();
  // UIUX-G: نص الصفحة حسب الجمهور (?role=company|talent). عرض فقط، لا يغيّر بيانات التسجيل.
  const [params, setParams] = useSearchParams();
  const audience: 'company' | 'talent' = params.get('role') === 'company' ? 'company' : 'talent';
  const copy = audience === 'company'
    ? { title: 'حساب لشركتك', sub: 'اطرح مشكلتك، وشاهد من يملك دليلاً على القدرات التي تحتاجها.', cta: 'أنشئ الحساب واطرح مشكلتك' }
    : { title: 'أنشئ حسابك', sub: 'كل دليل تضيفه يبقى معك، ويبني ملف قدراتك.', cta: 'أنشئ حسابك وابدأ الإثبات' };
  const { signup, switchRole } = useRole();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false); // v4 D5: الموافقة لا تكون مسبقة التحديد
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim()) {
      setError('يرجى ملء جميع الحقول الإلزامية.');
      return;
    }

    if (password.length < 8) {
      setError('كلمة المرور يجب ألا تقل عن 8 أحرف.');
      return;
    }

    if (password !== confirmPassword) {
      setError('كلمتا المرور غير متطابقتين.');
      return;
    }

    if (!termsAccepted) {
      setError('يرجى الموافقة على شروط الاستخدام وسياسة الخصوصية للمتابعة.');
      return;
    }

    setLoading(true);
    try {
      await AuthService.signUp({
        fullName: name,
        email,
        role: 'talent',
        password,
        acceptTerms: true
      });
      signup(name, email);
      switchRole(audience === 'company' ? 'c' : 'u'); // UIUX: مساحة العرض تطابق اختيار «أنا شركة / أنا مهندس»
      navigate(ROUTES.VERIFY_EMAIL);
    } catch {
      setError('حدث خطأ أثناء إنشاء الحساب، يرجى المحاولة مرة أخرى.');
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => {
    navigate(ROUTES.ROLE_SELECT);
  };

  const handleGoLogin = () => {
    navigate(ROUTES.LOGIN);
  };

  return (
    <div className={styles.auth} dir="rtl">

      <button className={styles.skip} onClick={handleSkip}>
        جرّب بدون حساب
      </button>

      <div className={styles.split}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <QudraLogo
            size={52}
            className={styles.topLogo}
            alt="قُدرة"
          />
          <h1>{copy.title}</h1>
          <p>{copy.sub}</p>
        </div>

        <div className={styles.audience} role="radiogroup" aria-label="نوع الحساب">
          {(['company', 'talent'] as const).map((a) => (
            <button
              key={a}
              type="button"
              role="radio"
              aria-checked={audience === a}
              onClick={() => setParams({ role: a }, { replace: true })}
            >
              {a === 'company' ? 'أنا شركة' : 'أنا مهندس'}
            </button>
          ))}
        </div>

        {error && (
          <div 
            id="signupErr"
            role="alert"
            className={styles.errorBanner}
          >
            {error}
          </div>
        )}

        <form className={styles.fields} onSubmit={handleSubmit} noValidate>
          <div className={styles.field}>
            <label htmlFor="fName">الاسم الكامل</label>
            <input
              id="fName"
              type="text"
              name="name"
              autoComplete="name"
              placeholder="اسمك الكامل أو اسم ممثل المنشأة"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={!!error}
              aria-describedby={error ? 'signupErr' : undefined}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="fMail">البريد الإلكتروني</label>
            <input
              id="fMail"
              type="email"
              name="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@example.com"
              dir="ltr"
              style={{ textAlign: 'start' }}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={!!error}
              aria-describedby={error ? 'signupErr' : undefined}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="fPass">كلمة المرور</label>
            <input
              id="fPass"
              type="password"
              name="password"
              autoComplete="new-password"
              placeholder="8 أحرف على الأقل"
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={!!error}
              aria-describedby={error ? 'signupErr' : undefined}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="fPassConfirm">تأكيد كلمة المرور</label>
            <input
              id="fPassConfirm"
              type="password"
              name="confirmPassword"
              autoComplete="new-password"
              placeholder="أعد كتابة كلمة المرور"
              minLength={8}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              aria-invalid={!!error}
              aria-describedby={error ? 'signupErr' : undefined}
              required
            />
          </div>

          <div className={styles.termsGroup}>
            <label className={styles.termsLabel} htmlFor="termsCheckbox">
              <input
                id="termsCheckbox"
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className={styles.termsInput}
              />
              <span className={styles.termsBox} aria-hidden="true" />
              <span className={styles.termsText}>
                أوافق على <a href="#terms" className={styles.termsLink}>شروط الخدمة</a> و <a href="#privacy" className={styles.termsLink}>سياسة الخصوصية</a>
              </span>
            </label>
            {!termsAccepted && (
              <span className={styles.termsNotice}>
                * الموافقة على الشروط إلزامية لتفعيل زر إنشاء الحساب.
              </span>
            )}
          </div>

          <Button
            type="submit"
            id="signupSubmitBtn"
            fullWidth
            loading={loading}
            disabled={!termsAccepted || loading}
            variant="proof"
            size="md"
          >
            {copy.cta}
          </Button>
        </form>

        <p className={styles.alt}>
          لديك حساب بالفعل؟{' '}
          <button type="button" onClick={handleGoLogin} id="toLoginBtn">
            سجّل الدخول
          </button>
        </p>
      </div>
      <AuthPitch audience={audience} />
      </div>
    </div>
  );
}

export default SignUpPage;
