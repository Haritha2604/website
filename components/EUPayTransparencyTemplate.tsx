import { Container, Layout, Wysiwyg } from 'components'
import type { EUPayTransparencySurveyType, Navigation_V2 } from 'lib/types'
import Image from 'next/image'
import { useCallback, useState } from 'react'
import EUPayTransparencyWizard, {
  buildZapierPayload,
  EUSurveyAnswers,
  EUSurveyContact,
} from '@/components/forms/EUPayTransparencyWizard'

import Seo from './Seo'

/**
 * EUPayTransparencyTemplate Skeleton
 *
 * Mirrors HrLandscapeTemplate structure and integrates functional wizard logic.
 */

interface HeroContent {
  title?: string
  subtitle?: string
  description?: any
  image?: string
  alt?: string
}

interface EUPayTransparencyTemplateProps {
  preview?: boolean
  loading?: boolean
  navigation: Navigation_V2
  content: EUPayTransparencySurveyType
}

export default function EUPayTransparencyTemplate(props: EUPayTransparencyTemplateProps) {
  const { preview, loading, navigation, content } = props
  const {
    heroTitle,
    content: portableContent,
    imageUrl,
    imageAlt,
    contactEmail,
    zapierEvent,
  } = content || {}

  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const onComplete = useCallback(
    async (answers: EUSurveyAnswers, contact: EUSurveyContact) => {
      try {
        setSubmitting(true)
        const payload = buildZapierPayload(answers, contact)
        // console.log('Submitting payload to Zapier:', payload)
        const res = await fetch('/api/zapier/forward', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            event: zapierEvent,
            contactEmail,
            payload,
          }),
        })
        if (!res.ok) {
          const text = await res.text().catch(() => '')
          throw new Error(`Forward failed: ${res.status} ${text}`)
        }
        setSubmitted(true)
      } catch (err) {
        console.error(err)
        alert('Sorry, something went wrong while submitting. Please try again.')
      } finally {
        setSubmitting(false)
      }
    },
    [zapierEvent, contactEmail],
  )
  const hasImage = !!imageUrl
  return (
    <>
      <Seo seo={content?.seo} />
      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {/* HERO */}
          <section id="hero" className="mb-4 p-8 pb-10 text-start">
            {heroTitle && <h1 className="text-2xl font-semibold laptop:text-3xl">{heroTitle}</h1>}
            <Wysiwyg content={portableContent as any} />
          </section>

          {/* PRIMARY TWO-COLUMN SECTION */}
          <section
            id="primary"
            className="flex flex-col items-start gap-6 laptop:grid laptop:grid-cols-12"
          >
            {/* Left (Image) */}
            <div className="w-full overflow-hidden rounded-2xl border border-gray-100 bg-background_light_blue shadow-sm laptop:col-span-5">
              {hasImage ? (
                <Image
                  src={imageUrl as string}
                  alt={imageAlt || ''}
                  width={1200}
                  height={900}
                  className="h-auto w-full rounded"
                  priority
                />
              ) : (
                <div className="flex h-64 w-full items-center justify-center rounded bg-gray-100 text-gray-400">
                  {/* Placeholder if no image */}
                  <span>EU Pay Transparency</span>
                </div>
              )}
            </div>

            {/* Right (Wizard/Module) */}
            <div className="w-full laptop:col-span-7">
              <div className="rounded-2xl border border-gray-200 bg-background_light_blue shadow-sm">
                <div className="max-h-[70vh] overflow-y-auto p-6 laptop:p-8">
                  <EUPayTransparencyWizard
                    onComplete={onComplete}
                    submitting={submitting}
                    submitted={submitted}
                  />

                  {contactEmail && !submitted && (
                    <p className="mt-6 text-sm text-[#575756]">
                      Do you have questions? Contact{' '}
                      <a className="text-[#004F9E]" href={`mailto:${contactEmail}`}>
                        {contactEmail}
                      </a>
                      .
                    </p>
                  )}

                  {/* {submitted && (
                                        <p className="mt-6 text-sm text-green-600">
                                            Thank you! Your submission has been
                                            received.
                                        </p>
                                    )} */}
                </div>
              </div>
            </div>
          </section>

          <div className="h-12" />
        </Container>
      </Layout>
    </>
  )
}
