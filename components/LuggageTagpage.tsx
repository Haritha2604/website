import { Container, Layout } from 'components'
import { Wysiwyg } from 'components'
import type { luggageTagType, Navigation_V2 } from 'lib/types'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import HubSpotForm from '@/components/HubspotForm/HubSpotForm'

import Seo from './Seo'

interface luggageTagTemplateProps {
  preview?: boolean
  loading?: boolean
  navigation: Navigation_V2
  content: luggageTagType
}

const TextColor = 'text-[#575756]'

const styles = {
  container: 'w-full desktop:w-full custom-portable-text',
  title: `text-4xl font-bold mb-4 ${TextColor}`,
  subtitle: `text-lg laptop:text-xl font-medium mb-6 ${TextColor}`,
  referenceId: `text-sm text-gray-500 mb-6`,
  contentContainer: `prose max-w-none ${TextColor}`,
}

export default function LuggageTagpage(props: luggageTagTemplateProps) {
  const { preview, navigation, loading, content } = props
  const { title, description, image, alt, hubspotformid } = content || {}
  const router = useRouter()
  const { submissionGuid } = router.query
  const [showThanks, setShowThanks] = useState(false)
  const [uniqueCode, setUniqueCode] = useState<string | undefined>(undefined)
  const FORM_ID = hubspotformid // set to your actual HubSpot formId
  const STORAGE_KEY = `lt_submitted_${FORM_ID}`
  useEffect(() => {
    if (typeof window === 'undefined') return
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return
    try {
      const parsed = JSON.parse(raw) as { uniqueCode?: string }
      setUniqueCode(parsed.uniqueCode || undefined)
      setShowThanks(true)
    } catch {
      // ignore parse errors
    }
  }, [STORAGE_KEY])
  return (
    <>
      <Seo seo={content?.seo} />

      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !content ? (
            <h5>Loading…</h5>
          ) : (
            <>
              {/* Optional Reference ID */}
              {submissionGuid && (
                <div className={`${styles.referenceId} text-center`}>
                  <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-green-800">
                    Reference ID: {submissionGuid as string}
                  </span>
                </div>
              )}

              {/* 70/30 grid on desktop, stacked on mobile */}
              <div className="grid grid-cols-1 items-start gap-10 desktop:grid-cols-[65%_35%]">
                {/* LEFT: Title, Image, Description */}
                <div className={styles.container}>
                  <div className="mb-6 rounded-lg text-left">
                    {title && <h1 className={styles.title}>{title}</h1>}
                  </div>

                  {image && (
                    <div className="mb-6">
                      <Image
                        src={image}
                        width={1200}
                        height={675}
                        className="h-auto w-full rounded-[10px] shadow-sm"
                        alt={alt || 'Luggage Tag Image'}
                        sizes="(max-width: 1024px) 100vw, 70vw"
                        priority
                      />
                    </div>
                  )}

                  {description && (
                    <div className={styles.contentContainer}>
                      <Wysiwyg content={description as any} />
                    </div>
                  )}
                </div>

                {/* RIGHT: Sticky Form */}
                <aside className="desktop:sticky desktop:top-6">
                  <div className="rounded-lg border border-gray-100 bg-white shadow-lg laptop:p-6">
                    {/* REPLACE the area where you currently render <HubSpotForm ... /> for this page */}
                    {showThanks ? (
                      <div
                        className="rounded-lg border border-green-200 bg-green-50 p-6"
                        role="status"
                        aria-live="polite"
                      >
                        <h3 className="mb-2 text-xl font-semibold">Thank you!</h3>
                        <p className="">
                          Please note the unique code generated and submit it at Booth C310 to
                          collect your personalised luggage tag.
                        </p>
                        {uniqueCode && (
                          <p className="mt-3 text-sm">
                            Your unique number:{' '}
                            <span className="font-mono font-semibold">{uniqueCode}</span>
                          </p>
                        )}
                      </div>
                    ) : (
                      <HubSpotForm
                        /* your existing props */
                        // page="luggage-tag"
                        formId={hubspotformid}
                        // onUniqueCode={setUniqueCode} // ADD
                        // onSubmitted={() =>
                        //     setShowThanks(true)
                        // } // ADD
                      />
                    )}
                  </div>
                </aside>
              </div>
            </>
          )}
        </Container>
      </Layout>
    </>
  )
}
