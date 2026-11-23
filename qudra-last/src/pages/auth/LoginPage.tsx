/**
 * LoginPage — شاشة تسجيل الدخول.
 *
 * منقولة حرفياً من prototype.html (الأسطر 2614–2670):
 * - البريد الإلكتروني، كلمة المرور مع زر كشف/إخفاء كلمة المرور.
 * - خيار "تذكّرني"، رابط "نسيت كلمة المرور؟".
 * - معالجة الخطأ التوضيحي، وزر الانتقال لإنشاء حساب جديد.
 */

import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ROUTES } from '../../constants/routes'
import { useRole } from '../../contexts/useRole'
import { AuthService } from '../../services/auth.service'
import { QudraLogo } from '../../components/ui/QudraLogo'
import { AuthPitch } from './AuthPitch'
import styles from './LoginPage.module.css'

export function LoginPage() {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const audience: 'company' | 'talent' = params.get('role') === 'talent' ? 'talent' : 'company'

  const { login } = useRole()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [errorNotice, setErrorNotice] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim() || !password.trim()) {
      setErrorNotice('البريد الإلكتروني وكلمة المرور مطلوبان. يرجى التحقق وإعادة المحاولة.')
      return
    }

    setLoading(true)
    setErrorNotice('')
    try {
      await AuthService.login({ email, password })
      login(email)
      navigate(ROUTES.ROLE_SELECT)
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'حدث خطأ أثناء تسجيل الدخول. حاول مرة أخرى.'
      setErrorNotice(msg)
    } finally {
      setLoading(false)
    }
  }

  const handleSkip = () => {
    navigate(ROUTES.LANDING)
  }

  const handleGoSignUp = () => {
    navigate(`${ROUTES.SIGNUP}?role=${audience}`)
  }

  return (
    <div className={styles.auth} dir="rtl">
      <button className={styles.skip} onClick={handleSkip} aria-label="العودة للصفحة الرئيسية">
        → الرئيسية
      </button>

      <div className={styles.split}>
        <div className={styles.inner}>
          <div className={styles.top}>
            <QudraLogo
              size={52}
              className={styles.topLogo}
              alt="شعار قُدرة"
            />
            <h1>أهلًا بعودتك</h1>
            <p>أدلتك ونتائجك محفوظة كما تركتها.</p>
          </div>

          <div className={styles.audience} role="radiogroup" aria-label="نوع الحساب المطلوب للدخول">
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

          <form className={styles.fields} onSubmit={handleLogin} noValidate>
            <div className={styles.field}>
              <label htmlFor="lMail">البريد الإلكتروني</label>
              <input
                id="lMail"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@example.com"
                dir="ltr"
                style={{ textAlign: 'start' }}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setErrorNotice('')
                }}
                aria-invalid={!!errorNotice}
                aria-describedby={errorNotice ? 'loginErr' : undefined}
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="lPass">كلمة المرور</label>
              <div className={styles.pwrow}>
                <input
                  id="lPass"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setErrorNotice('')
                  }}
                  aria-invalid={!!errorNotice}
                  aria-describedby={errorNotice ? 'loginErr' : undefined}
                  required
                />
                <button
                  type="button"
                  className={styles.peek}
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </button>
              </div>
            </div>

            {errorNotice && (
              <p className={styles.fielderr} id="loginErr" role="alert">
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v4M12 16h.01" />
                </svg>
                {errorNotice}
              </p>
            )}

            <div className={styles.lrow}>
              <label className={styles.chk}>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span className={styles.cbx} />
                تذكّرني
              </label>
              <button
                type="button"
                className={styles.linkbtn}
                onClick={() => alert('إعادة تعيين كلمة المرور ستتوفر قريباً')}
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            <button className={styles.cta} type="submit" id="loginSubmitBtn" disabled={loading}>
              {loading ? 'جارٍ تسجيل الدخول…' : 'تسجيل الدخول'}
            </button>
          </form>

          <p className={styles.alt}>
            ليس لديك حساب بعد؟{' '}
            <button type="button" onClick={handleGoSignUp} id="toSignupBtn">
              أنشئ حساباً جديداً
            </button>
          </p>
        </div>
        <AuthPitch audience={audience} />
      </div>
    </div>
  )
}

export default LoginPage
