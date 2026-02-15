import { Button } from 'components'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import React from 'react'

// Dynamically import HubSpotForm with SSR disabled to avoid window is not defined errors
const HubSpotForm = dynamic(() => import('@/components/HubspotForm/HubSpotForm'), { ssr: false })

interface JumboCtaProps {
  panel?: {
    title?: string
    description?: string
    image?: string
    alt?: string
    formId?: string
    cta?: { label: string; url: string; openInNewTab?: boolean }
  }
}

export default function JumboCta({ panel }: JumboCtaProps) {
  if (!panel) return null
  const { title, description, image, alt, formId, cta } = panel

  return (
    <section className="w-full rounded-lg bg-background_light_blue py-16">
      <div className="mx-auto max-w-[1512px] px-4 tab:px-8 desktop:px-12">
        <div className="h-full overflow-hidden rounded-2xl bg-white shadow-md">
          <div className="grid h-full grid-cols-1 desktop:grid-cols-2">
            {/* Left Column - Image */}
            {image && (
              <div className="relative h-[400px] laptop:hidden desktop:block desktop:h-auto">
                <Image
                  src={image}
                  alt={alt || 'CTA image'}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}

            {/* Right Column - Content and Form */}
            <div className="flex flex-col justify-center p-2 tab:p-12 laptop:p-8">
              <div className="mx-auto w-full max-w-[560px]">
                {title && (
                  <h2 className="mb-4 text-3xl font-bold text-darkest_blue tab:text-4xl">
                    {title}
                  </h2>
                )}

                {description && <div className="mb-8 text-lg text-main_text">{description}</div>}

                {formId ? (
                  <div className="rounded-lg bg-white laptop:border laptop:border-gray-200 laptop:p-6">
                    <HubSpotForm formId={formId} />
                  </div>
                ) : cta?.label && cta?.url ? (
                  <div className="mt-4">
                    <Button text={cta.label} link={cta.url} variant="primary" />
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
