/**
 * RouteTransition: انتقال ناعم بين الصفحات (UIUX 2026-11-09).
 *
 * المفتاح هو المسار، فكل صفحة جديدة تدخل بتلاشٍ وانزلاق خفيف (260ms) بدل القفز.
 * الحركة في globals.css تحت .route-in، وتتوقف مع prefers-reduced-motion.
 */
import type { ReactNode } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

export function RouteTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  return (
    <div key={pathname} className="route-in">
      {children}
    </div>
  )
}

/** غلاف للصفحات العامة (الرئيسية، التسجيل، الإعداد) التي لا تمر عبر MainLayout */
export function PublicShell() {
  return (
    <RouteTransition>
      <Outlet />
    </RouteTransition>
  )
}
