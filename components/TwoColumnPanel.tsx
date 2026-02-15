import Link from 'next/link'
import React from 'react'

import { TwoColumnPanelType } from '../lib/types'
import SanityImage from './SanityImage'

interface TwoColumnPanelProps {
  data: TwoColumnPanelType
}

const TwoColumnPanel: React.FC<TwoColumnPanelProps> = ({ data }) => {
  if (!data) return null

  const imageAsset = data.image
  const altText = data.image?.alt || 'Two column panel image'

  return (
    <section className="bg-white py-16">
      <div className="max-w-maxWidth container mx-auto px-4">
        <div className="flex flex-col items-center gap-12 laptop:flex-row">
          <div className="laptop:w-1/2">
            {imageAsset ? (
              <div className="aspect-video overflow-hidden rounded-lg bg-gray-100">
                <SanityImage
                  asset={imageAsset}
                  alt={altText}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            ) : (
              <div className="flex aspect-video items-center justify-center rounded-lg bg-gray-200">
                <span className="text-sap_grey">No image available</span>
              </div>
            )}
          </div>

          <div className="laptop:w-1/2">
            {data.title && <h2 className="mb-6 text-3xl font-bold text-gray-900">{data.title}</h2>}
            {data.content && (
              <div
                className="prose mb-8 max-w-none text-sap_grey"
                dangerouslySetInnerHTML={{
                  __html: data.content,
                }}
              />
            )}
            {data.ctatext && data.ctaurl && (
              <Link
                href={data.ctaurl}
                className="group inline-flex items-center py-3 font-medium text-dark_blue"
              >
                {data.ctatext}
                <svg
                  className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TwoColumnPanel
