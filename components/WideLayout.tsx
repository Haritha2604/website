import type { Navigation_V2 } from 'lib/types'
import { useEffect, useState } from 'react'

import CtaButton from './CtaButton'
import Footer from './Footer'
import Navbar2 from './Navbar_2'
import NewsletterModal from './NewsletterModal'

const styles = {
  main: 'min-h-screen mt-[75px]',
  ctaContainer:
    'fixed top-1/2 tab:right-[1.5rem] right-[.5rem] transform -translate-y-1/2 z-50 flex flex-col gap-[10px] hidden tab:flex',
}

export default function WideLayout({
  preview,
  loading,
  children,
  navigation,
}: {
  preview?: boolean
  loading?: boolean
  children: React.ReactNode
  navigation: Navigation_V2
  slug?: string
  groups?: {
    slug: string
    title?: string
    name?: string
    navigationType: string
  }[]
}) {
  const [blurMain, setBlurMain] = useState(false)
  const [showNewsletterModal, setShowNewsletterModal] = useState(false)

  useEffect(() => {
    const handleToggleBlur = (e: Event) => {
      const { blurred } = (e as CustomEvent).detail
      setBlurMain(blurred)
    }

    window.addEventListener('toggle-blur', handleToggleBlur)
    return () => window.removeEventListener('toggle-blur', handleToggleBlur)
  }, [])

  const handleNewsletterClick = () => {
    setShowNewsletterModal(true)
  }

  return (
    <>
      <Navbar2 {...navigation} />
      <div className={` ${blurMain ? 'overlay-wrapper' : ''}`}>
        <main className={styles.main}>{children}</main>
      </div>
      <div className={styles.ctaContainer}>
        <div>
          <CtaButton name="newsletter" url="/newsletter" />
        </div>
        <CtaButton name="contact_sales" url="/get-in-touch" />
      </div>
      <Footer {...navigation} />

      {showNewsletterModal && <NewsletterModal onClose={() => setShowNewsletterModal(false)} />}
    </>
  )
}
