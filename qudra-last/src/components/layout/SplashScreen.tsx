/**
 * SplashScreen — شاشة الإقلاع الافتتاحية لمنصة قُدرة.
 *
 * منقولة حرفياً من prototype.html (الأسطر 1796–1804 و 5152–5160):
 * - الهالة الضوئية والتوهج التزامني (Halo).
 * - رمز قُدرة وشعار قُدرة الخطي المعتمد.
 * - الشعار اللفظي المعتمد «من الكلام إلى الدليل».
 * - شريط التقدم المتحرك (Loading Bar).
 * - السلوك الزمني: 2750ms تلقائياً أو عند النقر المباشر للتخطي،
 *   مع مراعاة prefers-reduced-motion.
 * - v4: تظهر على الصفحة الرئيسية فقط، ومرة واحدة لكل جهاز (localStorage).
 *
 * راجع PROJECT_MAP.md → src/components/layout/SplashScreen.tsx للتفاصيل الكاملة.
 */

import { useState, useEffect, useCallback } from 'react'
import { QudraLogo } from '../ui/QudraLogo'
import styles from './SplashScreen.module.css'

const SPLASH_KEY = 'qudra_splash_dismissed'

export function SplashScreen() {
  const [shouldRender, setShouldRender] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    // v4: الصفحة الرئيسية فقط، مرة واحدة لكل جهاز
    if (window.location.pathname !== '/') return false
    let alreadyShown = false
    try {
      alreadyShown = localStorage.getItem(SPLASH_KEY) === 'true'
    } catch {
      /* التخزين غير متاح — نعرض الشاشة */
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return !alreadyShown && !reduceMotion
  })

  const [isLit, setIsLit] = useState<boolean>(false)
  const [isGone, setIsGone] = useState<boolean>(false)

  const dismiss = useCallback(() => {
    setIsGone(true)
    try {
      localStorage.setItem(SPLASH_KEY, 'true')
    } catch {
      /* تجاهل */
    }
    // إزالة المكون من DOM نهائياً بعد انتهاء تأثير التلاشي (0.55s)
    setTimeout(() => {
      setShouldRender(false)
    }, 600)
  }, [])

  useEffect(() => {
    if (!shouldRender) return

    // تفعيل فئة lit لبدء حركات الهالة
    const litTimer = setTimeout(() => {
      setIsLit(true)
    }, 50)

    // المؤقت الزمني الحرفي من prototype.html: 2750 مللي ثانية
    const autoDismissTimer = setTimeout(() => {
      dismiss()
    }, 2750)

    return () => {
      clearTimeout(litTimer)
      clearTimeout(autoDismissTimer)
    }
  }, [shouldRender, dismiss])

  if (!shouldRender) return null

  return (
    <div
      className={`${styles.splash} ${isLit ? styles.lit : ''} ${isGone ? styles.gone : ''}`}
      dir="rtl"
      role="status"
      aria-label="جارٍ التشغيل"
      onClick={dismiss}
    >
      <div className={styles.spIn}>
        <span className={styles.spHalo} aria-hidden="true" />
        <QudraLogo
          size={96}
          className={styles.spMark}
          aria-hidden="true"
          alt=""
        />
        <QudraLogo
          variant="wordmark"
          width={240}
          className={styles.spLock}
          alt="قُدرة"
        />
        <span className={styles.spTag}>
          من الكلام إلى <b>الدليل</b>
        </span>
        <span className={styles.spBar} aria-hidden="true">
          <i />
        </span>
      </div>
    </div>
  )
}
export default SplashScreen
