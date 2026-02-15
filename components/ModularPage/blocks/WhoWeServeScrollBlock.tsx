import SanityImage from 'components/SanityImage'
import StyleguideButton from 'components/Styleguide/StyleguideButton'
import { urlForImage } from 'lib/sanity.image'
import type { WhoWeServeScrollBlockType } from 'lib/types'

interface Props {
    block: WhoWeServeScrollBlockType
}

const styles = `
    .who-we-serve-scroll::-webkit-scrollbar {
        height: 8px;
    }
    .who-we-serve-scroll::-webkit-scrollbar-track {
        background: #EAF6FF;
        border-radius: 9999px;
    }
    .who-we-serve-scroll::-webkit-scrollbar-thumb {
        background: #18B2E8;
        border-radius: 9999px;
    }
    .who-we-serve-scroll {
        scrollbar-width: thin;
        scrollbar-color: #18B2E8 #EAF6FF;
    }
`

const WhoWeServeScrollBlock = ({ block }: Props) => {
    if (!block) return null

    const {
        anchorId,
        className,
        heading,
        cards = [],
        background,
        backgroundImage,
    } = block

    const backgroundUrl = backgroundImage
        ? urlForImage(backgroundImage)?.width(2400).url()
        : undefined

    return (
        <section
            id={anchorId || undefined}
            className={['relative overflow-hidden py-16', className]
                .filter(Boolean)
                .join(' ')}
            style={background ? { backgroundColor: background } : undefined}
        >
            <style dangerouslySetInnerHTML={{ __html: styles }} />
            {backgroundUrl ? (
                <>
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-20"
                        style={{ backgroundImage: `url(${backgroundUrl})` }}
                        aria-hidden="true"
                    />
                    <div
                        className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/80 to-white/70"
                        aria-hidden="true"
                    />
                </>
            ) : null}

            <div className="mp-container relative z-10">
                {heading ? (
                    <h2 className="mp-h4 mb-12 pb-12 text-center font-semibold text-main_text">
                        {heading}
                    </h2>
                ) : null}

                <div
                    className={[
                        'who-we-serve-scroll',
                        'flex gap-4 overflow-x-auto pb-4',
                        'scroll-smooth',
                    ].join(' ')}
                >
                    {cards.map((card) => (
                        <div
                            key={card._key || card.title}
                            className="min-w-[220px] max-w-[240px] flex-shrink-0 rounded-[16px] bg-white shadow-sm"
                        >
                            <div className="relative h-[150px] w-full overflow-hidden rounded-t-[16px] bg-slate-100">
                                {card.image ? (
                                    <SanityImage
                                        asset={card.image}
                                        alt={card.image.alt || card.title}
                                        className="h-full w-full object-cover"
                                    />
                                ) : null}
                                {card.icon ? (
                                    <div className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow">
                                        <SanityImage
                                            asset={card.icon}
                                            alt={card.title}
                                            className="h-4 w-4 object-contain"
                                        />
                                    </div>
                                ) : null}
                            </div>

                            <div className="flex flex-col gap-3 p-4">
                                <div className="flex items-center justify-between gap-3">
                                    {card.tag ? (
                                        <span className="rounded-full bg-[#F3F7FF] px-3 py-1 mp-p3 text-dark_blue">
                                            {card.tag}
                                        </span>
                                    ) : (
                                        <span />
                                    )}

                                    {card.link?.url ? (
                                        <StyleguideButton
                                            variant="icon"
                                            link={card.link.url}
                                            isExternal={card.link.openInNewTab}
                                            ariaLabel={
                                                card.link.label ||
                                                card.title ||
                                                'View'
                                            }
                                        />
                                    ) : null}
                                </div>

                                {card.title ? (
                                    <h3 className="mp-p2-semi text-main_text">
                                        {card.title}
                                    </h3>
                                ) : null}

                                {card.link?.label && card.link?.url ? (
                                    <a
                                        href={card.link.url}
                                        className="mp-p3 text-orange hover:text-orange_200"
                                        target={
                                            card.link.openInNewTab
                                                ? '_blank'
                                                : undefined
                                        }
                                        rel={
                                            card.link.openInNewTab
                                                ? 'noopener noreferrer'
                                                : undefined
                                        }
                                    >
                                        {card.link.label}
                                    </a>
                                ) : null}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default WhoWeServeScrollBlock
