<<<<<<< HEAD
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
=======
<<<<<<< HEAD
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
=======
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
>>>>>>> 66e35f0773688226e2c1600a4e3aec4150aa1a84
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
import { MailCheck } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { AuthService } from '../../services/auth.service';
import { Button } from '../../components/ui/Button';
import styles from './EmailVerificationPage.module.css';

<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
export const EmailVerificationPage = () => {
  const [params] = useSearchParams();
  const token = params.get('token');
  const email = localStorage.getItem('qudra_pending_email') || '';
  const [loading, setLoading] = useState(Boolean(token));
  const [message, setMessage] = useState('');
  const [error, setError] = useState(() => localStorage.getItem('qudra_verification_delivery_error')
<<<<<<< HEAD
    ? 'تم إنشاء الحساب، لكن تعذّر إرسال رسالة التفعيل. أعد المحاولة بعد التأكد من إعداد البريد.'
=======
    ? 'تم إنشاء الحساب، لكن تعذّر إرسال رسالة التفعيل. اضغط إعادة الإرسال بعد ضبط البريد.'
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
    : '');

  useEffect(() => {
    if (!token) return;
    AuthService.verifyEmailToken(token)
      .then(() => {
        localStorage.removeItem('qudra_verification_delivery_error');
        setMessage('تم تأكيد بريدك الإلكتروني. يمكنك تسجيل الدخول الآن.');
      })
      .catch((err: unknown) => setError(err instanceof Error ? err.message : 'تعذر تأكيد البريد.'))
      .finally(() => setLoading(false));
  }, [token]);

  const resend = async () => {
    setLoading(true); setError(''); setMessage('');
    try {
      await AuthService.resendVerification(email);
      localStorage.removeItem('qudra_verification_delivery_error');
      setMessage('إذا كان البريد مسجلاً وغير مؤكد فستصلك رسالة جديدة.');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'تعذر إرسال الرسالة.');
    } finally { setLoading(false); }
  };

  return <div className={styles.container} dir="rtl"><div className={styles.card}>
    <div className={styles.iconWrap}><MailCheck size={32} /></div>
    <div><h1 className={styles.title}>تأكيد البريد الإلكتروني</h1>
      <p className={styles.description}>{token ? 'جارٍ التحقق من رابط التأكيد…' : <>أرسلنا رابط تأكيد إلى <span className={styles.emailBadge}>{email || 'بريدك الإلكتروني'}</span>. افتح الرسالة واضغط الرابط لإكمال التسجيل.</>}</p>
    </div>
    {message && <div role="status">{message}</div>}{error && <div className={styles.error} role="alert">{error}</div>}
<<<<<<< HEAD
    {(!token || error) && <Button type="button" variant="proof" size="md" loading={loading} fullWidth disabled={!email || loading} onClick={resend}>إعادة إرسال رابط التأكيد</Button>}
    {message && <Link to={ROUTES.LOGIN}>الانتقال إلى تسجيل الدخول</Link>}
    {!email && !token && <p>ارجع إلى إنشاء الحساب أو أدخل بريدك من جديد.</p>}
  </div></div>;
=======
    {!token && <Button type="button" variant="proof" size="md" loading={loading} fullWidth disabled={!email} onClick={resend}>إعادة إرسال رابط التأكيد</Button>}
    {message && <Link to={ROUTES.LOGIN}>الانتقال إلى تسجيل الدخول</Link>}
    {!email && !token && <p>ارجع إلى إنشاء الحساب أو أدخل بريدك من جديد.</p>}
  </div></div>;
=======
export const EmailVerificationPage: React.FC = () => {
  const navigate = useNavigate();
  const [digits, setDigits] = useState(['', '', '', '']);
  const [email, setEmail] = useState('user@qudra.io');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(45);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    AuthService.getCurrentUser().then(u => {
      if (u?.email) setEmail(u.email);
    });

    const timer = setInterval(() => {
      setCountdown(c => (c > 0 ? c - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value.slice(-1);
    }
    const nextDigits = [...digits];
    nextDigits[index] = value;
    setDigits(nextDigits);

    if (value && index < 3) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = digits.join('');
    if (code.length < 4) {
      setError('يرجى إدخال رمز التحقق المكون من 4 أرقام كاملاً.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const ok = await AuthService.verifyEmailCode(code);
      if (ok) {
        navigate(ROUTES.ONBOARDING_IDENTITY);
      } else {
        setError('رمز التحقق غير صحيح، يرجى التأكد وإعادة المحاولة.');
      }
    } catch {
      setError('حدث خطأ أثناء الاتصال بالخادم.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = () => {
    setCountdown(45);
    setError(null);
  };

  return (
    <div className={styles.container} dir="rtl">
      <div className={styles.card}>
        <div className={styles.iconWrap}>
          <MailCheck size={32} />
        </div>

        <div>
          <h1 className={styles.title}>تأكيد البريد الإلكتروني</h1>
          <p className={styles.description}>
            أرسلنا رمز تحقق أمان لمرة واحدة إلى <span className={styles.emailBadge}>{email}</span>. أدخل الرمز لتفعيل حسابك والبدء في بناء ملفك المهاري.
          </p>
        </div>

        {error && <div className={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className={styles.digitsRow}>
            {digits.map((digit, index) => (
              <input
                key={index}
                ref={el => { inputsRef.current[index] = el; }}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={1}
                value={digit}
                onChange={e => handleChange(index, e.target.value)}
                onKeyDown={e => handleKeyDown(index, e)}
                className={styles.digitInput}
                autoFocus={index === 0}
                aria-label={`الرقم ${index + 1}`}
              />
            ))}
          </div>

          <Button
            type="submit"
            variant="proof"
            size="md"
            loading={loading}
            fullWidth
          >
            تأكيد الرمز والمتابعة
          </Button>
        </form>

        <div className={styles.resendRow}>
          <span>لم يصلك الرمز؟</span>
          <button
            type="button"
            className={styles.resendBtn}
            onClick={handleResend}
            disabled={countdown > 0}
          >
            {countdown > 0 ? `إعادة الإرسال بعد (${countdown} ث)` : 'إعادة الإرسال الآن'}
          </button>
        </div>
      </div>
    </div>
  );
>>>>>>> 66e35f0773688226e2c1600a4e3aec4150aa1a84
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
};

export default EmailVerificationPage;
