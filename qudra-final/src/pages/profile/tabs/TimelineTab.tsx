import { useEffect, useState } from 'react'
import { EvidenceService } from '../../../services/evidence.service'
import type { Evidence } from '../../../services/types'
import { useRole } from '../../../contexts/useRole'
import styles from '../ProfilePage.module.css'

export function TimelineTab() {
  const { user } = useRole()
  const [evidence, setEvidence] = useState<Evidence[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true
    if (!user.isAuthenticated) {
      setEvidence([])
      setLoading(false)
      setError(false)
      return () => { active = false }
    }
    setLoading(true)
    setError(false)
    EvidenceService.getAll().then((items) => {
      if (active) setEvidence(items.filter((item) => item.status === 'VERIFIED').sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ))
    }).catch(() => {
      if (active) setError(true)
    }).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [user.isAuthenticated])

  return (
    <section className="screen" id="u6">
      <div className={styles.headrow}>
        <div>
          <span className={styles.eyebrow}>Capability Over Time</span>
          <h1 className={styles.scrt}>مسار الأدلة الموثقة</h1>
          <p className={styles.scrp}>الأحداث أدناه مرتبة حسب تاريخ إضافتها من قاعدة البيانات.</p>
        </div>
      </div>
      <div className={styles.pgrid}>
        <div className={styles.pmain}>
          <div className={`box ${styles.tlbox}`}>
            {!user.isAuthenticated && <p className="note">سجّل الدخول لعرض مسار أدلتك.</p>}
            {user.isAuthenticated && loading && <p className="note" role="status">جارٍ تحميل المسار…</p>}
            {error && <p className="note" role="alert">تعذر تحميل الأدلة من الخادم.</p>}
            {user.isAuthenticated && !loading && !error && evidence.length === 0 && <p className="note">لا توجد أدلة موثقة لبناء مسار زمني بعد.</p>}
            <ol className={styles.stories}>
              {evidence.map((item) => (
                <li key={item.id} className={styles.sty}>
                  <span className={`${styles.stn} ${styles.teal}`} />
                  <div>
                    <b>{item.title}</b>
                    <em>{item.type} · {new Date(item.createdAt).toLocaleString('ar')} · قوة الدليل {item.strength}</em>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
