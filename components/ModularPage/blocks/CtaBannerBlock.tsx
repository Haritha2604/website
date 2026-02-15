import {
    BuilderPopup,
    useBuilderPopup,
} from 'components/ModularPage/BuilderPopup'
import { builderButtonToProps } from 'components/ModularPage/utils'
import StyleguideButton from 'components/Styleguide/StyleguideButton'
import type { CtaBannerBlockType } from 'lib/types'

interface Props {
    block: CtaBannerBlockType
}

const CtaBannerBlock = ({ block }: Props) => {
    const {
        activePopup,
        formSubmitted,
        hubspotTargetId,
        openPopup,
        closePopup,
        setFormSubmitted,
    } = useBuilderPopup('cta-banner')
    if (!block) return null

    const {
        anchorId,
        kicker,
        heading,
        body,
        buttons,
        background,
        textColor = 'light',
        className,
    } = block

    const textClass = textColor === 'dark' ? 'text-darkest_blue' : 'text-white'

    return (
        <section
            id={anchorId || undefined}
            className={[
                'px-4',
                'py-[40px]',
                'desktop:py-[60px]',
                'text-white',
                className,
            ]
                .filter(Boolean)
                .join(' ')}
            style={{
                backgroundColor: background || '#004F9E',
            }}
        >
            <div className="mp-container">
                {kicker && (
                    <p
                        className={`mb-2 mp-p3-semi uppercase tracking-wide ${textClass}`}
                    >
                        {kicker}
                    </p>
                )}
                {heading && (
                    <h2 className={`mp-h2 font-semibold ${textClass}`}>
                        {heading}
                    </h2>
                )}
                {body && (
                    <p className={`mp-body mt-4 max-w-3xl ${textClass}`}>
                        {body}
                    </p>
                )}
                {buttons?.length ? (
                    <div className="mt-6 flex flex-wrap gap-4">
                        {buttons.map((button) => {
                            const buttonProps = builderButtonToProps(button)
                            const usePopup = button.openPopup && button.popup
                            return (
                                <StyleguideButton
                                    key={`${button._key || button.label}-${button.href || 'popup'}`}
                                    {...buttonProps}
                                    link={
                                        usePopup ? undefined : buttonProps.link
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

export default CtaBannerBlock
