<<<<<<< HEAD
import { useEffect, useMemo, useState } from 'react'
import type { useNavigate } from 'react-router-dom'
import { CapabilitiesService } from '../../../services/capabilities.service'
import { SocialProfilesService } from '../../../services/social-profiles.service'
import type { RemoteUserCapability } from '../../../services/api'
import styles from '../ProfilePage.module.css'

interface DashboardTabProps {
  user: {
    name: string
    email: string
    avatar: string
    isAuthenticated: boolean
    isEmailVerified: boolean
  }
=======
import type { useNavigate } from 'react-router-dom'
import styles from '../ProfilePage.module.css'

interface DashboardTabProps {
  user: { name: string; avatar: string }
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
  navigate: ReturnType<typeof useNavigate>
}

export function DashboardTab({ user, navigate }: DashboardTabProps) {
<<<<<<< HEAD
  const [capabilities, setCapabilities] = useState<RemoteUserCapability[]>([])
  const [capabilitiesLoaded, setCapabilitiesLoaded] = useState(false)
  const [sourcesCount, setSourcesCount] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)
  const [loadError, setLoadError] = useState(false)

  useEffect(() => {
    let active = true

    if (!user.isAuthenticated) {
      setCapabilities([])
      setCapabilitiesLoaded(false)
      setSourcesCount(null)
      setLoadError(false)
      return () => { active = false }
    }

    setLoading(true)
    setLoadError(false)

    Promise.allSettled([
      CapabilitiesService.getMyCapabilities(),
      SocialProfilesService.get(),
    ]).then(([capabilityResult, sourceResult]) => {
      if (!active) return

      if (capabilityResult.status === 'fulfilled') {
        setCapabilities(capabilityResult.value)
        setCapabilitiesLoaded(true)
      } else {
        setCapabilitiesLoaded(false)
        setLoadError(true)
      }

      if (sourceResult.status === 'fulfilled') {
        const { github_profile_url, linkedin_profile_url } = sourceResult.value
        setSourcesCount(Number(Boolean(github_profile_url)) + Number(Boolean(linkedin_profile_url)))
      } else {
        setSourcesCount(null)
      }
    }).finally(() => {
      if (active) setLoading(false)
    })

    return () => { active = false }
  }, [user.email, user.isAuthenticated])

  const sortedCapabilities = useMemo(
    () => [...capabilities].sort((a, b) => b.evidence_strength - a.evidence_strength),
    [capabilities],
  )
  const verifiedEvidenceCount = capabilities.reduce((sum, item) => sum + item.evidence_count, 0)
  const provenCapabilitiesCount = capabilities.filter((item) => item.evidence_count > 0).length
  const leadCapability = sortedCapabilities.find((item) => item.evidence_count > 0)
  const specialty = leadCapability?.capability_category || leadCapability?.capability_name

