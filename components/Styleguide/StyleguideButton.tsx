import classNames from 'classnames'
import Arrow from 'components/Arrow'
import Link from 'next/link'

type StyleguideVariant = 'primary' | 'secondary' | 'tertiary' | 'link' | 'icon'

interface StyleguideButtonProps {
    text?: string
    ariaLabel?: string
    disabled?: boolean
    onClick?: () => void
    link?: string
    isExternal?: boolean
    variant?: StyleguideVariant | string
    textColor?: string
    bgColor?: string
}

const styles = {
    base: 'inline-flex w-fit items-center gap-2 rounded-full transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange',
    variants: {
        primary: 'bg-orange text-white hover:bg-orange_200 px-6 py-3',
        secondary: 'bg-orange_200 text-white hover:bg-orange_300 px-6 py-3',
        tertiary:
            'border border-orange text-orange hover:bg-additional_light_orange px-6 py-3',
        link: 'text-orange hover:text-orange_200 px-0 py-0 rounded-none',
        icon: 'border border-orange text-orange hover:bg-additional_light_orange p-2 rounded-full',
    },
    text: {
        primary: 'mp-p2-semi text-white',
        secondary: 'mp-p2-semi text-white',
        tertiary: 'mp-p2-semi text-orange',
        link: 'mp-p2-semi text-orange',
        icon: 'text-orange',
    },
}

const normalizeVariant = (
    variant: StyleguideButtonProps['variant'],
): StyleguideVariant => {
    if (!variant || variant === 'primary') return 'primary'
    if (variant === 'secondary') return 'secondary'
    if (variant === 'tertiary') return 'tertiary'
    if (variant === 'link' || variant === 'normal') return 'link'
    if (variant === 'icon') return 'icon'
    return 'primary'
}

const getArrowColor = (variant: StyleguideVariant) => {
    if (variant === 'primary' || variant === 'secondary') return '#ffffff'
    return '#E9580C'
}

const ButtonContent = ({
    text,
    variant,
}: {
    text?: string
    variant: StyleguideVariant
}) => (
    <>
        {text && <span className={styles.text[variant]}>{text}</span>}
        <Arrow
            className={classNames('h-3 w-5', {
                'translate-y-[1px]': variant === 'link',
                '-rotate-45': variant === 'icon',
            })}
            color={getArrowColor(variant)}
        />
    </>
)

const StyleguideButton = ({
    text,
    ariaLabel,
    disabled,
    onClick,
    link,
    isExternal,
    variant,
}: StyleguideButtonProps) => {
    const resolvedVariant = normalizeVariant(variant)
    const className = classNames(
        styles.base,
        styles.variants[resolvedVariant],
        disabled && 'pointer-events-none opacity-50',
    )

    if (link) {
        const externalProps = isExternal
            ? { target: '_blank', rel: 'noopener noreferrer' }
            : {}
        return (
            <Link
                href={disabled ? '' : link}
                className={className}
                aria-label={ariaLabel || text}
                {...externalProps}
            >
                <ButtonContent text={text} variant={resolvedVariant} />
            </Link>
        )
    }

    return (
        <button
            type="button"
            className={className}
            onClick={disabled ? undefined : onClick}
            aria-label={ariaLabel || text}
            disabled={disabled}
        >
            <ButtonContent text={text} variant={resolvedVariant} />
        </button>
    )
}

export default StyleguideButton
