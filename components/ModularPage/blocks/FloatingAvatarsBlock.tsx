import {
    BuilderPopup,
    useBuilderPopup,
} from 'components/ModularPage/BuilderPopup'
import { builderButtonToProps } from 'components/ModularPage/utils'
import SanityImage from 'components/SanityImage'
import StyleguideButton from 'components/Styleguide/StyleguideButton'
import useInViewport from 'hooks/useInViewport'
import type { FloatingAvatarsBlockType } from 'lib/types'

const orbitPositions = [
    'top-[22px] left-[100px]',
    'top-[-35px] left-[55%]',
    'bottom-[-105px] left-[40%]',
    'bottom-6 right-[10%]',
    'top-1/2 left-[2%] -translate-y-1/2',
    'top-1/2 right-[2%] -translate-y-1/2',
]
const avatarDurations = [5, 6, 7.2, 8.3, 6.6, 7.8]

interface Props {
    block: FloatingAvatarsBlockType
}

const FloatingAvatarsBlock = ({ block }: Props) => {
    const {
        activePopup,
        formSubmitted,
        hubspotTargetId,
        openPopup,
        closePopup,
        setFormSubmitted,
    } = useBuilderPopup('floating-avatars')
    const { ref, inView } = useInViewport<HTMLDivElement>({
        threshold: 0.35,
    })

    if (!block) return null

    const {
        anchorId,
        background,
        heading,
        subheading,
        avatars,
        includeAnimation,
        className,
        buttons,
    } = block
    const avatarItems = avatars?.slice(0, orbitPositions.length) || []
    const enableAnimation = Boolean(includeAnimation && inView)

    if (!heading && !subheading && !avatarItems.length && !buttons?.length)
        return null

    const renderAnimatedText = (
        text: string,
        className: string,
        baseDelay = 0,
    ) => {
        const words = text.trim().split(/\s+/)

        return (
            <p className={className}>
                {words.map((word, index) => (
                    <span
                        key={`${word}-${index}`}
                        className={`inline-block ${enableAnimation ? 'animate-word-color' : ''}`}
                        style={{
                            animationDelay: `${baseDelay + index * 120}ms`,
                            color: enableAnimation ? undefined : '#a4a4a4',
                        }}
                    >
                        {word}
                        {index !== words.length - 1 ? '\u00A0' : ''}
                    </span>
                ))}
            </p>
        )
    }

    return (
        <section
            id={anchorId || undefined}
            ref={ref}
            className={['px-4', 'py-[40px]', 'desktop:py-[60px]', className]
                .filter(Boolean)
                .join(' ')}
            style={background ? { backgroundColor: background } : undefined}
        >
            <div className="mp-container relative">
                <div className="relative isolate flex min-h-[320px] items-center justify-center">
                    <div className="relative z-10 mx-auto max-w-3xl text-center">
                        {heading
                            ? renderAnimatedText(
                                  heading,
                                  'mp-h3-semi text-grey_2',
                                  0,
                              )
                            : null}
                        {subheading
                            ? renderAnimatedText(
                                  subheading,
                                  'mt-4 mp-h3 text-main_text',
                                  300,
                              )
                            : null}
                        {buttons?.length ? (
                            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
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
                                                    ? () => openPopup(button)
                                                    : undefined
                                            }
                                        />
                                    )
                                })}
                            </div>
                        ) : null}
                    </div>

                    {avatarItems.length ? (
                        <div className="pointer-events-none absolute inset-0 hidden laptop:block">
                            {avatarItems.map((avatar, index) => (
                                <div
                                    key={avatar._key || `avatar-${index}`}
                                    className={`absolute ${orbitPositions[index]} flex items-center justify-center`}
                                >
                                    <div
                                        className={`h-20 w-20 overflow-hidden rounded-full ring-4 ring-white/90 ${enableAnimation ? (index % 2 ? 'animate-avatar-float-alt' : 'animate-avatar-float') : ''}`}
                                        style={
                                            enableAnimation
                                                ? {
                                                      animationDuration: `${avatarDurations[index % avatarDurations.length]}s`,
                                                      animationDelay: `${index * 0.4}s`,
                                                  }
                                                : undefined
                                        }
                                    >
                                        {avatar.image ? (
                                            <SanityImage
                                                asset={avatar.image}
                                                alt={
                                                    avatar.image.alt ||
                                                    heading ||
                                                    'Avatar'
                                                }
                                            />
                                        ) : null}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : null}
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

export default FloatingAvatarsBlock
