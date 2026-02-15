import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'

/**
 * Client-side access control for /de and /pl locales.
 *
 * Blocks access to German and Polish content until it's ready for production.
 * Only allows access when preview/draft mode query parameters are present.
 *
 * Usage: Wrap your page content with this component
 * ```
 * <LocaleAccessGate>
 *   <YourPageContent />
 * </LocaleAccessGate>
 * ```
 */
export default function LocaleAccessGate({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [hasAccess, setHasAccess] = useState(false)
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    const { locale, query } = router

    // Only restrict /de and /pl locales
    if (locale !== 'de' && locale !== 'pl') {
      setHasAccess(true)
      setIsChecking(false)
      return
    }

    // Check if accessing via Sanity Presentation tool
    const hasSanityPreview =
      query['sanity-preview-perspective'] !== undefined || query['preview'] !== undefined

    if (hasSanityPreview) {
      setHasAccess(true)
    } else {
      setHasAccess(false)
    }

    setIsChecking(false)
  }, [router])

  // Show loading state while checking
  if (isChecking) {
    return null
  }

  // Block access - show 404
  if (!hasAccess) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '48px', marginBottom: '16px' }}>404</h1>
          <p style={{ fontSize: '20px', color: '#666' }}>Page Not Found</p>
        </div>
      </div>
    )
  }

  // Allow access
  return <>{children}</>
}
