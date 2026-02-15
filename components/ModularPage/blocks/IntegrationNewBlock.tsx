import {
    BuilderPopup,
    useBuilderPopup,
} from 'components/ModularPage/BuilderPopup'
import { builderButtonToProps } from 'components/ModularPage/utils'
import SanityImage from 'components/SanityImage'
import StyleguideButton from 'components/Styleguide/StyleguideButton'
import { urlForImage } from 'lib/sanity.image'
import type { IntegrationNewBlockType } from 'lib/types'

interface Props {
    block: IntegrationNewBlockType
}

const getEmbedUrl = (url?: string) => {
    if (!url) return ''
    const match = url.match(
        /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{6,})/,
    )
    if (match?.[1]) {
        return `https://www.youtube.com/embed/${match[1]}`
    }
    return url
}

const IntegrationNewBlock = ({ block }: Props) => {
    const {
        activePopup,
        formSubmitted,
        hubspotTargetId,
        openPopup,
        closePopup,
        setFormSubmitted,
    } = useBuilderPopup('integration-new')

    if (!block) return null

    const {
        anchorId,
        className,
        heading,
        description,
        media,
        buttons,
        background,
        backgroundImage,
    } = block

    const backgroundUrl = backgroundImage
        ? urlForImage(backgroundImage)?.width(2400).url()
        : undefined

    const isVideo = media?.mediaType === 'video' && media?.videoUrl
    const hasMedia = Boolean(media?.image || media?.videoUrl)

    const renderMedia = () => {
        if (!hasMedia) return null

        if (isVideo && media?.videoUrl) {
            const isMp4 = /\.mp4($|\?)/i.test(media.videoUrl)
            const isWebm = /\.webm($|\?)/i.test(media.videoUrl)

            if (isMp4 || isWebm) {
                return (
                    <div className="relative w-full overflow-hidden rounded-[22px] bg-black pt-[56.25%]">
                        <video
                            className="absolute inset-0 h-full w-full object-contain"
                            autoPlay
                            loop
                            muted
                            playsInline
                        >
                            <source src={media.videoUrl} />
                            Your browser does not support the video tag.
                        </video>
                    </div>
                )
            }

            const embedUrl = getEmbedUrl(media.videoUrl)
            return (
                <div className="relative w-full overflow-hidden rounded-[22px] bg-black pt-[56.25%]">
                    <iframe
                        src={embedUrl}
                        title={heading || 'Integration video'}
                        className="absolute inset-0 h-full w-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </div>
            )
        }

        if (media?.image) {
            return (
                <div className="overflow-hidden rounded-[22px] bg-white">
                    <SanityImage
                        asset={media.image}
                        alt={media.image.alt || heading || ''}
                        className="h-full w-full object-contain"
                    />
                </div>
            )
        }

        return null
    }

    return (
        <section
            id={anchorId || undefined}
            className={['relative overflow-hidden py-16', className]
                .filter(Boolean)
                .join(' ')}
            style={background ? { backgroundColor: background } : undefined}
        >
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
                <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
                    {heading ? (
                        <h2 className="mp-h2 font-semibold text-main_text">
                            {heading}
                        </h2>
                    ) : null}
                    {description ? (
                        <p className="mp-p2 text-sap_grey">{description}</p>
                    ) : null}
                </div>

                {hasMedia ? (
                    <div className="mt-10 flex justify-center">
                        <div className="w-full max-w-4xl">{renderMedia()}</div>
                    </div>
                ) : null}

                {buttons?.length ? (
                    <div className="mt-8 flex justify-center">
                        <div className="flex flex-wrap justify-center gap-4">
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

export default IntegrationNewBlock
