/**
 * NotFoundPage: صفحة «غير موجودة» بدلاً من إظهار الصفحة الرئيسية بصمت (UIUX 2026-11-14).
 */
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { useRole } from '../../contexts/useRole';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  const { pathname } = useLocation();
  const { role } = useRole();
  const home = role === 'c' ? ROUTES.COMPANY_HOME : ROUTES.HOME;

  return (
    <main className={styles.page} dir="rtl">
      <div className={styles.card}>
        <span className={styles.code} aria-hidden="true">404</span>
        <h1 className={styles.title}>هذه الصفحة غير موجودة</h1>
        <p className={styles.text}>
          ربما تغيّر الرابط أو نُقلت الصفحة. الرابط الذي طلبته:
          <bdi dir="ltr" className={styles.path}>{pathname}</bdi>
        </p>
        <div className={styles.actions}>
          <Link to={home} className="btn">العودة إلى الرئيسية</Link>
          <Link to={ROUTES.LANDING} className={styles.link}>
            عن قُدرة <ArrowLeft size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}

export default NotFoundPage;
