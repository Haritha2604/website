import {
    BuilderPopup,
    useBuilderPopup,
} from 'components/ModularPage/BuilderPopup'
import { builderButtonToProps } from 'components/ModularPage/utils'
import SanityImage from 'components/SanityImage'
import StyleguideButton from 'components/Styleguide/StyleguideButton'
import Wysiwyg from 'components/Wysiwyg'
import type { MediaTextBlockType } from 'lib/types'

interface Props {
    block: MediaTextBlockType
}

const MediaTextBlock = ({ block }: Props) => {
    const {
        activePopup,
        formSubmitted,
        hubspotTargetId,
        openPopup,
        closePopup,
        setFormSubmitted,
    } = useBuilderPopup('media-text')

    if (!block) return null

    const {
        media,
        layout = 'mediaLeft',
        heading,
        body,
        buttons,
        highlights,
        anchorId,
        background,
        className,
    } = block

    const isMediaLeft = layout === 'mediaLeft'
    const isStacked = layout === 'stacked'

    const renderMedia = () => {
        if (media?.videoUrl) {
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
                <>
                    <SanityImage
                        asset={media.image}
                        alt={media.image.alt || media.caption}
                    />
                    {media.caption && (
                        <p className="mt-2 mp-p3 text-slate-500">
                            {media.caption}
                        </p>
                    )}
                </>
            )
        }

        return null
    }

    const hasMedia = Boolean(media?.image || media?.videoUrl)

    return (
        <section
            id={anchorId || undefined}
            className={['px-4', 'py-[40px]', 'desktop:py-[60px]', className]
                .filter(Boolean)
                .join(' ')}
            style={background ? { backgroundColor: background } : undefined}
        >
            <div className="mp-container">
                <div className="grid gap-10 bg-white p-6 laptop:grid-cols-2 laptop:p-12">
                    <div
                        className={`flex flex-col justify-center gap-6 ${isStacked ? 'laptop:col-span-2' : isMediaLeft ? '' : 'laptop:order-2'}`}
                    >
                        {block.eyebrow && (
                            <p className="mp-p3-semi uppercase tracking-wide text-orange">
                                {block.eyebrow}
                            </p>
                        )}
                        {heading && (
                            <h2 className="mp-h2 font-semibold text-main_text">
                                {heading}
                            </h2>
                        )}
                        {body && <Wysiwyg content={body as any} />}
                        {highlights?.length ? (
                            <div className="grid gap-4 laptop:grid-cols-2">
                                {highlights.map((item) => (
                                    <div
                                        key={item._key || item.label}
                                        className="rounded-2xl border border-slate-200 p-4"
                                    >
                                        <p className="mp-p3-semi uppercase tracking-wide text-slate-500">
                                            {item.label}
                                        </p>
                                        <p className="mp-h4 font-semibold text-main_text">
                                            {item.value}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        ) : null}
                        {buttons?.length ? (
                            <div className="flex flex-wrap gap-4">
                                {buttons.map((btn) => {
                                    const buttonProps =
                                        builderButtonToProps(btn)
                                    const usePopup = btn.openPopup && btn.popup

                                    return (
                                        <StyleguideButton
                                            key={`${btn._key || btn.label}-${btn.href || 'popup'}`}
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
                    {hasMedia && (
                        <div
                            className={`overflow-hidden rounded-[24px] border border-slate-100 ${isStacked ? 'laptop:col-span-2' : isMediaLeft ? 'laptop:order-2' : ''}`}
                        >
                            {renderMedia()}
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

export default MediaTextBlock
