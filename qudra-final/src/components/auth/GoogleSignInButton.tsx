import { useEffect, useRef, useState } from 'react'
import styles from './GoogleSignInButton.module.css'

const GIS_SCRIPT_SRC = 'https://accounts.google.com/gsi/client'
const GIS_LOAD_TIMEOUT_MS = 15000

type Status = 'loading' | 'ready' | 'error' | 'unavailable'

let gisLoadPromise: Promise<void> | null = null

function loadGoogleIdentityServices(): Promise<void> {
  if (window.google?.accounts?.id) {
    return Promise.resolve()
  }
  if (gisLoadPromise) {
    return gisLoadPromise
  }

  gisLoadPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${GIS_SCRIPT_SRC}"]`,
    )
    const script = existing ?? document.createElement('script')
    let timeoutId: number | undefined

    const cleanup = () => {
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId)
      }
      script.removeEventListener('load', handleLoad)
      script.removeEventListener('error', handleError)
    }

    const handleLoad = () => {
      cleanup()
      if (window.google?.accounts?.id) {
        resolve()
      } else {
        reject(new Error('Google Identity Services did not initialise.'))
      }
    }

    const handleError = () => {
      cleanup()
      reject(new Error('Failed to load Google Identity Services.'))
    }

    script.addEventListener('load', handleLoad, { once: true })
    script.addEventListener('error', handleError, { once: true })
    timeoutId = window.setTimeout(() => {
      cleanup()
      reject(new Error('Timed out loading Google Identity Services.'))
    }, GIS_LOAD_TIMEOUT_MS)

    if (!existing) {
      script.src = GIS_SCRIPT_SRC
      script.async = true
      script.defer = true
      document.head.appendChild(script)
    }
  }).catch((error: unknown) => {
    gisLoadPromise = null
    throw error
  })

  return gisLoadPromise
}

export interface GoogleSignInButtonProps {
  onCredential: (credential: string) => void | Promise<void>
  onError?: (message: string) => void
  disabled?: boolean
  busy?: boolean
}

export function GoogleSignInButton({
  onCredential,
  onError,
  disabled = false,
  busy = false,
}: GoogleSignInButtonProps) {
  const clientId = (import.meta.env.VITE_GOOGLE_CLIENT_ID || '').trim()
  const hostRef = useRef<HTMLDivElement>(null)
  const onCredentialRef = useRef(onCredential)
  const onErrorRef = useRef(onError)
  const [status, setStatus] = useState<Status>(clientId ? 'loading' : 'unavailable')

  useEffect(() => {
    onCredentialRef.current = onCredential
  }, [onCredential])

  useEffect(() => {
    onErrorRef.current = onError
  }, [onError])

  useEffect(() => {
    if (!clientId) {
      setStatus('unavailable')
      return
    }

    let cancelled = false
    setStatus('loading')

    loadGoogleIdentityServices()
      .then(() => {
        const host = hostRef.current
        if (cancelled || !host) {
          return
        }

        host.replaceChildren()
        window.google!.accounts.id.initialize({
          client_id: clientId,
          callback: (response) => {
            if (response.credential) {
              void onCredentialRef.current(response.credential)
            } else {
              onErrorRef.current?.('لم نتمكن من قراءة استجابة Google. حاول مرة أخرى.')
            }
          },
          auto_select: false,
          cancel_on_tap_outside: true,
          ux_mode: 'popup',
          locale: 'ar',
        })
        window.google!.accounts.id.renderButton(host, {
          theme: 'outline',
          size: 'large',
          text: 'continue_with',
          shape: 'pill',
          logo_alignment: 'center',
          width: 320,
          locale: 'ar',
        })
        setStatus('ready')
      })
      .catch(() => {
        if (cancelled) {
          return
        }
        setStatus('error')
        onErrorRef.current?.('تعذر تحميل خدمة تسجيل الدخول عبر Google. تحقق من اتصال الإنترنت.')
      })

    return () => {
      cancelled = true
    }
  }, [clientId])

  if (status === 'unavailable') {
    return (
      <div className={styles.unavailable} role="status">
        <span className={styles.unavailableTitle}>تسجيل الدخول عبر Google</span>
        <span>غير مُعدّ في هذه البيئة.</span>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <p className={styles.error} role="alert">
        تعذر تحميل خدمة تسجيل الدخول عبر Google. يمكنك استخدام البريد وكلمة المرور.
      </p>
    )
  }

  const isBusy = busy || disabled

  return (
    <div className={styles.wrapper} aria-busy={isBusy}>
      <div
        ref={hostRef}
        className={`${styles.host} ${isBusy ? styles.hostBusy : ''}`}
      />
      {status === 'loading' && !isBusy && (
        <span className={styles.loading}>جارٍ تحميل Google…</span>
      )}
      {busy && (
        <div className={styles.busyOverlay} role="status">
          <span className={styles.spinner} aria-hidden="true" />
          <span>جارٍ تسجيل الدخول…</span>
        </div>
      )}
    </div>
  )
}

export default GoogleSignInButton
