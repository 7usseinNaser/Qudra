import { Link } from 'react-router-dom'
import { ROUTES } from '../../constants/routes'
import styles from './SimulationPage.module.css'

export function SimulationPage() {
  return (
    <main className={styles.simScreen} dir="rtl" role="main">
      <span className={styles.stepno}>التقييم العملي</span>
      <section className={styles.simcard} aria-labelledby="simulation-unavailable-title">
        <h1 id="simulation-unavailable-title" className={styles.scrT}>التقييم العملي غير متاح بعد</h1>
        <p className={styles.scrP}>
          لا توجد حاليًا بيئة تقييم مرتبطة بالخادم. لن نحسب درجات أو نثبت قدرات اعتمادًا على إجابات محلية.
          يتطلب تشغيل هذه المرحلة إعداد مقيم موثوق ومراجعة للنتائج.
        </p>
        <Link to={ROUTES.CAPABILITIES} className="btn ghost">العودة إلى القدرات المطلوبة</Link>
      </section>
    </main>
  )
}

export default SimulationPage
