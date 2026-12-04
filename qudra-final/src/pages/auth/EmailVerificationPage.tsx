import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MailCheck } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { AuthService } from '../../services/auth.service';
import { Button } from '../../components/ui/Button';
import styles from './EmailVerificationPage.module.css';

export const EmailVerificationPage = () => {
  const [params] = useSearchParams();
  const token = params.get('token');
  const email = localStorage.getItem('qudra_pending_email') || '';
  const [loading, setLoading] = useState(Boolean(token));
  const [message, setMessage] = useState('');
  const [error, setError] = useState(() => localStorage.getItem('qudra_verification_delivery_error')
    ? 'تم إنشاء الحساب، لكن تعذّر إرسال رسالة التفعيل. أعد المحاولة بعد التأكد من إعداد البريد.'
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
    {(!token || error) && <Button type="button" variant="proof" size="md" loading={loading} fullWidth disabled={!email || loading} onClick={resend}>إعادة إرسال رابط التأكيد</Button>}
    {message && <Link to={ROUTES.LOGIN}>الانتقال إلى تسجيل الدخول</Link>}
    {!email && !token && <p>ارجع إلى إنشاء الحساب أو أدخل بريدك من جديد.</p>}
  </div></div>;
};

export default EmailVerificationPage;
