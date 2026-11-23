/**
 * CountUp: رقم يعدّ من الصفر عند الظهور (UIUX 2026-11-13).
 *
 * يكتب النص مباشرة في العنصر (ref) بدل state، فلا يعيد رسم الشجرة كل إطار.
 * مع prefers-reduced-motion يظهر الرقم النهائي فوراً. الأرقام لاتينية دائماً.
 */
import { useEffect, useRef } from 'react'

interface CountUpProps {
  value: number
  suffix?: string
  /** مدة العدّ بالمللي ثانية */
  duration?: number
  className?: string
}

export function CountUp({ value, suffix = '', duration = 800, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = `${value}${suffix}`
      return
    }
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      el.textContent = `${Math.round(value * eased)}${suffix}`
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value, suffix, duration])

  return (
    <span ref={ref} className={`num ${className ?? ''}`} aria-label={`${value}${suffix}`}>
      {`${value}${suffix}`}
    </span>
  )
}
