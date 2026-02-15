import SanityImage from 'components/SanityImage'
import { urlForImage } from 'lib/sanity.image'
import type { CustomerVoiceCarouselBlockType } from 'lib/types'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

interface Props {
    block: CustomerVoiceCarouselBlockType
}

const ROTATION_MS = 5000
const FADE_MS = 300

const getYouTubeEmbedUrl = (url?: string) => {
    if (!url) return ''
    const match = url.match(
        /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{6,})/,
    )
    if (match?.[1]) {
        return `https://www.youtube.com/embed/${match[1]}`
    }
    return url
}

const CustomerVoiceCarouselBlock = ({ block }: Props) => {
    const [activeIndex, setActiveIndex] = useState(0)
    const [displayIndex, setDisplayIndex] = useState(0)
    const [isFading, setIsFading] = useState(false)
    const transitionTimeoutRef = useRef<number | null>(null)

    const safeBlock = block ?? ({} as CustomerVoiceCarouselBlockType)

    const {
        anchorId,
        className,
        heading,
        slides = [],
        background,
        backgroundImage,
    } = safeBlock

    const totalSlides = slides.length
    const activeSlide = slides[displayIndex] || slides[0]

    const backgroundUrl = backgroundImage
        ? urlForImage(backgroundImage)?.width(2400).url()
        : undefined

    useEffect(() => {
        return () => {
            if (transitionTimeoutRef.current) {
                window.clearTimeout(transitionTimeoutRef.current)
            }
        }
    }, [])

    useEffect(() => {
        if (!totalSlides || totalSlides <= 1) return
        if (activeIndex >= totalSlides || displayIndex >= totalSlides) {
            setActiveIndex(0)
            setDisplayIndex(0)
        }
    }, [activeIndex, displayIndex, totalSlides])

    const requestSwitch = useCallback(
        (nextIndex: number) => {
            if (!totalSlides) return
            const safeIndex =
                ((nextIndex % totalSlides) + totalSlides) % totalSlides
            setActiveIndex(safeIndex)
            if (safeIndex === displayIndex) return

            setIsFading(true)
            if (transitionTimeoutRef.current) {
                window.clearTimeout(transitionTimeoutRef.current)
            }
            transitionTimeoutRef.current = window.setTimeout(() => {
                setDisplayIndex(safeIndex)
                setIsFading(false)
            }, FADE_MS)
        },
        [displayIndex, totalSlides],
    )

    useEffect(() => {
        if (totalSlides <= 1) return

        const interval = window.setInterval(() => {
            requestSwitch(activeIndex + 1)
        }, ROTATION_MS)

        return () => window.clearInterval(interval)
    }, [activeIndex, requestSwitch, totalSlides])

    const indicatorClasses = useMemo(
        () => ({
            base: 'rounded-full border border-transparent bg-white px-[24px] py-[20px] shadow-sm transition min-w-[200px]',
            active: 'border-light_blue',
            inactive: 'opacity-70 hover:opacity-100',
        }),
        [],
    )

    const renderMedia = () => {
        if (!activeSlide?.media) return null

        const isVideo =
            activeSlide.media.mediaType === 'video' &&
            activeSlide.media.videoUrl

        if (isVideo) {
            const videoUrl = getYouTubeEmbedUrl(activeSlide.media.videoUrl)
            return (
                <div className="relative h-full w-full overflow-hidden rounded-[20px] bg-black">
                    <iframe
                        src={videoUrl}
                        title={activeSlide.title || heading || 'Video'}
                        className="absolute inset-0 h-full w-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-dark_blue shadow-lg">
                            <svg
                                viewBox="0 0 24 24"
                                className="h-6 w-6 translate-x-0.5"
                                fill="currentColor"
                            >
                                <path d="M8 5v14l11-7-11-7z" />
                            </svg>
                        </span>
                    </div>
                </div>
            )
        }

        if (activeSlide.media.image) {
            return (
                <SanityImage
                    asset={activeSlide.media.image}
                    alt={activeSlide.media.image.alt || activeSlide.title || ''}
                    className="h-full w-full object-cover"
                />
            )
        }

        return null
    }

    if (!block) return null

    return (
        <section
            id={anchorId || undefined}
            className={['relative overflow-hidden py-16', className]
                .filter(Boolean)
                .join(' ')}
            style={{ backgroundColor: background || undefined }}
        >
            {backgroundUrl ? (
                <>
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-25"
                        style={{ backgroundImage: `url(${backgroundUrl})` }}
                        aria-hidden="true"
                    />
                    <div
                        className="absolute inset-0 bg-gradient-to-b from-[#0F1B4D]/85 via-[#0F1B4D]/80 to-[#0F1B4D]/70"
                        aria-hidden="true"
                    />
                </>
            ) : null}

            <div className="mp-container relative z-10">
                {heading ? (
                    <h2 className="mp-h2 mb-10 text-center font-semibold text-white">
                        {heading}
                    </h2>
                ) : null}

                {activeSlide ? (
                    <div
                        className={[
                            'rounded-[28px] bg-white p-6 shadow-xl laptop:p-10 transition-opacity duration-300',
                            isFading ? 'opacity-0' : 'opacity-100',
                        ].join(' ')}
                    >
                        <div className="grid gap-8 laptop:grid-cols-[1fr_1.1fr] laptop:items-center">
                            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-slate-100">
                                {renderMedia()}
                            </div>

                            <div className="space-y-5">
                                {activeSlide.logo ? (
                                    <div className="h-12 w-40">
                                        <SanityImage
                                            asset={activeSlide.logo}
                                            alt={
                                                activeSlide.logo.alt ||
                                                activeSlide.title ||
                                                ''
                                            }
                                            className="h-full w-full object-contain object-left"
                                        />
                                    </div>
                                ) : null}

                                {activeSlide.title ? (
                                    <h3 className="mp-h4 text-main_text">
                                        {activeSlide.title}
                                    </h3>
                                ) : null}

                                {activeSlide.description ? (
                                    <p className="mp-p2 text-sap_grey">
                                        {activeSlide.description}
                                    </p>
                                ) : null}

                                {activeSlide.stats?.length ? (
                                    <div className="flex flex-wrap gap-6 pt-2">
                                        {activeSlide.stats.map((stat) => (
                                            <div
                                                key={stat._key || stat.label}
                                                className="min-w-[110px]"
                                            >
                                                <p className="mp-h5 text-main_text">
                                                    {stat.value}
                                                </p>
                                                <p className="mp-p3 text-sap_grey">
                                                    {stat.label}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                ) : null}

                                {activeSlide.storyLink?.url ? (
                                    <a
                                        href={activeSlide.storyLink.url}
                                        className="inline-flex items-center gap-2 text-orange hover:text-orange_200 mp-p2-semi"
                                        target={
                                            activeSlide.storyLink.openInNewTab
                                                ? '_blank'
                                                : undefined
                                        }
                                        rel={
                                            activeSlide.storyLink.openInNewTab
                                                ? 'noopener noreferrer'
                                                : undefined
                                        }
                                    >
                                        {activeSlide.storyLink.label ||
                                            'Read full story'}
                                        <svg
                                            className="h-4 w-4"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <line
                                                x1="5"
                                                y1="12"
                                                x2="19"
                                                y2="12"
                                            />
                                            <polyline points="12 5 19 12 12 19" />
                                        </svg>
                                    </a>
                                ) : null}
                            </div>
                        </div>
                    </div>
                ) : null}

                {totalSlides ? (
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                        {slides.map((slide, index) => {
                            const isActive = index === activeIndex
                            return (
                                <button
                                    key={slide._key || slide.title || index}
                                    type="button"
                                    className={[
                                        indicatorClasses.base,
                                        isActive
                                            ? indicatorClasses.active
                                            : indicatorClasses.inactive,
                                    ].join(' ')}
                                    onClick={() => requestSwitch(index)}
                                    aria-label={`Show ${slide.title || 'slide'}`}
                                >
                                    <div className="h-6 w-20 mx-auto flex items-center justify-center">
                                        {slide.logo ? (
                                            <SanityImage
                                                asset={slide.logo}
                                                alt={slide.logo.alt || ''}
                                                className="h-full w-full object-contain"
                                            />
                                        ) : (
                                            <span className="mp-p3 text-main_text">
                                                {slide.title}
                                            </span>
                                        )}
                                    </div>
                                </button>
                            )
                        })}
                    </div>
                ) : null}
            </div>
        </section>
    )
}

export default CustomerVoiceCarouselBlock
