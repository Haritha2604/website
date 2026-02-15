import {
    BuilderPopup,
    useBuilderPopup,
} from 'components/ModularPage/BuilderPopup'
import { builderButtonToProps } from 'components/ModularPage/utils'
import SanityImage from 'components/SanityImage'
import StyleguideButton from 'components/Styleguide/StyleguideButton'
import type { ImpactMetricsBlockType } from 'lib/types'
import { useEffect, useMemo, useRef, useState } from 'react'

interface Props {
    block: ImpactMetricsBlockType
}

const ImpactMetricsBlock = ({ block }: Props) => {
    const safeBlock = block || ({} as ImpactMetricsBlockType)
    const {
        activePopup,
        formSubmitted,
        hubspotTargetId,
        openPopup,
        closePopup,
        setFormSubmitted,
    } = useBuilderPopup('impact-metrics')

    const {
        anchorId,
        eyebrow,
        heading,
        subheading,
        media,
        cards,
        includeAnimation,
        buttons,
        className,
    } = safeBlock

    const animate = includeAnimation ?? true
    const cardsSafe = useMemo(() => cards || [], [cards])
    const valueRefs = useRef<(HTMLSpanElement | null)[]>([])
    const mpContainerRef = useRef<HTMLElement | null>(null)
    const [hasAnimated, setHasAnimated] = useState(false)

    useEffect(() => {
        if (!animate) {
            setHasAnimated(true)
            return
        }

        if (!cardsSafe.length || hasAnimated) return

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setHasAnimated(true)
                        observer.disconnect()
                    }
                })
            },
            { threshold: 0.3 },
        )

        const target =
            (anchorId && document.getElementById(anchorId)) ||
            mpContainerRef.current

        if (target) observer.observe(target)
        return () => observer.disconnect()
    }, [anchorId, animate, cardsSafe.length, hasAnimated])

    useEffect(() => {
        if (!animate || !hasAnimated) return

        valueRefs.current.forEach((el, idx) => {
            if (!el) return
            const target = cardsSafe[idx]?.value || 0
            const duration = 1200
            const start = performance.now()

            const step = (now: number) => {
                const progress = Math.min((now - start) / duration, 1)
                const eased = 1 - Math.pow(1 - progress, 3)
                const current = Math.round(target * eased)
                el.textContent = `${current}`
                if (progress < 1) requestAnimationFrame(step)
                else el.textContent = `${target}`
            }

            requestAnimationFrame(step)
        })
    }, [cardsSafe, hasAnimated, animate])

    const renderButtons = () => {
        if (!buttons?.length) return null
        return (
            <div className="mt-8 flex flex-wrap justify-center gap-3">
                {buttons.map((btn) => {
                    const props = builderButtonToProps(btn)
                    const usePopup = btn.openPopup && btn.popup
                    return (
                        <StyleguideButton
                            key={btn._key || btn.label}
                            {...props}
                            link={usePopup ? undefined : props.link}
                            onClick={
                                usePopup ? () => openPopup(btn) : undefined
                            }
                        />
                    )
                })}
            </div>
        )
    }

    return (
        <section
            id={anchorId || undefined}
            className={['px-4', 'py-[40px]', 'desktop:py-[60px]', className]
                .filter(Boolean)
                .join(' ')}
            ref={mpContainerRef as any}
        >
            {/* Title Section - 12 grid with 6 column centered title */}
            <div className="mp-container">
                <div className="grid grid-cols-12">
                    <div className="col-span-12 desktop:col-start-2 desktop:col-span-10 wide:col-start-4 wide:col-span-6 text-center">
                        {eyebrow && (
                            <p className="mp-p3-semi uppercase tracking-[0.12em] text-light_blue">
                                {eyebrow}
                            </p>
                        )}
                        {heading && (
                            <h2 className="mt-2 mp-h2 font-semibold text-main_text">
                                {heading}
                            </h2>
                        )}
                        {subheading && (
                            <p className="mp-body mt-3 text-sap_grey">
                                {subheading}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Content Section - 12 grid with image (4 cols) and cards (6 cols) */}
            <div className="mp-container mt-10 tab:mt-12 desktop:mt-[60px]">
                <div className="grid grid-cols-12 gap-6">
                    {/* Image - starts at col 2, spans 4 columns */}
                    {media ? (
                        <div className="col-span-12 hidden desktop:block tab:col-start-2 tab:col-span-4 relative overflow-hidden rounded-[28px]">
                            <SanityImage
                                width={416}
                                height={600}
                                loading="lazy"
                                asset={media}
                                alt={media?.alt || ''}
                            />
                        </div>
                    ) : (
                        <div className="hidden tab:block tab:col-start-2 tab:col-span-4" />
                    )}

                    {/* Cards - spans 6 columns */}
                    <div className="col-span-12 desktop:col-span-6 grid gap-5">
                        {/* Top row - 2 cards (3+3 grid) */}
                        <div className="grid gap-5 desktop:grid-cols-2">
                            {cardsSafe.slice(0, 2).map((card, idx) => (
                                <div
                                    key={card._key || idx}
                                    className="flex h-full flex-col items-center justify-center rounded-[22px] p-6 text-center"
                                    style={
                                        card.background
                                            ? { background: card.background }
                                            : { background: '#f5f6fb' }
                                    }
                                >
                                    <div className="mb-5 desktop:mb-[8px] wide:mb-[32px] flex items-baseline gap-1 justify-center text-main_text">
                                        <span
                                            className="mp-h1-semi"
                                            ref={(el) => {
                                                valueRefs.current[idx] = el
                                            }}
                                        >
                                            {animate ? '0' : card.value}
                                        </span>
                                        {card.suffix && (
                                            <span className="mp-h5 text-main_text">
                                                {card.suffix}
                                            </span>
                                        )}
                                    </div>

                                    {card.badge && (
                                        <span className="mb-[8px] desktop:mb-[32px] inline-flex rounded-full bg-white px-[12px] py-[8px] mp-p3-semi text-light_blue">
                                            {card.badge}
                                        </span>
                                    )}

                                    {card.title && (
                                        <h3 className="mp-h4 font-semibold text-main_text">
                                            {card.title}
                                        </h3>
                                    )}

                                    {card.description && (
                                        <p className="mp-p3 text-sap_grey">
                                            {card.description}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Bottom row - 1 card (6 grid full width) */}
                        {cardsSafe[2] && (
                            <div
                                className="flex h-full flex-col rounded-[22px] p-6 laptop:grid laptop:grid-cols-[0.85fr_1.15fr] laptop:items-center desktop:py-[48px] tab:gap-2"
                                style={
                                    cardsSafe[2].background
                                        ? {
                                              background:
                                                  cardsSafe[2].background,
                                          }
                                        : { background: '#024a93' }
                                }
                            >
                                <div className="flex flex-col mx-auto justify-center items-baseline text-white tab:mb-0">
                                    <div className="block mx-auto">
                                        <span
                                            className="mp-h1-semi text-white"
                                            ref={(el) => {
                                                valueRefs.current[2] = el
                                            }}
                                        >
                                            {animate ? '0' : cardsSafe[2].value}
                                        </span>
                                        {cardsSafe[2].suffix && (
                                            <span className="mp-h5 text-white">
                                                {cardsSafe[2].suffix}
                                            </span>
                                        )}
                                    </div>
                                    <div className="block mx-auto">
                                        {cardsSafe[2].badge && (
                                            <span className="mb-[8px] desktop:mb-[4px] inline-flex rounded-full bg-white/10 px-[12px] py-[8px] mp-p3-semi text-white">
                                                {cardsSafe[2].badge}
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <div>
                                    {cardsSafe[2].title && (
                                        <h3 className="mp-h4 font-semibold text-white">
                                            {cardsSafe[2].title}
                                        </h3>
                                    )}
                                    {cardsSafe[2].description && (
                                        <p className="mt-2 tab:mt-0 text-center laptop:text-start mp-p3 text-white wide:max-w-[230px]">
                                            {cardsSafe[2].description}
                                        </p>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {renderButtons()}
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

export default ImpactMetricsBlock