  const countText = (value: number | null, loaded: boolean) => {
    if (loading) return '…'
    return loaded && value !== null ? String(value) : '—'
  }

=======
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
  return (
    <section className="screen" id="u1">
      <div className={styles.phero}>
        <span className={styles.phav}>{user.avatar || 'أ'}</span>
        <div className={styles.phinfo}>
<<<<<<< HEAD
          <h1>{user.isAuthenticated ? user.name : 'حسابك'}</h1>
          <p>
            {user.isAuthenticated
              ? <>{user.email}{specialty ? ` · المجال: ${specialty}` : ' · لم تُسجّل قدرات مثبتة بعد'}</>
              : 'سجّل الدخول لعرض بيانات ملفك المهني.'}
          </p>
        </div>
        <div className={styles.phact}>
          <span className="pill ready">
            {user.isAuthenticated
              ? user.isEmailVerified ? 'البريد موثّق' : 'البريد بانتظار التوثيق'
              : 'غير مسجّل الدخول'}
          </span>
=======
          <h1>{user.name || 'حسابك'}</h1>
          <p>مهندس برمجيات · <span className="num">11</span> دليلًا · محدّث قبل ساعتين</p>
        </div>
        <div className={styles.phact}>
          <span className="pill ready">جاهز · Backend</span>
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
          <button className="btn ghost" onClick={() => navigate('/profile/passport')}>بطاقتك</button>
        </div>
      </div>

      <div className={styles.pgrid}>
        <div className={styles.pmain}>
          <div className={styles.statstrip}>
<<<<<<< HEAD
            <div><span className={`${styles.sv} num`}>{countText(verifiedEvidenceCount, capabilitiesLoaded)}</span><span className={styles.sk}>أدلة موثقة</span></div>
            <div><span className={`${styles.sv} num`}>{countText(provenCapabilitiesCount, capabilitiesLoaded)}</span><span className={styles.sk}>قدرات لها أدلة</span></div>
            <div><span className={`${styles.sv} num`}>{countText(sourcesCount, sourcesCount !== null)}</span><span className={styles.sk}>مصادر مرتبطة</span></div>
            <div><span className={`${styles.sv} num`}>{user.isAuthenticated ? user.isEmailVerified ? 'نعم' : 'لا' : '—'}</span><span className={styles.sk}>البريد موثق</span></div>
=======
            <div><span className={`${styles.sv} num`}>6</span><span className={styles.sk}>دليل موثّق</span></div>
            <div><span className={`${styles.sv} num`}>3</span><span className={styles.sk}>قدرة مثبتة</span></div>
            <div><span className={`${styles.sv} num`}>4</span><span className={styles.sk}>مصادر مرتبطة</span></div>
            <div><span className={`${styles.sv} num`}>2</span><span className={styles.sk}>تنتظر دليلًا</span></div>
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
          </div>

          <div className="box" style={{ marginTop: '1rem' }}>
            <div className={styles.secrow}>
              <h2>قدراتك المثبتة</h2>
              <button className={styles.linkbtn} onClick={() => navigate('/profile/timeline')}>عرض مسار التطور ←</button>
            </div>
<<<<<<< HEAD
            {loadError && <p className="note" role="alert">تعذر تحميل القدرات من الخادم. تحقق من اتصال الحساب وحاول مجددًا.</p>}
            <div className={styles.skcards} style={{ marginTop: '0.8rem' }}>
              {!user.isAuthenticated && <p className="note">سجّل الدخول لعرض القدرات والأدلة المرتبطة بحسابك.</p>}
              {user.isAuthenticated && loading && <p className="note" role="status">جارٍ تحميل بيانات ملفك…</p>}
              {user.isAuthenticated && !loading && capabilitiesLoaded && sortedCapabilities.length === 0 && (
                <p className="note">لا توجد قدرات مرتبطة بحسابك حتى الآن.</p>
              )}
              {user.isAuthenticated && capabilitiesLoaded && sortedCapabilities.slice(0, 4).map((capability) => {
                const score = Math.max(0, Math.min(100, capability.evidence_strength))
                return (
                  <div key={capability.capability_id} className={`${styles.skc} ${capability.evidence_count === 0 ? styles.pend : ''}`}>
                    <div className={styles.skch}>
                      <h4>{capability.capability_name}</h4>
                      <span className={styles.skv}>{score.toFixed(0)}%</span>
                    </div>
                    <div className={`${styles.skb} ${capability.evidence_count === 0 ? styles.g : ''}`}>
                      <i style={{ width: `${score}%` }} />
                    </div>
                    <div className={styles.skm}>
                      <span>{capability.evidence_count} دليل</span>
                      <span>{capability.capability_category || 'التصنيف غير محدد'}</span>
                    </div>
                  </div>
                )
              })}
=======
            <div className={styles.skcards} style={{ marginTop: '0.8rem' }}>
              {[
                { name: 'Problem Solving', score: 88, meta: '4 أدلة موثّقة', sub: 'LeetCode · محاكاة' },
                { name: 'UI/UX', score: 85, meta: '3 أدلة موثّقة', sub: 'محاكاة · Figma' },
                { name: 'Product Thinking', score: 78, meta: 'دليلان موثّقان', sub: 'محاكاة قُدرة' },
              ].map((s) => (
                <div key={s.name} className={styles.skc}>
                  <div className={styles.skch}><h4>{s.name}</h4><span className={styles.skv}>{s.score}%</span></div>
                  <div className={styles.skb}><i style={{ width: `${s.score}%` }} /></div>
                  <div className={styles.skm}><span>{s.meta}</span><span>{s.sub}</span></div>
                </div>
              ))}
              <div className={`${styles.skc} ${styles.pend}`}>
                <div className={styles.skch}><h4>Backend</h4><span className={styles.skv}>65%</span></div>
                <div className={`${styles.skb} ${styles.g}`}><i style={{ width: '65%' }} /></div>
                <div className={styles.skm}>
                  <span>تحت عتبة التوثيق</span>
                  <button className={`${styles.linkbtn} ${styles.gap}`} onClick={() => navigate('/profile/gaps')}>سد الفجوة</button>
                </div>
              </div>
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
            </div>
          </div>
        </div>

        <aside className={styles.pside}>
          <div className={`box ${styles.strengthbox}`}>
<<<<<<< HEAD
            <span className="lbl">حالة ملفك المهني</span>
            <p className={styles.strv} style={{ fontSize: '1.1rem' }}>
              {!user.isAuthenticated ? 'سجّل الدخول لعرض ملفك' : loading ? 'جارٍ التحميل…' : provenCapabilitiesCount ? `${provenCapabilitiesCount} قدرات لها أدلة` : 'بانتظار إضافة أدلة'}
            </p>
            <div className={styles.strrows}>
              {sortedCapabilities.filter((item) => item.evidence_count > 0).slice(0, 3).map((item) => (
                <div key={item.capability_id} className={styles.sr}>
                  <span className={styles.srd} />
                  <span>{item.capability_name}: <b>{item.evidence_strength.toFixed(0)}%</b></span>
                </div>
              ))}
              {user.isAuthenticated && capabilitiesLoaded && provenCapabilitiesCount === 0 && (
                <span className="note">لا توجد درجات مستندة إلى أدلة بعد.</span>
              )}
            </div>
          </div>
          <div className="box">
            <h3 style={{ fontSize: '0.98rem', margin: '0 0 0.6rem' }}>الخطوة التالية</h3>
            <p className="note" style={{ lineHeight: 1.6, margin: 0 }}>
              اربط GitHub أو LinkedIn وأضف أدلة حقيقية حتى تظهر قدراتك هنا.
            </p>
            <button className={styles.linkbtn} style={{ marginTop: '0.6rem' }} onClick={() => navigate('/profile/sources')}>
              إدارة المصادر ←
=======
            <span className="lbl">قوة ملفك الإجمالية</span>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: '0.3rem' }}>
              <span className={styles.strv}>72%</span>
              <span className="note">قوي وموثوق</span>
            </div>
            <div className={styles.strbar}><i style={{ width: '72%' }} /></div>
            <div className={styles.strrows}>
              {[
                { label: 'التوثيق الآلي', val: '85%' },
                { label: 'تنوع المصادر', val: '75%' },
                { label: 'حداثة الأدلة', val: '90%' },
                { label: 'تغطية المشروع', val: '68%' },
              ].map((r) => (
                <div key={r.label} className={styles.sr}>
                  <span className={styles.srd} />
                  <span>{r.label}: <b>{r.val}</b></span>
                </div>
              ))}
            </div>
          </div>
          <div className="box">
            <h3 style={{ fontSize: '0.98rem', margin: '0 0 0.6rem' }}>مكاسب سريعة</h3>
            <p className="note" style={{ lineHeight: 1.6, margin: 0 }}>
              إضافة اختبارات لمستودع <b>inventory-api</b> ترفع قوة ملفك مباشرة إلى 80%.
            </p>
            <button className={styles.linkbtn} style={{ marginTop: '0.6rem' }} onClick={() => navigate('/profile/evidence/2')}>
              افتح تفاصيل الدليل ←
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
            </button>
          </div>
        </aside>
      </div>
    </section>
  )
}
