import { ArrowRightIcon } from '@sanity/icons'
import SanityImage from 'components/SanityImage'
import type { ResourceCardsBlockType } from 'lib/types'
import Link from 'next/link'

interface Props {
    block: ResourceCardsBlockType
}

const CardWrapper = ({
    href,
    isExternal,
    children,
}: {
    href: string
    isExternal?: boolean
    children: React.ReactNode
}) => {
    if (!href) return <div>{children}</div>

    if (isExternal) {
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark_blue"
            >
                {children}
            </a>
        )
    }

    return (
        <Link
            href={href}
            className="block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark_blue"
        >
            {children}
        </Link>
    )
}

const ResourceCardsBlock = ({ block }: Props) => {
    if (!block?.cards?.length) return null

    const {
        anchorId,
        background,
        eyebrow,
        heading,
        description,
        cards,
        className,
    } = block

    return (
        <section
            id={anchorId || undefined}
            className={['px-4', 'py-[40px]', 'desktop:py-[60px]', className]
                .filter(Boolean)
                .join(' ')}
            style={background ? { backgroundColor: background } : undefined}
        >
            <div className="mp-container">
                <div className="mx-auto max-w-3xl text-center">
                    {eyebrow && (
                        <p className="mb-3 mp-p3-semi uppercase tracking-wide text-orange">
                            {eyebrow}
                        </p>
                    )}
                    {heading && (
                        <h2 className="mp-h2 font-semibold text-main_text">
                            {heading}
                        </h2>
                    )}
                    {description && (
                        <p className="mp-body mt-4 text-main_text">
                            {description}
                        </p>
                    )}
                </div>

                <div className="mt-10 grid gap-6 laptop:grid-cols-3">
                    {cards?.map((card) => (
                        <CardWrapper
                            key={card._key || card.title}
                            href={card.ctaLink}
                            isExternal={card.isExternal}
                        >
                            <article className="flex h-full flex-col rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_15px_40px_rgba(23,36,95,0.08)] transition-shadow hover:shadow-lg">
                                {card.thumbnail ? (
                                    <div className="mb-4 overflow-hidden rounded-[20px]">
                                        <SanityImage
                                            asset={card.thumbnail}
                                            showCaption={false}
                                        />
                                    </div>
                                ) : null}
                                {card.badge && (
                                    <p className="mb-2 mp-p3-semi uppercase tracking-wide text-dark_blue">
                                        {card.badge}
                                    </p>
                                )}
                                <h3 className="mp-h4 font-semibold text-main_text">
                                    {card.title}
                                </h3>
                                {card.description && (
                                    <p className="mp-body mt-3 text-main_text">
                                        {card.description}
                                    </p>
                                )}
                                {card.ctaLabel && (
                                    <span className="mt-6 inline-flex items-center mp-p3-semi text-dark_blue">
                                        {card.ctaLabel}
                                        <ArrowRightIcon
                                            fill="#004F9E"
                                            className="relative mt-[4px] ml-2 h-4 w-4 text-dark_blue"
                                        />
                                    </span>
                                )}
                            </article>
                        </CardWrapper>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ResourceCardsBlock
