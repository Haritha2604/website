import {
    BuilderPopup,
    useBuilderPopup,
} from 'components/ModularPage/BuilderPopup'
import { builderButtonToProps } from 'components/ModularPage/utils'
import SanityImage from 'components/SanityImage'
import StyleguideButton from 'components/Styleguide/StyleguideButton'
import { urlForImage } from 'lib/sanity.image'
import type { HeroPanelBlockType } from 'lib/types'

interface Props {
    block: HeroPanelBlockType
}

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

const HeroPanelBlock = ({ block }: Props) => {
    const {
        activePopup,
        formSubmitted,
        hubspotTargetId,
        openPopup,
        closePopup,
        setFormSubmitted,
    } = useBuilderPopup('hero-panel')

    if (!block) return null

    const {
        anchorId,
        className,
        theme = 'dark',
        heading,
        body,
        buttons,
        media,
        background,
        backgroundImage,
    } = block

    const isDark = theme === 'dark'
    const headingColor = isDark ? 'text-white' : 'text-main_text'
    const bodyColor = isDark ? 'text-white/80' : 'text-grey_2'
    const surfaceRing = isDark ? 'ring-white/20' : 'ring-dark_blue/10'
    const baseBackground = background || (isDark ? '#004F9E' : '#FFFFFF')
    const backgroundUrl = backgroundImage
        ? urlForImage(backgroundImage)?.width(2400).url()
        : undefined

    const isVideo = media?.mediaType === 'video' && media?.videoUrl
    const hasMedia = Boolean(media?.image || media?.videoUrl)
    const resolvedVideoUrl = isVideo ? getYouTubeEmbedUrl(media?.videoUrl) : ''

    return (
        <section
            id={anchorId || undefined}
            className={[
                'relative overflow-hidden pt-16 laptop:pt-24',
                className,
            ]
                .filter(Boolean)
                .join(' ')}
            style={{ backgroundColor: baseBackground }}
        >
            {backgroundUrl ? (
                <>
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-35"
                        style={{ backgroundImage: `url(${backgroundUrl})` }}
                        aria-hidden="true"
                    />
                    <div
                        className={`absolute inset-0 ${isDark ? 'bg-gradient-to-b from-black/50 via-black/25 to-black/10' : 'bg-gradient-to-b from-white/70 via-white/50 to-white/30'}`}
                        aria-hidden="true"
                    />
                </>
            ) : null}

            <div className="mp-container relative z-10">
                <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
                    <h1 className={`mp-h1-semi ${headingColor}`}>{heading}</h1>
                    {body ? (
                        <p className={`mp-p1 ${bodyColor}`}>{body}</p>
                    ) : null}
                    {buttons?.length ? (
                        <div className="flex flex-wrap items-center justify-center gap-4">
                            {buttons.map((button) => {
                                const buttonProps = builderButtonToProps(button)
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
                                                ? () => openPopup(button)
                                                : undefined
                                        }
                                    />
                                )
                            })}
                        </div>
                    ) : null}
                </div>

                {hasMedia ? (
                    <div className="mt-12 flex justify-center">
                        <div
                            className={`w-full max-w-5xl overflow-hidden rounded-[28px] shadow-2xl ring-1 ${surfaceRing}`}
                        >
                            {isVideo ? (
                                <div className="relative aspect-video bg-black">
                                    <iframe
                                        src={resolvedVideoUrl}
                                        title={heading}
                                        className="absolute inset-0 h-full w-full"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    />
                                </div>
                            ) : media?.image ? (
                                <SanityImage
                                    asset={media.image}
                                    alt={media.image.alt || heading}
                                    className="h-full w-full object-cover"
                                />
                            ) : null}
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

export default HeroPanelBlock
