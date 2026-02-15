import SanityImage from 'components/SanityImage'
import type { ProblemStatementBlockType } from 'lib/types'
import { useEffect, useMemo, useRef } from 'react'

interface Props {
    block: ProblemStatementBlockType
}

const ProblemStatementBlock = ({ block }: Props) => {
    const {
        anchorId,
        className,
        background,
        heading,
        subheading,
        cards = [],
        includeAnimation,
    } = block || {}

    const cardsToRender = useMemo(() => cards || [], [cards])
    const refs = useRef<(HTMLDivElement | null)[]>([])

    useEffect(() => {
        if (!includeAnimation || !cardsToRender.length) return

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('card-in-view')
                    }
                })
            },
            { threshold: 0.4 },
        )

        refs.current.forEach((el) => el && observer.observe(el))
        return () => observer.disconnect()
    }, [includeAnimation, cardsToRender.length])

    if (!block || (!heading && !subheading && !cardsToRender.length))
        return null

    const sectionClassName = [
        'px-4',
        'py-[60px]',
        background ? '' : 'bg-[#f6f7fb]',
        className,
    ]
        .filter(Boolean)
        .join(' ')

    return (
        <section
            id={anchorId || undefined}
            className={sectionClassName}
            style={background ? { backgroundColor: background } : undefined}
        >
            <div className="mp-container">
                <div className="mx-auto max-w-3xl text-center">
                    {heading && (
                        <h2 className="mp-h2 font-semibold text-main_text">
                            {heading}
                        </h2>
                    )}
                    {subheading && (
                        <p className="mp-body mt-4 text-sap_grey">
                            {subheading}
                        </p>
                    )}
                </div>

                {cardsToRender.length > 0 && (
                    <div className="mt-10 grid gap-6 tab:grid-cols-2 laptop:grid-cols-3 laptop:gap-x-[24px]">
                        {cardsToRender.map((card, idx) => {
                            const cardClasses = [
                                'relative',
                                'h-full',
                                includeAnimation ? 'card-hidden' : '',
                            ]
                                .filter(Boolean)
                                .join(' ')

                            return (
                                <div
                                    key={card._key || idx}
                                    ref={(el) => {
                                        refs.current[idx] = el
                                    }}
                                    className={cardClasses}
                                    style={
                                        includeAnimation
                                            ? {
                                                  transitionDelay: `${idx * 0.2}s`,
                                              }
                                            : undefined
                                    }
                                >
                                    <div className="relative flex h-full flex-col items-center text-center">
                                        {card.image && (
                                            <div className="mb-5 w-full max-w-[360px]">
                                                <SanityImage
                                                    asset={card.image}
                                                    alt={card.image?.alt}
                                                    width={440}
                                                    height={320}
                                                    className="h-auto w-full rounded-[16px] object-cover"
                                                />
                                            </div>
                                        )}

                                        {card.description && (
                                            <p
                                                className="mt-2 mp-p3 text-sap_grey"
                                                style={{ maxWidth: '75%' }}
                                            >
                                                {card.description}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>

            <style jsx>{`
                .card-hidden {
                    transform: translateY(16px);
                    opacity: 0;
                }
                .card-in-view {
                    transform: translateY(0);
                    opacity: 1;
                    transition:
                        transform 600ms ease,
                        opacity 600ms ease;
                }
            `}</style>
        </section>
    )
}

export default ProblemStatementBlock
