import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MailCheck } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { AuthService } from '../../services/auth.service';
import { Button } from '../../components/ui/Button';
import styles from './EmailVerificationPage.module.css';

const PENDING_EMAIL_KEY = 'qudra_pending_email';
const DELIVERY_ERROR_KEY = 'qudra_verification_delivery_error';

export const EmailVerificationPage = () => {
  const [params] = useSearchParams();
  const token = params.get('token');
  const [email] = useState(() => localStorage.getItem(PENDING_EMAIL_KEY) || '');
  const [loading, setLoading] = useState(Boolean(token));
  const [message, setMessage] = useState('');
  const [error, setError] = useState(() => localStorage.getItem(DELIVERY_ERROR_KEY)
    ? 'تم إنشاء الحساب، لكن تعذّر إرسال رسالة التفعيل. اضغط إعادة الإرسال بعد ضبط البريد.'
    : '');
  const [countdown, setCountdown] = useState(0);
  const verificationStarted = useRef(false);

  useEffect(() => {
    if (!token || verificationStarted.current) return;
    verificationStarted.current = true;
    setLoading(true);
    AuthService.verifyEmailToken(token)
      .then(() => setMessage('تم تأكيد بريدك الإلكتروني بنجاح. يمكنك تسجيل الدخول الآن.'))
      .catch((err: unknown) => setError(err instanceof Error ? err.message : 'تعذر تأكيد البريد.'))
      .finally(() => setLoading(false));
  }, [token]);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = window.setTimeout(() => setCountdown(value => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [countdown]);

  const resend = async () => {
    if (!email || countdown > 0) return;
    setLoading(true);
    setError('');
    setMessage('');
    try {
      await AuthService.resendVerification(email);
      localStorage.removeItem(DELIVERY_ERROR_KEY);
      setMessage('إذا كان البريد مسجلاً وغير مؤكد فستصلك رسالة تأكيد جديدة.');
      setCountdown(45);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'تعذر إرسال رسالة التأكيد.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container} dir="rtl">
      <div className={styles.card}>
        <div className={styles.iconWrap}><MailCheck size={32} /></div>
        <div>
          <h1 className={styles.title}>تأكيد البريد الإلكتروني</h1>
          <p className={styles.description}>
            {token ? 'جارٍ التحقق من رابط التأكيد…' : error ? 'حسابك موجود. بعد ضبط مزود البريد، اطلب إرسال رابط التأكيد من جديد.' : <>أرسلنا رابط تأكيد إلى <span className={styles.emailBadge}>{email || 'بريدك الإلكتروني'}</span>. افتح الرسالة واضغط الرابط لإكمال التسجيل.</>}
          </p>
        </div>
        {message && <div role="status">{message}</div>}
        {error && <div className={styles.error} role="alert">{error}</div>}
        {!token && (
          <Button type="button" variant="proof" size="md" loading={loading} fullWidth
            disabled={!email || countdown > 0} onClick={resend}>
            {countdown > 0 ? `إعادة الإرسال بعد ${countdown} ثانية` : 'إعادة إرسال رابط التأكيد'}
          </Button>
        )}
        {message && <Link to={ROUTES.LOGIN}>الانتقال إلى تسجيل الدخول</Link>}
        {!email && !token && <p>ارجع إلى إنشاء الحساب وأعد المحاولة من نفس الجهاز.</p>}
      </div>
    </div>
  );
};

export default EmailVerificationPage;
