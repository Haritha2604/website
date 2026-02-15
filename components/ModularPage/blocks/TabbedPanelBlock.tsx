import {
    BuilderPopup,
    useBuilderPopup,
} from 'components/ModularPage/BuilderPopup'
import { builderButtonToProps } from 'components/ModularPage/utils'
import SanityImage from 'components/SanityImage'
import StyleguideButton from 'components/Styleguide/StyleguideButton'
import Wysiwyg from 'components/Wysiwyg'
import { urlForImage } from 'lib/sanity.image'
import type { TabbedPanelBlockType } from 'lib/types'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

interface Props {
    block: TabbedPanelBlockType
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

const TabbedPanelBlock = ({ block }: Props) => {
    const {
        activePopup,
        formSubmitted,
        hubspotTargetId,
        openPopup,
        closePopup,
        setFormSubmitted,
    } = useBuilderPopup('tabbed-panel')

    const [activeIndex, setActiveIndex] = useState(0)
    const [displayIndex, setDisplayIndex] = useState(0)
    const [isPaused, setIsPaused] = useState(false)
    const [isFading, setIsFading] = useState(false)
    const transitionTimeoutRef = useRef<number | null>(null)

    const safeBlock = block ?? ({} as TabbedPanelBlockType)

    const {
        anchorId,
        className,
        heading,
        tabs = [],
        background,
        backgroundImage,
    } = safeBlock

    const totalTabs = tabs.length
    const displayTab = tabs[displayIndex] || tabs[0]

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
        if (!totalTabs) return
        if (activeIndex >= totalTabs || displayIndex >= totalTabs) {
            setActiveIndex(0)
            setDisplayIndex(0)
        }
    }, [activeIndex, displayIndex, totalTabs])

    const requestSwitch = useCallback(
        (nextIndex: number) => {
            if (!totalTabs) return
            const safeIndex = ((nextIndex % totalTabs) + totalTabs) % totalTabs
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
        [displayIndex, totalTabs],
    )

    useEffect(() => {
        if (isPaused || totalTabs <= 1) return

        const interval = window.setInterval(() => {
            requestSwitch(activeIndex + 1)
        }, ROTATION_MS)

        return () => window.clearInterval(interval)
    }, [activeIndex, isPaused, requestSwitch, totalTabs])

    const renderMedia = () => {
        if (!displayTab?.media) return null

        const isVideo =
            displayTab.media.mediaType === 'video' && displayTab.media.videoUrl

        if (isVideo) {
            const videoUrl = getYouTubeEmbedUrl(displayTab.media.videoUrl)
            return (
                <div className="relative w-full overflow-hidden rounded-[20px] bg-black pt-[56.25%]">
                    <iframe
                        src={videoUrl}
                        title={displayTab.title}
                        className="absolute inset-0 h-full w-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </div>
            )
        }

        if (displayTab.media.image) {
            return (
                <div className="overflow-hidden rounded-[20px]">
                    <SanityImage
                        asset={displayTab.media.image}
                        alt={displayTab.media.image.alt || displayTab.title}
                        className="h-full w-full object-cover"
                    />
                </div>
            )
        }

        return null
    }

    const tabClasses = useMemo(
        () => ({
            base: 'rounded-[10px] mp-h7 text-sm font-semibold transition min-w-[300px] px-[56px] py-[16px]',
            active: 'bg-dark_blue text-white shadow-sm',
            inactive:
                'bg-[#DFF3FF] text-dark_blue hover:bg-[#CDEBFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange',
        }),
        [],
    )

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
                        className="absolute inset-0 bg-cover bg-center opacity-30"
                        style={{ backgroundImage: `url(${backgroundUrl})` }}
                        aria-hidden="true"
                    />
                    <div
                        className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/70 to-white/60"
                        aria-hidden="true"
                    />
                </>
            ) : null}

            <div
                className="mp-container relative z-10"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
            >
                <div className="flex flex-col items-center text-center">
                    {heading ? (
                        <h2 className="mp-h4 mb-8 pb-8 font-semibold text-main_text">
                            {heading}
                        </h2>
                    ) : null}

                    {totalTabs ? (
                        <div
                            role="tablist"
                            aria-label={heading || 'Tabs'}
                            className="flex flex-wrap items-center justify-center gap-3"
                        >
                            {tabs.map((tab, index) => {
                                const isActive = index === activeIndex
                                return (
                                    <button
                                        key={tab._key || tab.label || index}
                                        type="button"
                                        role="tab"
                                        aria-selected={isActive}
                                        className={[
                                            tabClasses.base,
                                            isActive
                                                ? tabClasses.active
                                                : tabClasses.inactive,
                                        ].join(' ')}
                                        onClick={() => requestSwitch(index)}
                                    >
                                        {tab.label || tab.title || 'Tab'}
                                    </button>
                                )
                            })}
                        </div>
                    ) : null}
                </div>

                {displayTab ? (
                    <div
                        className={[
                            'mt-10 rounded-[28px] bg-[#E9F7FF] p-6 shadow-sm laptop:p-10 transition-opacity duration-300',
                            isFading ? 'opacity-0' : 'opacity-100',
                        ].join(' ')}
                    >
                        <div className="grid gap-8 laptop:grid-cols-[1.1fr_0.9fr] laptop:items-center">
                            <div className="space-y-5">
                                {displayTab.title ? (
                                    <h3 className="mp-h3-semi text-main_text">
                                        {displayTab.title}
                                    </h3>
                                ) : null}

                                {displayTab.body ? (
                                    <div className="text-main_text/80">
                                        <Wysiwyg
                                            content={displayTab.body as any}
                                        />
                                    </div>
                                ) : null}

                                {displayTab.bullets?.length ? (
                                    <ul className="space-y-2 text-main_text/80">
                                        {displayTab.bullets.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-3"
                                            >
                                                <img
                                                    src="/icons/blue-check-circle.svg"
                                                    alt=""
                                                    className="mt-1 flex-shrink-0"
                                                />
                                                <span className="mp-p2">
                                                    {item}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : null}

                                {displayTab.buttons?.length ? (
                                    <div className="flex flex-wrap gap-4 pt-2">
                                        {displayTab.buttons.map((button) => {
                                            const buttonProps =
                                                builderButtonToProps(button)
                                            const usePopup =
                                                button.openPopup && button.popup
                                            return (
                                                <StyleguideButton
                                                    key={`${button._key || button.label}-${button.href || 'popup'}`}
                                                    {...buttonProps}
                                                    link={
                                                        usePopup
                                                            ? undefined
                                                            : buttonProps.link
                                                    }
                                                    onClick={
                                                        usePopup
                                                            ? () =>
                                                                  openPopup(
                                                                      button,
                                                                  )
                                                            : undefined
                                                    }
                                                />
                                            )
                                        })}
                                    </div>
                                ) : null}
                            </div>

                            <div className="relative">
                                <div className="rounded-[24px] bg-dark_blue p-6">
                                    {renderMedia()}
                                </div>
                            </div>
                        </div>
                    </div>
                ) : null}
            </div>

            <BuilderPopup
                activeButton={activePopup}
                hubspotTargetId={hubspotTargetId}
                formSubmitted={formSubmitted}
                onClose={closePopup}
                onSubmitted={() => setFormSubmitted(true)}
                titleFallback={heading}
            />
        </section>
    )
}

export default TabbedPanelBlock
