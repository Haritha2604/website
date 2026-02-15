import {
    BuilderPopup,
    useBuilderPopup,
} from 'components/ModularPage/BuilderPopup'
import { builderButtonToProps } from 'components/ModularPage/utils'
import SanityImage from 'components/SanityImage'
import StyleguideButton from 'components/Styleguide/StyleguideButton'
import type { DownloadCtaBlockType } from 'lib/types'

interface Props {
    block: DownloadCtaBlockType
}

const DownloadCtaBlock = ({ block }: Props) => {
    const {
        activePopup,
        formSubmitted,
        hubspotTargetId,
        openPopup,
        closePopup,
        setFormSubmitted,
    } = useBuilderPopup('download-cta')
    if (!block) return null

    const {
        anchorId,
        background,
        theme = 'dark',
        accentHeading,
        heading,
        body,
        image,
        buttons,
        className,
    } = block

    const isLight = theme === 'light'

    const bgClass = isLight ? 'bg-white' : 'bg-darkest_blue'
    const accentClass = isLight ? 'text-dark_blue' : 'text-light_blue'
    const textClass = isLight ? 'text-main_text' : 'text-white'
    const subTextClass = isLight ? 'text-grey_2' : 'text-white'
    const imageBgClass = isLight ? 'bg-background_light_blue' : 'bg-transparent'

    const bgStyle = background ? { backgroundColor: background } : undefined

    return (
        <section
            id={anchorId}
            className={['px-4 py-[40px] desktop:py-[60px]', className]
                .filter(Boolean)
                .join(' ')}
        >
            <div className="mp-container grid grid-cols-12">
                <div className="col-span-12 desktop:col-start-2 desktop:col-span-10">
                    <div
                        className={[
                            'mx-auto w-full max-w-[1000px] overflow-hidden rounded-[24px] border',
                            bgClass,
                        ].join(' ')}
                        style={bgStyle}
                    >
                        <div className="grid gap-0 laptop:grid-cols-[240px_1fr] wide:grid-cols-[380px_1fr]">
                            {/* IMAGE — flush to edges (no padding) */}
                            {image && (
                                <div
                                    className={[
                                        'flex h-full w-full items-center justify-start overflow-hidden',
                                        imageBgClass,
                                    ].join(' ')}
                                >
                                    <SanityImage
                                        asset={image}
                                        alt={image?.alt || heading}
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                            )}

                            {/* TEXT — only this side has padding */}
                            <div className="flex flex-col gap-3 px-6 py-8 tab:p-8 laptop:py-8 laptop:pr-8 laptop:pl-[80px]">
                                {(accentHeading || heading) && (
                                    <h3
                                        className={[
                                            'mp-h3 font-semibold',
                                            textClass,
                                        ].join(' ')}
                                    >
                                        {accentHeading && (
                                            <span className={accentClass}>
                                                {accentHeading}
                                            </span>
                                        )}
                                        {heading && (
                                            <span
                                                className={`ml-2 ${textClass}`}
                                            >
                                                {heading}
                                            </span>
                                        )}
                                    </h3>
                                )}

                                {body && (
                                    <p
                                        className={`mp-body max-w-3xl ${subTextClass}`}
                                    >
                                        {body}
                                    </p>
                                )}

                                {buttons && (
                                    <div className="mt-3 flex flex-wrap gap-3">
                                        {buttons.map((button) => {
                                            const buttonProps =
                                                builderButtonToProps(button)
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
                                                            ? () =>
                                                                  openPopup(
                                                                      button,
                                                                  )
                                                            : undefined
                                                    }
                                                />
                                            )
                                        })}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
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

export default DownloadCtaBlock
