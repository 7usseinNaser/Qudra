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

  return (
    <section className="screen" id="u3">
      <div className={styles.headrow}>
        <div>
          <span className={styles.eyebrow}>My Evidence</span>
          <h1 className={styles.scrt}>{evidence.length} دليلًا من حسابك</h1>
          <p className={styles.scrp}>الحالة والتفاصيل هنا مستلمة من خدمة الأدلة.</p>
        </div>
      </div>

      <div className={styles.pgrid}>
        <div className={styles.pmain}>
          <div className={styles.filters}>
            {(['all', 'VERIFIED', 'PENDING', 'CLAIMED', 'REJECTED'] as const).map((status) => (
              <button key={status} type="button" className={`${styles.flt} ${filter === status ? styles.on : ''}`} onClick={() => setFilter(status)}>
                {status === 'all' ? 'الكل' : STATUS_LABELS[status]} <span className={styles.fc}>{counts[status]}</span>
              </button>
            ))}
          </div>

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
      </div>
    </section>
  )
}
