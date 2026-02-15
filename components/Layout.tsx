import type { Navigation_V2 } from 'lib/types'
// import Navbar from './Navbar'
import { useEffect, useState } from 'react'

import CtaButton from './CtaButton'
import Footer from './Footer'
import Navbar2 from './Navbar_2'
import NewsletterModal from './NewsletterModal'

const styles = {
  container:
    'min-h-screen max-w-[1511px] m-auto desktop:px-[100px] tab:px-[50px] px-[20px] mt-[100px] desktop:mt-[160px]',
  ctaContainer:
    'fixed top-1/2 tab:right-[1.5rem] right-[.5rem] transform -translate-y-1/2 z-50 flex flex-col gap-[10px] hidden tab:flex',
}
export default function Layout({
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
      {/* <Navbar {...navigation} /> */}
      <Navbar2 {...navigation} />
      {/* <GroupBar {...navigation} /> */}
      {/*<AlertBanner preview={preview} loading={loading} /> */}

      <div className={` ${blurMain ? 'overlay-wrapper' : ''}`}>
        <main className={styles.container}>
          <div className={styles.ctaContainer}>
            <div>
              <CtaButton name="newsletter" url="/newsletter" />
            </div>
            <CtaButton name="contact_sales" url="/get-in-touch" />
          </div>
          {children}
        </main>
      </div>
      <Footer {...navigation} />

      {/* Newsletter Modal */}
      {showNewsletterModal && <NewsletterModal onClose={() => setShowNewsletterModal(false)} />}
    </>
  )
}
