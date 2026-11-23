/**
 * RoleSelectPage — شاشة اختيار مسار الحساب (الخطوة 1 من 3).
 *
 * تتيح للمستخدم تحديد غايته الأساسية من منصة قُدرة:
 * - مهندس أو مستقل: إثبات الكفاءات بالأدلة البرمجية وسد الفجوات.
 * - شركة أو صاحب مشروع: طرح المشكلات التقنية والوصول لأصحاب الكفاءات الموثقة.
 */

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '../../constants/routes'
import { useRole } from '../../contexts/useRole'
import type { Role } from '../../contexts/role-context-types'
import styles from './RoleSelectPage.module.css'

export function RoleSelectPage() {
  const navigate = useNavigate()
  const { switchRole } = useRole()
  const [selectedRole, setSelectedRole] = useState<Role | null>(null)

  const handleSelectRole = (r: Role) => {
    setSelectedRole(r)
  }

  const handleContinue = () => {
    if (!selectedRole) return
    switchRole(selectedRole)
    // UIUX: الخطوة التالية في الرحلة هي «الهوية» (كان يقفز إلى /problem أو /profile ويتجاوز الخطوتين 2 و3).
    navigate(ROUTES.ONBOARDING_IDENTITY)
  }

  return (
    <div className={styles.pick} dir="rtl">
      <div className={styles.pinner}>
        <span className={styles.stepTag} aria-current="step">الخطوة 1 من 3 • اختيار مسار الحساب</span>
        <h1>كيف ستستخدم قُدرة؟</h1>
        <p className={styles.plede}>
          نجهّز لك المساحة المناسبة لاحتياجك. يمكنك التبديل بينهما لاحقاً من قائمة حسابك بكل سهولة.
        </p>

        <div className={styles.pcards} role="radiogroup" aria-label="اختيار الدور">
          <button
            type="button"
            role="radio"
            className={`${styles.pcard} ${selectedRole === 'c' ? styles.active : ''}`}
            data-role="c"
            onClick={() => handleSelectRole('c')}
            aria-checked={selectedRole === 'c'}
          >
            <span className={styles.pico}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
                <circle cx="12" cy="12" r="4" />
              </svg>
            </span>
            <span className={styles.ptxt}>
              <b>أنا شركة أو صاحب مشروع</b>
              <em>لديّ مشكلة تقنية أريد حلها، وأبحث عمّن يملك دليلاً موثقاً على قدرته.</em>
            </span>
            <span className={styles.pmark} />
          </button>

          <button
            type="button"
            role="radio"
            className={`${styles.pcard} ${selectedRole === 'u' ? styles.active : ''}`}
            data-role="u"
            onClick={() => handleSelectRole('u')}
            aria-checked={selectedRole === 'u'}
          >
            <span className={styles.pico}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6" />
                <path d="m9 15 2 2 4-4" />
              </svg>
            </span>
            <span className={styles.ptxt}>
              <b>أنا مهندس أو مستقل</b>
              <em>لديّ كفاءات أريد إثباتها بالأدلة البرمجية، ومعرفة ما ينقصني بدقة.</em>
            </span>
            <span className={styles.pmark} />
          </button>
        </div>

        <button
          className={styles.btn}
          id="roleGo"
          disabled={!selectedRole}
          onClick={handleContinue}
          aria-describedby={!selectedRole ? 'roleDisabledReason' : undefined}
        >
          متابعة
        </button>

        {!selectedRole && (
          <p id="roleDisabledReason" className={styles.disabledHint} role="status">
            * يرجى اختيار أحد الدورين أعلاه لتفعيل زر المتابعة.
          </p>
        )}
      </div>
    </div>
  )
}
