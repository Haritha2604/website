import SanityImage from 'components/SanityImage'
import { urlForImage } from 'lib/sanity.image'
import type { DifferentiatorsMediaBlockType } from 'lib/types'

interface Props {
    block: DifferentiatorsMediaBlockType
}

const styles = `
    .differentiators-media-card {
        background: var(--card-bg, #F5F4F7);
        transition: background 200ms ease, transform 200ms ease, box-shadow 200ms ease;
    }
    .differentiators-media-card:hover {
        background: var(--card-bg-hover, var(--card-bg, #F5F4F7));
    }
    .differentiators-media-card:hover .differentiators-media-card-title,
    .differentiators-media-card:hover .differentiators-media-card-body {
        color: #ffffff;
    }
    .differentiators-media-card-icon {
        transition: opacity 200ms ease;
    }
    .differentiators-media-card-icon-hover {
        opacity: 0;
    }
    .differentiators-media-card:hover .differentiators-media-card-icon-default {
        opacity: 0;
    }
    .differentiators-media-card:hover .differentiators-media-card-icon-hover {
        opacity: 1;
    }
`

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

const DifferentiatorsMediaBlock = ({ block }: Props) => {
    if (!block) return null

    const {
        anchorId,
        className,
        heading,
        media,
        cards = [],
        backgroundImage,
        background,
    } = block

    const backgroundUrl = backgroundImage
        ? urlForImage(backgroundImage)?.width(2400).url()
        : undefined

    const isVideo = media?.mediaType === 'video' && media?.videoUrl
    const resolvedVideoUrl = isVideo ? getYouTubeEmbedUrl(media?.videoUrl) : ''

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
                        className="absolute inset-0 bg-cover bg-center opacity-25"
                        style={{ backgroundImage: `url(${backgroundUrl})` }}
                        aria-hidden="true"
                    />
                    <div
                        className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/70 to-white/60"
                        aria-hidden="true"
                    />
                </>
            ) : null}

            <div className="mp-container relative z-10">
                {heading ? (
                    <h2 className="mp-h4 pb-10 mb-10 text-center font-semibold text-main_text">
                        {heading}
                    </h2>
                ) : null}

                <div className="grid gap-8 laptop:grid-cols-[0.95fr_1.05fr]">
                    <div className="relative">
                        <div className="relative w-full overflow-hidden rounded-[24px]">
                            {isVideo ? (
                                <>
                                    <iframe
                                        src={resolvedVideoUrl}
                                        title={heading || 'Video'}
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
                                </>
                            ) : media?.image ? (
                                <SanityImage
                                    asset={media.image}
                                    alt={media.image.alt || heading || ''}
                                    className="object-cover rounded-[24px] mx-auto"
                                    width={526}
                                    height={700}
                                />
                            ) : null}
                        </div>
                    </div>

                    <div className="grid gap-4 tab:grid-cols-2">
                        {cards.map((card) => {
                            const styleVars = {
                                ['--card-bg' as any]:
                                    card.background || '#F5F4F7',
                                ['--card-bg-hover' as any]:
                                    card.hoverBackground || card.background,
                            }

                            return (
                                <div
                                    key={card._key || card.title}
                                    className="differentiators-media-card flex items-center justify-center rounded-[20px] px-6 py-7 text-center"
                                    style={styleVars}
                                >
                                    <div className="items-center flex flex-col h-auto">
                                        {(card.icon || card.iconHover) && (
                                            <div className="relative h-[60px] w-[60px] mb-5">
                                                {card.icon && (
                                                    <SanityImage
                                                        asset={card.icon}
                                                        alt={card.title}
                                                        className="differentiators-media-card-icon differentiators-media-card-icon-default h-full w-full object-contain"
                                                    />
                                                )}
                                                {card.iconHover && (
                                                    <SanityImage
                                                        asset={card.iconHover}
                                                        alt={card.title}
                                                        className="differentiators-media-card-icon differentiators-media-card-icon-hover absolute inset-0 h-full w-full object-contain"
                                                    />
                                                )}
                                            </div>
                                        )}

                                        {card.title ? (
                                            <h3 className="differentiators-media-card-title mb-2 mp-p2-semi text-main_text transition-colors">
                                                {card.title}
                                            </h3>
                                        ) : null}

                                        {card.body ? (
                                            <p className="differentiators-media-card-body mp-p3 text-sap_grey transition-colors">
                                                {card.body}
                                            </p>
                                        ) : null}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default DifferentiatorsMediaBlock
