import { useEffect, useState } from 'react'
import { EvidenceService } from '../../../services/evidence.service'
import type { Evidence } from '../../../services/types'
import styles from '../ProfilePage.module.css'

interface EvidenceDetailTabProps {
  evidenceId: string
  navigate: (route: string) => void
}

const STATUS_LABELS: Record<Evidence['status'], string> = {
  VERIFIED: 'موثّق',
  PENDING: 'قيد المراجعة',
  CLAIMED: 'مُعلن',
  REJECTED: 'مرفوض',
}

export function EvidenceDetailTab({ evidenceId, navigate }: EvidenceDetailTabProps) {
  const [evidence, setEvidence] = useState<Evidence | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true
    EvidenceService.getAll().then((items) => {
      if (active) setEvidence(items.find((item) => item.id === evidenceId) || null)
    }).catch(() => {
      if (active) setError(true)
    }).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [evidenceId])

  return (
    <section className="screen" id="evd">
      <div className={styles.crumb}>
        <button className={styles.back} onClick={() => navigate('/profile/evidence')}>→ رجوع لأدلتي</button>
        <span>تفاصيل الدليل</span>
      </div>
      {loading && <p className="note" role="status">جارٍ تحميل الدليل…</p>}
      {error && <p className="note" role="alert">تعذر جلب الدليل من الخادم.</p>}
      {!loading && !error && !evidence && <p className="note">لم يُعثر على هذا الدليل ضمن حسابك.</p>}
      {evidence && (
        <div className={styles.pgrid}>
          <div className={styles.pmain}>
            <article className={`box ${styles.evdhead}`}>
              <div className={styles.evdtop}>
                <span className={`${styles.eic} ${styles.big}`}>{evidence.type.slice(0, 2)}</span>
                <div>
                  <h1>{evidence.title}</h1>
                  <p className="note">{evidence.description || 'لا يوجد وصف إضافي.'}</p>
                </div>
              </div>
              <dl>
                <dt>الحالة</dt><dd>{STATUS_LABELS[evidence.status]}</dd>
                <dt>النوع</dt><dd>{evidence.type}</dd>
                <dt>القوة</dt><dd>{evidence.strength}</dd>
                <dt>معرّف القدرة</dt><dd className="mono">{evidence.capabilityId}</dd>
                <dt>تاريخ الإضافة</dt><dd>{new Date(evidence.createdAt).toLocaleString('ar')}</dd>
              </dl>
            </article>
          </div>
        </div>
      )}
    </section>
  )
}
