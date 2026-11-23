/**
 * InvitePage — شاشة قبول دعوة فريق واردة (#inv).
 *
 * توفر تدفقاً واضحاً ومحكماً:
 * 1. معاينة تفاصيل الدعوة (المشكلة، القدرات المطلوبة، ما أثبته صاحب الدعوة وما ينقصه، ورسالته).
 * 2. قبول الدعوة مع إمكانية التراجع الفوري (Undo) قبل التحويل.
 * 3. الاعتذار بأدب مع إمكانية التراجع.
 */

import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, RotateCcw, ArrowLeft, XCircle, Clock } from 'lucide-react'
import { ROUTES } from '../../constants/routes'
import { Tag } from '../../components/ui/Tag'
import styles from './InvitePage.module.css'

type InviteStatus = 'preview' | 'accepted' | 'declined'

export function InvitePage() {
  const navigate = useNavigate()
  const [status, setStatus] = useState<InviteStatus>('preview')
  const [countdown, setCountdown] = useState(5)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (status === 'accepted') {
      setCountdown(5)
      timerRef.current = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            if (timerRef.current) clearInterval(timerRef.current)
            navigate(ROUTES.MASTER_PROFILE)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [status, navigate])

  const handleAccept = () => {
    setStatus('accepted')
  }

  const handleDecline = () => {
    setStatus('declined')
  }

  const handleUndo = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    setStatus('preview')
  }

  const handleImmediateProceed = () => {
    if (timerRef.current) clearInterval(timerRef.current)
    navigate(ROUTES.MASTER_PROFILE)
  }

  return (
    <div className={styles.invScreen} dir="rtl">
      <button
        type="button"
        className={styles.skip}
        onClick={() => navigate(ROUTES.MASTER_PROFILE)}
        aria-label="الرجوع إلى الملف الشخصي"
      >
        → لاحقًا
      </button>

      <div className={styles.inner}>
        {/* الحالة 1: تم قبول الدعوة مع خيار التراجع (Undo) */}
        {status === 'accepted' && (
          <div className={styles.stateCard} role="alert" aria-live="polite">
            <div className={styles.stateIconSuccess}>
              <CheckCircle2 size={36} aria-hidden="true" />
            </div>
            <h1 className={styles.stateTitle}>تم قبول الدعوة بنجاح!</h1>
            <p className={styles.stateDesc}>
              أصبحت الآن عضواً في فريق مشروع <b>«تطبيق مواد ومواعيد الجامعة»</b> مع محمد الدوسري.
            </p>
            <div className={styles.countdownBox}>
              <Clock size={16} aria-hidden="true" />
              <span>جاري التحويل تلقائياً إلى مساحة العمل خلال <b>{countdown}</b> ثوانٍ...</span>
            </div>
            <div className={styles.stateActions}>
              <button
                type="button"
                className={styles.ctaPrimary}
                onClick={handleImmediateProceed}
              >
                الانتقال إلى مساحة العمل الآن
                <ArrowLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={styles.undoBtn}
                onClick={handleUndo}
              >
                <RotateCcw size={16} aria-hidden="true" />
                تراجع عن القبول
              </button>
            </div>
          </div>
        )}

        {/* الحالة 2: تم الاعتذار مع خيار التراجع */}
        {status === 'declined' && (
          <div className={styles.stateCard} role="alert" aria-live="polite">
            <div className={styles.stateIconMuted}>
              <XCircle size={36} aria-hidden="true" />
            </div>
            <h1 className={styles.stateTitle}>تم الاعتذار عن الدعوة</h1>
            <p className={styles.stateDesc}>
              أبلغنا صاحب المشروع بلباقة بعدم تفرغك حالياً. يمكنك التراجع في أي وقت قبل انتهاء مهلة الدعوة.
            </p>
            <div className={styles.stateActions}>
              <button
                type="button"
                className={styles.ctaPrimary}
                onClick={() => navigate(ROUTES.MASTER_PROFILE)}
              >
                العودة إلى ملفي الشخصي
              </button>
              <button
                type="button"
                className={styles.undoBtn}
                onClick={handleUndo}
              >
                <RotateCcw size={16} aria-hidden="true" />
                تراجع وإعادة فتح الدعوة
              </button>
            </div>
          </div>
        )}

        {/* الحالة الرئيسية: معاينة تفاصيل الدعوة */}
        {status === 'preview' && (
          <>
            <div className={styles.invhead}>
              <span className={styles.invav} aria-hidden="true">م</span>
              <div>
                <span className={styles.lbl}>دعوة مشروع جديدة</span>
                <h1 className={styles.mainTitle}>محمد الدوسري يدعوك للانضمام لفريقه</h1>
                <p className={styles.note}>
                  وصلت قبل 3 دقائق · تنتهي الصلاحية بعد 7 أيام
                </p>
              </div>
            </div>

            <div className={styles.box}>
              <span className={styles.lbl}>المشكلة البرمجية المطروحة</span>
              <p className={styles.sumtxt}>
                تطبيق يساعد طلاب الجامعة على إيجاد موادهم ومواعيدهم وسجلهم الأكاديمي — أول نسخة إنتاجية خلال شهرين.
              </p>
              <div className={styles.hr} />
              <span className={styles.lbl}>القدرات المطلوبة منك</span>
              <div className={styles.row}>
                <Tag name="هندسة الأنظمة (Backend)" variant="proven" size="sm" />
                <Tag name="قواعد البيانات (Database)" variant="proven" size="sm" />
              </div>
              <p className={styles.noteHighlight}>
                تغطيتك لهاتين القدرتين <b className="num">91%</b> — أنتِ أعلى مرشّحة لديه بالأدلة الموثقة.
              </p>
            </div>

            <div className={styles.split}>
              <div className={styles.box}>
                <h2 className={styles.subHeading}>ما أثبته صاحب الدعوة</h2>
                <div className={styles.row}>
                  <Tag name="تصميم الواجهات UI/UX" variant="proven" evidenceCount={3} size="sm" />
                  <Tag name="التفكير بالمنتج Product" variant="proven" evidenceCount={2} size="sm" />
                </div>
                <p className={styles.note}>
                  7 أدلة موثّقة · قوة الملف 68
                </p>
              </div>

              <div className={styles.boxGap}>
                <h2 className={styles.subHeadingGap}>ما ينقصه</h2>
                <div className={styles.row}>
                  <Tag name="هندسة الأنظمة Backend" variant="claimed" size="sm" />
                  <Tag name="قواعد البيانات Database" variant="claimed" size="sm" />
                </div>
                <p className={styles.note}>
                  هذا سبب دعوتك للانضمام — شفافية كاملة بلا إخفاء لأي فجوة.
                </p>
              </div>
            </div>

            <div className={`${styles.box} ${styles.invmsg}`}>
              <span className={styles.lbl}>رسالة شخصية من صاحب الدعوة</span>
              <p>
                «أثبتُّ تصميم الواجهات UI/UX والتفكير بالمنتج في التحديات والمحاكاة، وأحتاج من يغطي هندسة الأنظمة الخلفية وقواعد البيانات. يمكنك مراجعة ملفي وأدلتي قبل أن تقرر.»
              </p>
            </div>

            <div className={styles.invact}>
              <button
                type="button"
                className={styles.ctaPrimary}
                onClick={handleAccept}
                id="acceptInviteBtn"
              >
                اقبل الدعوة
              </button>
              <button
                type="button"
                className={styles.btnGhost}
                onClick={handleDecline}
                id="declineInviteBtn"
              >
                اعتذر بلطف
              </button>
            </div>

            <p className={styles.noteFooter}>
              قبولك يفتح مساحة عمل مشتركة فورية لمراجعة المهام — ولا يلزمك بشيء قبل الاتفاق على نطاق العمل ومخرجاته.
            </p>
          </>
        )}
      </div>
    </div>
  )
}

export default InvitePage
