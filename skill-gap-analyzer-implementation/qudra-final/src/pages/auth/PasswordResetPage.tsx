import { FormEvent, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AuthService } from '../../services/auth.service';
import { ROUTES } from '../../constants/routes';
import styles from './PasswordResetPage.module.css';

export function PasswordResetPage({ mode }: { mode: 'request' | 'reset' }) {
  const [params] = useSearchParams();
  const token = params.get('token') || '';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault(); setError(''); setMessage('');
    if (mode === 'reset' && password !== confirm) { setError('كلمتا المرور غير متطابقتين.'); return; }
    setLoading(true);
    try {
      if (mode === 'request') {
        await AuthService.requestPasswordReset(email);
        setMessage('إذا كان البريد مسجلاً فستصلك رسالة لإعادة تعيين كلمة المرور.');
      } else {
        await AuthService.resetPassword(token, password);
        setMessage('تم تحديث كلمة المرور بنجاح.');
      }
    } catch (err: unknown) { setError(err instanceof Error ? err.message : 'تعذر إكمال الطلب.'); }
    finally { setLoading(false); }
  };

  return <main className={styles.wrap} dir="rtl"><section className={styles.card}>
    <h1>{mode === 'request' ? 'إعادة تعيين كلمة المرور' : 'اختر كلمة مرور جديدة'}</h1>
    <p>{mode === 'request' ? 'أدخل بريدك وسنرسل لك رابطاً آمناً صالحاً لمدة ساعة.' : 'اكتب كلمة مرور جديدة لا تقل عن 8 أحرف.'}</p>
    {mode === 'reset' && !token && <div role="alert" className={styles.error}>رابط إعادة التعيين غير موجود. اطلب رابطاً جديداً.</div>}
    <form onSubmit={submit}>
      {mode === 'request' ? <label>البريد الإلكتروني<input type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} /></label> : <>
        <label>كلمة المرور الجديدة<input type="password" autoComplete="new-password" minLength={8} required value={password} onChange={e => setPassword(e.target.value)} /></label>
        <label>تأكيد كلمة المرور<input type="password" autoComplete="new-password" minLength={8} required value={confirm} onChange={e => setConfirm(e.target.value)} /></label>
      </>}
      {error && <div role="alert" className={styles.error}>{error}</div>}{message && <div role="status" className={styles.success}>{message}</div>}
      <button type="submit" disabled={loading || (mode === 'reset' && !token)}>{loading ? 'جارٍ الإرسال…' : mode === 'request' ? 'إرسال رابط التعيين' : 'حفظ كلمة المرور'}</button>
    </form>
    <Link to={ROUTES.LOGIN}>العودة لتسجيل الدخول</Link>
  </section></main>;
}

export default PasswordResetPage;
