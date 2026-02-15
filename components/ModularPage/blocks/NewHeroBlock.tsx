import {
    BuilderPopup,
    useBuilderPopup,
} from 'components/ModularPage/BuilderPopup'
import { builderButtonToProps } from 'components/ModularPage/utils'
import SanityImage from 'components/SanityImage'
import StyleguideButton from 'components/Styleguide/StyleguideButton'
import type { NewHeroBlockType } from 'lib/types'

interface Props {
    block: NewHeroBlockType
}

const NewHeroBlock = ({ block }: Props) => {
    const {
        activePopup,
        formSubmitted,
        hubspotTargetId,
        openPopup,
        closePopup,
        setFormSubmitted,
    } = useBuilderPopup('new-hero')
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
        stats,
        className,
    } = block

    const mode = theme === 'light' ? 'light' : 'dark'
    const bgColor = background || (mode === 'dark' ? '#17245F' : '#FFFFFF')
    const accentColor = mode === 'dark' ? '#18B2E8' : '#004F9E'
    const textColor = mode === 'dark' ? 'text-white' : 'text-main_text'
    const subTextColor = mode === 'dark' ? 'text-light_blue' : 'text-grey_2'
    const descriptionColor = mode === 'dark' ? 'text-white' : 'text-grey_2'
    const cardBorder = mode === 'dark' ? 'border-white/15' : 'border-[#E0E6ED]'
    const cardBg = mode === 'dark' ? 'transparent' : 'bg-white'

    const sectionClassName = [
        'relative',
        'overflow-hidden',
        'py-[60px]',
        className,
    ]
        .filter(Boolean)
        .join(' ')

    return (
        <section
            id={anchorId || undefined}
            className={sectionClassName}
            style={{ backgroundColor: bgColor, paddingBottom: 0 }}
        >
            <div className="mp-container relative flex flex-col desktop:grid desktop:grid-cols-12 desktop:gap-8">
                {/* Left: 6 columns */}
                <div className="flex flex-col gap-6 pb-2 laptop:pb-20 desktop:col-span-6 desktop:justify-center">
                    <div className="space-y-2">
                        <h1>
                            <span className={`mp-h1-bold block ${textColor}`}>
                                {accentHeading}
                            </span>
                            <span
                                style={{ color: accentColor }}
                                className="mp-h1-semi block"
                            >
                                {heading}
                            </span>
                        </h1>
                    </div>

                    {body ? (
                        <p className={`mp-body max-w-2xl ${descriptionColor}`}>
                            {body}
                        </p>
                    ) : null}

                    {buttons?.length ? (
                        <div className="flex flex-wrap gap-4">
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

                    {stats?.length ? (
                        <div className="mt-4 flex flex-wrap desktop:flex-nowrap gap-4">
                            {stats.map((stat) => (
                                <div
                                    key={stat._key}
                                    className={`w-auto flex items-center gap-3 rounded-2xl border ${cardBorder} ${cardBg} px-4 py-3`}
                                >
                                    {stat.icon ? (
                                        <div className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-full p-2">
                                            <SanityImage
                                                asset={stat.icon}
                                                alt={stat.label}
                                            />
                                        </div>
                                    ) : null}

                                    <div className="space-y-1">
                                        <p className={`mp-h7 ${textColor}`}>
                                            {stat.label}
                                        </p>
                                        {stat.description ? (
                                            <p
                                                className={`mp-p3 mt-[4px] desktop:max-w-[105px] ${subTextColor}`}
                                            >
                                                {stat.description}
                                            </p>
                                        ) : null}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : null}
                </div>

                {/* Right: 5 columns, bottom-aligned image */}
                {image ? (
                    <div className="relative mt-8 flex items-end justify-center laptop:justify-end flex flex-col gap-6 tab:col-span-6">
                        <div className="w-full max-w-[44vw]">
                            <SanityImage
                                asset={image}
                                alt={image?.alt || heading}
                            />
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

export default NewHeroBlock
