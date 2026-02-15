'use client'
import { useEffect } from 'react'

const GTM_ID = 'GTM-KNR6NVJ7'

export default function GTM() {
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const isCompanyUser = urlParams.get('company_user') === '1'

    if (isCompanyUser) {
      // console.log('GTM not loaded for company_user=1')
      return
    }

    // Setup dataLayer and gtag function
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({
      event: 'pageInit',
      visitor_type: 'NotLoggedIn',
    })

    window.gtag = function () {
      window.dataLayer.push(arguments)
    }

    window.gtag('consent', 'default', {
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      ad_storage: 'denied',
      analytics_storage: 'denied',
      wait_for_update: 2000,
    })

    window.gtag('set', 'ads_data_redaction', true)

    // Inject GTM script
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
    document.head.appendChild(script)

    // Add GTM noscript iframe fallback
    const iframe = document.createElement('iframe')
    iframe.src = `https://www.googletagmanager.com/ns.html?id=${GTM_ID}`
    iframe.height = '0'
    iframe.width = '0'
    iframe.style.display = 'none'
    iframe.style.visibility = 'hidden'
    document.body.appendChild(iframe)
  }, [])

  return null
}
