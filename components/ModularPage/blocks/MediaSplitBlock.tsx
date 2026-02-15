import {
    BuilderPopup,
    useBuilderPopup,
} from 'components/ModularPage/BuilderPopup'
import { builderButtonToProps } from 'components/ModularPage/utils'
import SanityImage from 'components/SanityImage'
import StyleguideButton from 'components/Styleguide/StyleguideButton'
import Wysiwyg from 'components/Wysiwyg'
import type { MediaSplitBlockType } from 'lib/types'

interface Props {
    block: MediaSplitBlockType
}
const styles = `
    .dark-mode .feature-body p,
    .dark-mode .feature-body * {
        color: #fff !important;
    }
    .dark-mode .feature-body p strong {
        color: #18B2E8 !important;
    }
    .dark-mode .feature-body .checkmark li {
        background-image: url('/icons/check-circle-dark-mode.png') !important;
    }
    .light-mode .feature-body .checkmark li {
        background-image: url('/icons/check-circle-light-mode.png') !important;
    }
`
const MediaSplitBlock = ({ block }: Props) => {
    const {
        activePopup,
        formSubmitted,
        hubspotTargetId,
        openPopup,
        closePopup,
        setFormSubmitted,
    } = useBuilderPopup('media-split')

    if (!block) return null

    const {
        anchorId,
        className,
        background,
        theme = 'light',
        layout = 'textLeft',
        eyebrow,
        heading,
        body,
        buttons,
        media,
    } = block

    const isVideo = media?.mediaType === 'video' && media?.videoUrl
    const hasMedia = Boolean(isVideo || media?.image)
    const isTextRight = layout === 'textRight'
    const isDark = theme === 'dark'
    const eyebrowClass = isDark ? 'text-white' : 'text-[#333]'
    const headingClass = isDark ? 'text-white' : 'text-[#333]'
    const bodyClass = isDark ? 'text-white/90' : 'text-main_text'

    const renderMedia = () => {
        if (isVideo && media?.videoUrl) {
            return (
                <div className="relative w-full overflow-hidden rounded-[24px] pt-[56.25%]">
                    <iframe
                        src={media.videoUrl}
                        title={heading}
                        className="absolute inset-0 h-full w-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </div>
            )
        }

        if (media?.image) {
            return (
                <div className="overflow-hidden rounded-[24px] bg-white">
                    <SanityImage
                        asset={media.image}
                        alt={media.image.alt || heading}
                        className="h-full w-full object-cover"
                    />
                </div>
            )
        }

        return null
    }

    return (
        <section
            id={anchorId || undefined}
            className={[
                'px-4',
                'py-[40px]',
                'desktop:py-[60px] wide:py-[120px]',
                isDark ? 'dark-mode' : 'light-mode',
                className,
            ]
                .filter(Boolean)
                .join(' ')}
            style={background ? { backgroundColor: background } : undefined}
        >
            <style dangerouslySetInnerHTML={{ __html: styles }} />
            <div className="mp-container">
                <div className="text-center mb-10 laptop:mb-16 flex flex-col gap-4">
                    {eyebrow && (
                        <div>
                            <p
                                className={`eyebrow mp-p3-semi uppercase tracking-wide ${eyebrowClass}`}
                            >
                                {eyebrow}
                            </p>
                        </div>
                    )}
                    <h2
                        className={`block-heading mp-h2 font-bold ${headingClass}`}
                    >
                        {heading}
                    </h2>
                </div>
                <div className="mp-row items-start laptop:items-center laptop:justify-between laptop:flex-nowrap">
                    <div
                        className={[
                            'w-full flex flex-col gap-5',
                            'tab:w-full laptop:w-full desktop:basis-0 desktop:grow-[5] desktop:min-w-0',
                            isTextRight ? 'desktop:order-3' : '',
                        ]
                            .filter(Boolean)
                            .join(' ')}
                    >
                        {body && (
                            <div className={`feature-body ${bodyClass}`}>
                                <Wysiwyg content={body as any} />
                            </div>
                        )}
                        {buttons?.length ? (
                            <div className="flex flex-wrap gap-4">
                                {buttons.map((btn) => {
                                    const buttonProps =
                                        builderButtonToProps(btn)
                                    const usePopup = btn.openPopup && btn.popup

                                    return (
                                        <StyleguideButton
                                            key={`${btn._key || btn.label}-${btn.href || 'link'}`}
                                            {...buttonProps}
                                            link={
                                                usePopup
                                                    ? undefined
                                                    : buttonProps.link
                                            }
                                            onClick={
                                                usePopup
                                                    ? () => openPopup(btn)
                                                    : undefined
                                            }
                                        />
                                    )
                                })}
                            </div>
                        ) : null}
                    </div>
                    <div
                        className={[
                            'hidden desktop:block desktop:basis-0 desktop:grow-[1]',
                            isTextRight ? 'desktop:order-2' : '',
                        ]
                            .filter(Boolean)
                            .join(' ')}
                    />
                    {hasMedia && (
                        <div
                            className={[
                                'w-full',
                                'tab:w-full laptop:w-full desktop:basis-0 desktop:grow-[6] desktop:min-w-0',
                                isTextRight ? 'desktop:order-1' : '',
                            ]
                                .filter(Boolean)
                                .join(' ')}
                        >
                            <div>{renderMedia()}</div>
                        </div>
                    )}
                </div>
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

export default MediaSplitBlock
