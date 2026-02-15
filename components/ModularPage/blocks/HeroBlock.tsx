import {
    PortableText,
    type PortableTextReactComponents,
} from '@portabletext/react'
import { CheckmarkIcon } from '@sanity/icons'
import HubSpotForm from 'components/HubspotForm/HubSpotForm'
import {
    BuilderPopup,
    useBuilderPopup,
} from 'components/ModularPage/BuilderPopup'
import { builderButtonToProps } from 'components/ModularPage/utils'
import SanityImage from 'components/SanityImage'
import StyleguideButton from 'components/Styleguide/StyleguideButton'
import { urlForImage } from 'lib/sanity.image'
import type { HeroBlockType } from 'lib/types'

interface Props {
    block: HeroBlockType
}

const CheckIcon = () => (
    <span className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#E0F0FF] text-dark_blue">
        <CheckmarkIcon className="h-3 w-3 text-dark_blue" />
    </span>
)

const HeroBlock = ({ block }: Props) => {
    const {
        activePopup,
        formSubmitted,
        hubspotTargetId,
        openPopup,
        closePopup,
        setFormSubmitted,
    } = useBuilderPopup('hero')
    if (!block) return null

    const {
        anchorId,
        background,
        backgroundImage,
        eyebrow,
        heading,
        subheading,
        description,
        textAlign = 'left',
        badgeList = [],
        buttons = [],
        hubspotFormId,
        rightColumnMedia,
        className,
    } = block

    const backgroundUrl = backgroundImage
        ? urlForImage(backgroundImage)?.width(2400).url()
        : undefined

    const alignment =
        textAlign === 'center' ? 'text-center items-center' : 'text-left'
    const hasRightColumn = Boolean(hubspotFormId || rightColumnMedia)
    const portableTextComponents: Partial<PortableTextReactComponents> = {
        block: {
            normal: ({ children }) => <p className="mt-3 mp-p2">{children}</p>,
        },
        list: {
            bullet: ({ children }) => (
                <ul
                    className={`mt-4 flex flex-col gap-3 ${textAlign === 'center' ? 'items-center' : 'items-start'}`}
                >
                    {children}
                </ul>
            ),
        },
        listItem: {
            bullet: ({ children }) => (
                <li className="flex w-full max-w-2xl items-start gap-3 text-left">
                    <CheckIcon />
                    <span>{children}</span>
                </li>
            ),
        },
    }

    const renderRightColumn = () => {
        if (hubspotFormId) {
            return (
                <div className="w-full bg-white p-6 shadow-xl">
                    <HubSpotForm formId={hubspotFormId} />
                </div>
            )
        }

        if (
            rightColumnMedia?.mediaType === 'video' &&
            rightColumnMedia.videoUrl
        )
            return (
                <div className="relative w-full overflow-hidden bg-black/70 shadow-xl">
                    <div className="aspect-video">
                        <iframe
                            src={rightColumnMedia.videoUrl}
                            title={heading}
                            className="h-full w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>
                </div>
            )

        if (rightColumnMedia?.image)
            return (
                <div className="overflow-hidden border border-white/30 shadow-xl">
                    <SanityImage
                        asset={rightColumnMedia.image}
                        alt={rightColumnMedia.image?.alt || heading}
                        showCaption={false}
                    />
                </div>
            )

        return null
    }

    const sectionClassName = [
        'relative',
        'overflow-hidden',
        'px-4',
        'py-[60px]',
        block.fullHeight ? 'min-h-[70vh]' : '',
        className,
    ]
        .filter(Boolean)
        .join(' ')

    return (
        <section
            id={anchorId || undefined}
            className={sectionClassName}
            style={{
                // Allow CMS-driven solid background while defaulting to brand token class
                backgroundColor: background || undefined,
            }}
        >
            {backgroundUrl && (
                <>
                    <div
                        className="absolute inset-0 opacity-60"
                        style={{
                            backgroundImage: `url(${backgroundUrl})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                        }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/10" />
                </>
            )}

            <div
                className={`mp-container relative z-10 grid gap-10 ${hasRightColumn ? 'grid-cols-1 laptop:grid-cols-2' : 'grid-cols-1'}`}
            >
                <div
                    className={`flex flex-col gap-6 ${hasRightColumn ? '' : ''}`}
                >
                    {eyebrow && (
                        <p className="mp-p3-semi uppercase tracking-widest text-orange">
                            {eyebrow}
                        </p>
                    )}
                    {heading && (
                        <h1 className={`mp-h1-semi ${alignment}`}>{heading}</h1>
                    )}
                    {subheading && (
                        <p className={`mp-body max-w-3xl ${alignment}`}>
                            {subheading}
                        </p>
                    )}
                    {description && (
                        <div className={`max-w-3xl ${alignment}`}>
                            <PortableText
                                value={description as any}
                                components={portableTextComponents}
                            />
                        </div>
                    )}

                    {badgeList?.length > 0 && (
                        <div className="flex flex-wrap gap-3">
                            {badgeList.map((badge) => (
                                <span
                                    key={badge._key || badge.label}
                                    className="px-4 py-1 mp-p3-semi uppercase tracking-wide bg-white/20"
                                >
                                    {badge.label}
                                </span>
                            ))}
                        </div>
                    )}

                    {buttons && (
                        <div
                            className={`flex flex-wrap gap-4 ${textAlign === 'center' ? 'justify-center' : 'justify-start'}`}
                        >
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
                    )}
                </div>

                {hasRightColumn && (
                    <div className="flex items-center justify-center">
                        {renderRightColumn()}
                    </div>
                )}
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

export default HeroBlock
