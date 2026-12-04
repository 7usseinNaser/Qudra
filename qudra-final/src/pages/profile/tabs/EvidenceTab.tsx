<<<<<<< HEAD
import { useEffect, useMemo, useState } from 'react'
import { EvidenceService } from '../../../services/evidence.service'
import type { Evidence } from '../../../services/types'
import { useRole } from '../../../contexts/useRole'
import styles from '../ProfilePage.module.css'

interface EvidenceTabProps {
  onOpenEvidence: (id: string) => void
}

const STATUS_LABELS: Record<Evidence['status'], string> = {
  VERIFIED: 'موثّق',
  PENDING: 'قيد المراجعة',
  CLAIMED: 'مُعلن',
  REJECTED: 'مرفوض',
}

export function EvidenceTab({ onOpenEvidence }: EvidenceTabProps) {
  const [filter, setFilter] = useState<'all' | Evidence['status']>('all')
  const { user } = useRole()
  const [evidence, setEvidence] = useState<Evidence[]>([])
  const [loading, setLoading] = useState(true)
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
      if (active) setEvidence(items)
    }).catch(() => {
      if (active) setError(true)
    }).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [user.isAuthenticated])

  const counts = useMemo(() => ({
    all: evidence.length,
    VERIFIED: evidence.filter((item) => item.status === 'VERIFIED').length,
    PENDING: evidence.filter((item) => item.status === 'PENDING').length,
    CLAIMED: evidence.filter((item) => item.status === 'CLAIMED').length,
    REJECTED: evidence.filter((item) => item.status === 'REJECTED').length,
  }), [evidence])
  const visible = filter === 'all' ? evidence : evidence.filter((item) => item.status === filter)
=======
import { useState } from 'react'
import styles from '../ProfilePage.module.css'
import { MY_EVIDENCES } from '../profile-data'

interface EvidenceTabProps {
  onOpenEvidence: (idx: number) => void
}

export function EvidenceTab({ onOpenEvidence }: EvidenceTabProps) {
  const [filter, setFilter] = useState<'all' | 'موثّق' | 'مرتبط' | 'ذاتي'>('all')

  const filtered = MY_EVIDENCES.filter((e) => filter === 'all' || e.level === filter)

  const counts = { all: 11, 'موثّق': 6, 'مرتبط': 3, 'ذاتي': 2 }
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8

  return (
    <section className="screen" id="u3">
      <div className={styles.headrow}>
        <div>
          <span className={styles.eyebrow}>My Evidence</span>
<<<<<<< HEAD
          <h1 className={styles.scrt}>{evidence.length} دليلًا من حسابك</h1>
          <p className={styles.scrp}>الحالة والتفاصيل هنا مستلمة من خدمة الأدلة.</p>
=======
          <h1 className={styles.scrt}>‏<span className="num">11</span> دليلًا، كلها قابلة للفحص</h1>
          <p className={styles.scrp}>
            أي شركة تفتح ملفك ترى المصدر والتاريخ ومستوى التحقق. لا شيء مخفي، ولا شيء مبالغ فيه.
          </p>
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
        </div>
      </div>

      <div className={styles.pgrid}>
        <div className={styles.pmain}>
          <div className={styles.filters}>
<<<<<<< HEAD
            {(['all', 'VERIFIED', 'PENDING', 'CLAIMED', 'REJECTED'] as const).map((status) => (
              <button key={status} type="button" className={`${styles.flt} ${filter === status ? styles.on : ''}`} onClick={() => setFilter(status)}>
                {status === 'all' ? 'الكل' : STATUS_LABELS[status]} <span className={styles.fc}>{counts[status]}</span>
=======
            {(['all', 'موثّق', 'مرتبط', 'ذاتي'] as const).map((f) => (
              <button key={f} className={`${styles.flt} ${filter === f ? styles.on : ''}`} onClick={() => setFilter(f)}>
                {f === 'all' ? 'الكل' : f === 'ذاتي' ? 'مُعلن' : f} <span className={styles.fc}>{counts[f]}</span>
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
              </button>
            ))}
          </div>

<<<<<<< HEAD
          {!user.isAuthenticated && <p className="note">سجّل الدخول لعرض الأدلة المرتبطة بحسابك.</p>}
          {user.isAuthenticated && loading && <p className="note" role="status">جارٍ تحميل أدلتك…</p>}
          {error && <p className="note" role="alert">تعذر تحميل الأدلة من الخادم.</p>}
          {!loading && !error && visible.length === 0 && <p className="note">لا توجد أدلة في هذه الحالة.</p>}
          <div className={styles.evlist}>
            {visible.map((item) => (
              <button key={item.id} type="button" className={styles.evi} style={{ width: '100%', color: 'inherit', font: 'inherit', textAlign: 'right' }} onClick={() => onOpenEvidence(item.id)}>
                <span className={styles.eic}>{item.type.slice(0, 2)}</span>
                <span>
                  <strong>{item.title}</strong>
                  <span className={styles.em}>
                    <span>النوع: <b>{item.type}</b></span>
                    <span>القوة: <b>{item.strength}</b></span>
                    <span>التاريخ: <b className="mono">{new Date(item.createdAt).toLocaleDateString('ar')}</b></span>
                  </span>
                </span>
                <span className={styles.er}><span className={`${styles.vb} ${item.status === 'VERIFIED' ? styles.v1 : item.status === 'PENDING' ? styles.v2 : styles.v3}`}><span className={styles.dot} /> {STATUS_LABELS[item.status]}</span></span>
              </button>
            ))}
          </div>
        </div>
=======
          <div className={styles.evlist}>
            {filtered.map((e, idx) => (
              <div
                key={`${e.title}-${idx}`}
                className={`${styles.evi} ${e.level === 'ذاتي' ? styles.weak : ''}`}
                onClick={() => onOpenEvidence(MY_EVIDENCES.indexOf(e))}
                style={{ cursor: 'pointer' }}
              >
                <span className={styles.eic}>{e.src.slice(0, 2).toUpperCase()}</span>
                <div>
                  <h4>{e.title}</h4>
                  <div className={styles.em}>
                    <span>النوع: <b>{e.type}</b></span>
                    <span>المهارة: <b>{e.skill}</b></span>
                    <span>التاريخ: <b className="mono">{e.date}</b></span>
                  </div>
                </div>
                <span className={styles.er}>
                  <span className={`${styles.vb} ${e.level === 'موثّق' ? styles.v1 : e.level === 'مرتبط' ? styles.v2 : styles.v3}`}>
                    <span className={styles.dot} /> {e.level}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <aside className={styles.pside}>
          <div className={`box ${styles.pcard}`}>
            <h3>توزيع التوثيق</h3>
            <div style={{ display: 'grid', gap: '0.6rem', marginTop: '0.8rem' }}>
              {[
                { cls: styles.v1, label: 'موثّق', stat: '6 من 11 (55%)' },
                { cls: styles.v2, label: 'مرتبط', stat: '3 من 11 (27%)' },
                { cls: styles.v3, label: 'مُعلن', stat: '2 من 11 (18%)' },
              ].map((r) => (
                <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                  <span className={`${styles.vb} ${r.cls}`}><span className={styles.dot} /> {r.label}</span>
                  <span className="mono">{r.stat}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
      </div>
    </section>
  )
}
