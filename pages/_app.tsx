import '../styles/globals.css'
// import LocaleAccessGate from 'components/LocaleAccessGate'
import PreviewProvider from 'components/PreviewProvider'
import VisualEditingProvider from 'components/VisualEditingProvider'
import type { AppProps } from 'next/app'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'

declare global {
  interface Window {
    currentUser?: any
    dataLayer: any[]
    gtag: (...args: any[]) => void
    __ucCmp?: {
      refreshScripts: () => void
      showFirstLayer: () => void
      showSecondLayer: () => void
    }
  }
}
export interface SharedPageProps {
  draftMode: boolean
  token: string
}

export default function App({ Component, pageProps }: AppProps) {
  const [isMounted, setIsMounted] = useState(false)
  const router = useRouter()

  const DisableDraftButton = () => (
    <button
      type="button"
      onClick={async () => {
        await fetch('/api/disable-draft', { credentials: 'include' })
        router.replace(router.asPath)
      }}
      className="fixed bottom-[100px] left-2 rounded bg-slate-900 px-2 py-1 text-xs text-slate-100 shadow"
      title="Click to disable Draft Mode"
    >
      Exit draft mode
    </button>
  )

  useEffect(() => {
    const handleRouteChange = (url: string) => {
      if (url.includes('sanity-preview-secret')) {
        return
      }
    }

    router.events.on('routeChangeComplete', handleRouteChange)

    return () => {
      router.events.off('routeChangeComplete', handleRouteChange)
    }
  }, [router.events])

  useEffect(() => {
    setIsMounted(true)

    const excludedPaths = ['/about/our-policies/privacy-policy', '/legal-notice']
    const currentPath = router.asPath.split('?')[0]
    const shouldExclude = excludedPaths.includes(currentPath)

    if (shouldExclude) {
      document.body.classList.add('exclude-usercentrics-popup')
    } else {
      document.body.classList.remove('exclude-usercentrics-popup')
      const existingScript = document.getElementById('usercentrics-cmp')
      if (!existingScript) {
        const script = document.createElement('script')
        script.id = 'usercentrics-cmp'
        script.src = 'https://web.cmp.usercentrics.eu/ui/loader.js'
        script.setAttribute('data-settings-id', 'JvU_wi4rJD5g2C')
        script.async = true
        document.head.appendChild(script)
      }
    }

    if (typeof window !== 'undefined' && window.__ucCmp?.refreshScripts) {
      setTimeout(() => {
        window.__ucCmp?.refreshScripts()
      }, 1000)
    }
  }, [router.asPath])

  if (pageProps.draftMode) {
    return (
      <>
        <PreviewProvider token={pageProps.token}>
          <Component {...pageProps} />
          <VisualEditingProvider />
          <DisableDraftButton />
        </PreviewProvider>
      </>
    )
  }

  return (
    // <LocaleAccessGate>
    <Component {...pageProps} />
    // </LocaleAccessGate>
  )
}
