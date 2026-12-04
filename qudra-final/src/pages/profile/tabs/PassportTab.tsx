import { useEffect, useState } from 'react'
import type { RemoteUserCapability } from '../../../services/api'
import { CapabilitiesService } from '../../../services/capabilities.service'
import { SocialProfilesService } from '../../../services/social-profiles.service'
import styles from '../ProfilePage.module.css'

interface PassportTabProps {
  user: { name: string; email: string; avatar: string; isAuthenticated: boolean }
}

export function PassportTab({ user }: PassportTabProps) {
  const [capabilities, setCapabilities] = useState<RemoteUserCapability[]>([])
  const [sources, setSources] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true
    if (!user.isAuthenticated) {
      setCapabilities([])
      setSources([])
      return () => { active = false }
    }

    setLoading(true)
    setError(false)
    Promise.all([CapabilitiesService.getMyCapabilities(), SocialProfilesService.get()])
      .then(([items, profiles]) => {
        if (!active) return
        setCapabilities(items)
        setSources([
          ...(profiles.github_profile_url ? ['GitHub'] : []),
          ...(profiles.linkedin_profile_url ? ['LinkedIn'] : []),
        ])
      })
      .catch(() => { if (active) setError(true) })
      .finally(() => { if (active) setLoading(false) })

    return () => { active = false }
  }, [user.isAuthenticated, user.email])

  const evidenceCount = capabilities.reduce((sum, item) => sum + item.evidence_count, 0)
  const proven = capabilities.filter((item) => item.evidence_count > 0)

  return (
    <section className="screen" id="u5">
      <div className={styles.headrow}>
        <div>
          <span className={styles.eyebrow}>Evidence Passport</span>
          <h1 className={styles.scrt}>ملف القدرات</h1>
          <p className={styles.scrp}>يعرض هذا الملخص بيانات الحساب والأدلة التي رجعها الخادم.</p>
        </div>
      </div>

      <div className={styles.pgrid}>
        <div className={styles.pmain}>
          <div className={styles.passport}>
            <div className={styles.ph}>
              <div>
                <h3>{user.isAuthenticated ? user.name : 'حسابك'}</h3>
                <p className="note" style={{ marginTop: '0.2rem' }}>{user.isAuthenticated ? user.email : 'سجّل الدخول لعرض ملفك.'}</p>
              </div>
              <span className="pill ready">{loading ? 'جارٍ التحميل' : `${evidenceCount} أدلة موثقة`}</span>
            </div>

            <div className={styles.pb}>
              <div>
                <span className={styles.lbl}>قدرات لها أدلة موثقة</span>
                <div className="row" style={{ gap: '0.4rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                  {proven.map((item) => (
                    <span className="pill ready" key={item.capability_id}>{item.capability_name} · {item.evidence_count}</span>
                  ))}
                  {!loading && proven.length === 0 && <span className="note">لا توجد أدلة موثقة بعد.</span>}
                </div>
              </div>
              <div>
                <span className={styles.lbl}>المصادر المرتبطة</span>
                <div style={{ display: 'grid', gap: '0.4rem', marginTop: '0.4rem', fontSize: '0.84rem' }}>
                  {sources.length ? sources.map((source) => <div key={source}>• {source}</div>) : <div>لا توجد مصادر مرتبطة بالحساب.</div>}
                </div>
              </div>
            </div>

            <div className={styles.pf}>
              <span className="note">الرابط العام والمشاركة غير متاحين بعد؛ لا يوجد مسار نشر عام مربوط بهذا الحساب.</span>
            </div>
          </div>
          {error && <p role="alert" className="note">تعذر تحميل بيانات الملف من الخادم.</p>}
          {!user.isAuthenticated && <p role="status" className="note">سجّل الدخول لعرض بيانات ملفك.</p>}
        </div>
      </div>
    </section>
  )
}
