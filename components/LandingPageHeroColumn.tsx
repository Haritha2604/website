import { ArrowRightIcon, BoltIcon } from '@sanity/icons'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

interface HeroStats {
  value: string
  label: string
  icon?: string
}

type HeroStatsType = string | HeroStats

interface LandingPageHeroProps {
  title?: string
  subtitle?: string
  subheading?: string
  description?: string
  ctaText?: string
  ctaLink?: string
  imageUrl?: string
  alt?: string
  heroStats?: HeroStatsType[]
  backgroundColor?: string
  textColor?: string
}

export default function LandingPageHeroColumn({
  title,
  subtitle,
  subheading,
  description,
  ctaText,
  ctaLink,
  imageUrl,
  alt = 'Hero image',
  heroStats = [],
  backgroundColor = 'bg-background_light_blue',
  textColor = 'text-main_text',
}: LandingPageHeroProps) {
  const [showArrow, setShowArrow] = useState(false)

  const renderStats = () => {
    if (!heroStats.length) return null

    return (
      <div className="mt-8 flex flex-wrap gap-3">
        {heroStats.map((stat, index) => {
          if (typeof stat === 'string') {
            return (
              <div
                key={index}
                className="inline-flex items-center gap-2 rounded-full border border-dark_blue/10 bg-dark_blue/5 px-4 py-2"
              >
                <BoltIcon className="h-4 w-4 text-dark_blue" />
                <span className="text-sm font-medium text-dark_blue">{stat}</span>
              </div>
            )
          }

          return (
            <div
              key={index}
              className="inline-flex items-center gap-2 rounded-full border border-dark_blue/10 bg-white/80 px-4 py-2 shadow-sm backdrop-blur-sm"
            >
              {stat.icon && <Image src={stat.icon} alt="" width={16} height={16} />}
              <span className="text-sm font-semibold text-dark_blue">{stat.value}</span>
              <span className="text-sm text-grey_2">{stat.label}</span>
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <section className={`relative desktop:py-20`}>
      <div className="globalContainer relative z-30 mx-auto h-full w-full max-w-[1512px] px-[20px] desktop:px-[80px]">
        <div className="flex flex-col gap-12 laptop:flex-row laptop:items-center">
          {/* LEFT COLUMN - TEXT */}
          <div className="laptop:w-1/2">
            {subtitle && (
              <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-dark_blue_2">
                {subtitle}
              </p>
            )}

            {title && (
              <h1 className="sm:text-5xl mb-4 text-4xl font-bold leading-tight laptop:text-6xl">
                {title}
              </h1>
            )}

            {subheading && <h2 className="sm:text-2xl mb-12 text-xl">{subheading}</h2>}

            {description && (
              <p className="mb-10 text-lg leading-relaxed text-grey_2">{description}</p>
            )}

            {ctaText && ctaLink && (
              <a
                href={ctaLink}
                onMouseEnter={() => setShowArrow(true)}
                onMouseLeave={() => setShowArrow(false)}
                className="group inline-flex items-center gap-2 rounded-3xl border border-orange_200 bg-orange px-8 py-3 font-semibold text-white transition-all hover:shadow-lg"
                style={{
                  backgroundColor: showArrow ? '#FFFFFF' : '#E9580C',
                  color: showArrow ? '#E9580C' : '#FFFFFF',
                }}
              >
                {ctaText}
              </a>
            )}

            {renderStats()}
          </div>

          {/* RIGHT COLUMN - IMAGE */}
          {imageUrl && (
            <div className="laptop:w-1/2">
              <div className="relative aspect-video overflow-hidden rounded-2xl">
                <Image
                  src={imageUrl}
                  alt={alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
