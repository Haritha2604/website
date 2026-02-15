import SanityImage from 'components/SanityImage'
import type { ModelCardsBlockType } from 'lib/types'
import { useEffect, useMemo, useRef } from 'react'

type ModelCard = NonNullable<ModelCardsBlockType['cards']>[number]

interface Props {
    cards?: ModelCard[]
    includeAnimation?: boolean
    className?: string
    cardClassName?: string
}

const ModelCardsGrid = ({
    cards,
    includeAnimation,
    className,
    cardClassName,
}: Props) => {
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

    if (!cardsToRender.length) return null

    const gridClasses = [
        'grid',
        'justify-center',
        'gap-6',
        'tab:grid-cols-2',
        'laptop:grid-cols-3',
        // from wide: fixed 350px-wide columns, equal-height rows, 40px gap
        'wide:grid-cols-[repeat(auto-fit,350px)]',
        'wide:auto-rows-[1fr]',
        'wide:gap-10',
        className,
    ]
        .filter(Boolean)
        .join(' ')

    return (
        <>
            {/* Center the whole layout */}
            <div className="w-full max-w-maxWidth mx-auto">
                <div className={gridClasses}>
                    {cardsToRender.map((card, idx) => {
                        const computedCardClasses = [
                            'relative w-full max-w-[350px] wide:w-[350px] mx-auto',
                            'h-full', // fill the equal-height grid row
                            'rounded-[24px] bg-white p-6 transition-all duration-500 ease-out',
                            'desktop:pt-[40px] desktop:pb-[80px] desktop:px-[30px]',
                            includeAnimation ? 'card-hidden' : '',
                            cardClassName,
                        ]
                            .filter(Boolean)
                            .join(' ')

                        return (
                            <div
                                key={card._key || card.title || idx}
                                ref={(el) => {
                                    refs.current[idx] = el
                                }}
                                className={computedCardClasses}
                                style={
                                    includeAnimation
                                        ? { transitionDelay: `${idx * 0.5}s` }
                                        : undefined
                                }
                            >
                                <div className="flex h-full flex-col">
                                    {card.icon && (
                                        <div className="inline-flex text-start">
                                            <SanityImage
                                                asset={card.icon}
                                                alt={card.icon?.alt || ''}
                                                width={48}
                                                height={48}
                                                loading="lazy"
                                                className="h-12 w-12 object-contain"
                                            />
                                        </div>
                                    )}

                                    {card.title && (
                                        <h3 className="mp-h4 mt-[40px] mb-[20px] font-semibold text-main_text">
                                            {card.title}
                                        </h3>
                                    )}

                                    {card.description && (
                                        <p className="mb-auto mp-p2 text-sap_grey">
                                            {card.description}
                                        </p>
                                    )}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            <style jsx>{`
                .card-hidden {
                    transform: translateY(24px);
                }
                .card-in-view {
                    transform: translateY(0);
                }
            `}</style>
        </>
    )
}

export default ModelCardsGrid
