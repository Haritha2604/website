import SanityImage from 'components/SanityImage'
import type { SimpleTitleCardBlockType } from 'lib/types'
import React from 'react'

interface Props {
    block: SimpleTitleCardBlockType
}

const FallbackIcon = () => (
    <svg
        width="18"
        height="22"
        viewBox="0 0 18 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
    >
        <path
            d="M11.5 1.5H4.25C3.00736 1.5 2 2.50736 2 3.75V18.25C2 19.4926 3.00736 20.5 4.25 20.5H13.75C14.9926 20.5 16 19.4926 16 18.25V6L11.5 1.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M11.5 1.5V6H16"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M5.5 10.25H12.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
        />
        <path
            d="M5.5 14H10.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
        />
    </svg>
)

const Card: React.FC<{ card: any }> = ({ card }) => {
    return (
        <article
            className="w-full simple-title-card"
            role="article"
            aria-label={card.title || 'card'}
        >
            <div className="flex h-full items-start gap-4 rounded-[16px] bg-white p-5 desktop:px-[30px] desktop:py-[60px]">
                <div
                    className="flex h-[60px] w-[60px] flex-shrink-0 items-center justify-center rounded-[10px] bg-additional_light_orange text-orange"
                    aria-hidden="true"
                >
                    {card.icon ? (
                        <SanityImage
                            asset={card.icon}
                            alt={card.icon.alt || card.title || ''}
                            className="h-6 w-6 object-contain"
                        />
                    ) : (
                        <FallbackIcon />
                    )}
                </div>
                <div>
                    <p className="mp-h7 font-semibold text-[#333]">
                        {card.title}
                    </p>
                    {card.description && (
                        <p className="mt-2 mp-p2 text-sap_grey">
                            {card.description}
                        </p>
                    )}
                </div>
            </div>
        </article>
    )
}

const SimpleTitleCardBlock = ({ block }: Props) => {
    if (!block) return null

    const { anchorId, className, background, heading, description, cards } =
        block
    if (!heading && !cards?.length) return null

    const safeClass = [
        className,
        'px-4',
        'py-[40px]',
        'desktop:py-[60px] wide:py-[120px]',
    ]
        .filter(Boolean)
        .join(' ')

    // Special layout when exactly 5 cards requested:
    const isFive = Array.isArray(cards) && cards.length === 5
    const firstThree = isFive ? cards.slice(0, 3) : cards
    const lastTwo = isFive ? cards.slice(3, 5) : []

    return (
        <section
            id={anchorId || undefined}
            className={safeClass}
            style={background ? { backgroundColor: background } : undefined}
            aria-labelledby={
                heading
                    ? `${anchorId || 'simple-title-card-heading'}`
                    : undefined
            }
        >
            <div className="mp-container">
                <div className="mx-auto mb-10 max-w-[720px] text-center">
                    {heading && (
                        <h2
                            id={
                                heading
                                    ? `${anchorId || 'simple-title-card-heading'}`
                                    : undefined
                            }
                            className="mp-h2 font-semibold text-main_text"
                        >
                            {heading}
                        </h2>
                    )}
                    {description && (
                        <p className="mp-body mt-4 text-sap_grey">
                            {description}
                        </p>
                    )}
                </div>

                {/* FIRST ROW (for normal counts this will render all cards in a responsive grid) */}
                <div className="mx-auto mb-6">
                    {firstThree?.length ? (
                        <div className="grid grid-cols-1 gap-6 laptop:grid-cols-3">
                            {firstThree.map((card: any) => (
                                <div key={card._key || card.title}>
                                    <Card card={card} />
                                </div>
                            ))}
                        </div>
                    ) : null}
                </div>

                {/* SECOND ROW only when 5 cards: center two cards on laptop+ screens */}
                {isFive ? (
                    <div className="mx-auto mt-6">
                        {/* Use flex for centering two cards on larger screens; stack on mobile */}
                        <div className="flex flex-col gap-6 laptop:flex-row laptop:justify-center laptop:items-start">
                            {lastTwo.map((card: any) => (
                                <div
                                    key={card._key || card.title}
                                    className="w-full laptop:w-[360px] desktop:w-[418px]" /* fixed width on larger screens to visually center */
                                >
                                    <Card card={card} />
                                </div>
                            ))}
                        </div>
                    </div>
                ) : /* For non-5 counts where we already rendered firstThree=cards, nothing more to do */
                null}
            </div>
        </section>
    )
}

export default SimpleTitleCardBlock
