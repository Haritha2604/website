import classNames from 'classnames'
import { ButtonProps, ButtonVariant } from 'lib/types'
import Link from 'next/link'
import React, { useState } from 'react'

import Arrow from './Arrow'
import SectorIcon from './SectorIcon'

const styles = {
  button: 'group hover:text-darkest_blue w-fit text-left',
  variant: {
    primary: 'bg-orange hover:bg-orange_200 rounded-3xl py-[12px] px-[28px]',
    secondary:
      'bg-transparent border-[1px] border-dark_blue hover:border-light_blue rounded-3xl py-[12px] px-[28px]',
    footer: 'bg-dark_blue hover:bg-dark_blue_2 rounded-xl py-[12px] px-[28px]',
    customerStories:
      ' flex gap-[10px] items-center main_text_small_regular border-[1px] border-main_text hover:bg-light_orange rounded-xl w-full py-[12px] pl-[28px]',
    disabled: 'pointer-events-none bg-light-orange hover:bg-light-orange py-[12px] px-[28px]',
    navbar:
      'bg-dark_blue hover:bg-dark_blue_2 rounded-xl py-[12px] w-min max-h-[65px] text-center text-[13px] px-[13px]',
    consulting:
      'bg-sap_yellow hover:bg-light_orange rounded-xl py-[12px] w-min max-h-[65px] text-center text-[13px] px-[13px]',
    switch: 'rounded-[8px] py-[16px] px-[24px] text-center text-[16px] text-darkest_blue',
    investor:
      'bg-white border-[1px] border-dark_blue hover:border-light_blue rounded-3xl py-[12px] px-[28px]',
    relatedContent: '',
    webinar: '',
    normal: 'main_text_medium_regular',
    previousPost:
      'bg-white border-[1px] border-dark_blue hover:border-light_blue rounded-3xl py-[12px] px-[28px]',
    category:
      'main_text_title_small_semibold text-center py-[8px] px-[20px]  min-w-[163px] h-[42px] hover:border-[1px]   hover:border-dark_blue rounded-3xl transition-all duration-400 ease-in-out  ',
    relatedContentLarge: '',
  },
  arrow: {
    container: 'inline-block ml-[6px]',
    base: 'inline-block transition-transform duration-300 ease group-hover:translate-x-2',
    variant: {
      webinar: 'rotate-90 transition-transform duration-300 ease group-hover:translate-y-2',
      previousPost:
        'rotate-180 transition-transform duration-300 ease-in-out group-hover:-translate-x-2 mr-[0px]',
    },
    color: {
      white: 'white',
      dark_blue: '#004F9E',
      darkest_blue: '#17245F',
      main_text: '#575756',
    },
  },
  buttonClicked: {
    primary: 'bg-orange_200',
    secondary: 'bg-dark_blue',
    footer: 'bg-dark_blue_3 hover:bg-dark_blue_3',
    customerStories:
      'bg-orange flex gap-[10px] items-center main_text_small_regular hover:bg-orange border-[1px] border-main_text rounded-xl w-full py-[12px] pl-[28px]',
    category: 'border border-light_blue rounded-3xl ',
  },
}
const AddArrowHtml = ({
  text,
  variant,
  textColor,
  active,
}: {
  text: string
  variant: ButtonVariant
  active: boolean | undefined
  textColor: string | undefined
}): React.JSX.Element => {
  let arr = text.trim().split(' ')
  let lastWord = arr.pop()

  const isPreviousPost = variant === 'previousPost'

  return isPreviousPost ? (
    <span className={textClass(variant, textColor, active) + ' flex items-center'}>
      <span style={{ marginLeft: 8 }}>{text}</span>
      <Arrow
        data-testid="arrow-icon"
        className={arrowClass(variant)}
        color={arrowColor(variant, textColor, active)}
      />
    </span>
  ) : (
    <span className={textClass(variant, textColor, active)}>
      {arr.join(' ')}
      <span className={textClass(variant, textColor, active)} style={{ whiteSpace: 'nowrap' }}>
        {' '}
        {lastWord}{' '}
        <Arrow
          data-testid="arrow-icon"
          className={arrowClass(variant)}
          color={arrowColor(variant, textColor, active)}
        />
      </span>
    </span>
  )
}
const textClass = (variant: ButtonVariant, textColor?: string, active: boolean = false): string => {
  return (
    textColor ??
    classNames({
      'text-dark_blue': true,
      'text-left text-main_text main_text_small_regular': variant === 'relatedContent',
      'text-left text-main_text main_text_title_small_semibold  desktop:main_text_big_regular':
        variant === 'relatedContentLarge',
      'text-main_text': variant === 'customerStories' || variant === 'category',
      'text-white': (variant === 'customerStories' && active) || variant === 'primary',
      'w-full text-white': variant && ['footer', 'navbar', 'consulting'].includes(variant),
    })
  )
}
const buttonClass = (
  variant: ButtonVariant = 'normal',
  disabled?: boolean,
  active?: boolean,
  bgColor?: string,
  textColor?: string,
) => {
  if (active)
    return classNames(
      styles.button,
      styles.variant[variant],
      active && styles.buttonClicked[variant as keyof typeof styles.buttonClicked],
      disabled && styles.variant.disabled,
      bgColor && `bg-${bgColor}`,
      textColor && `text-${textColor}`,
    )
  else
    return classNames({
      [styles.button]: true,
      [styles.variant[variant]]: true,
      [styles.buttonClicked[variant as keyof typeof styles.buttonClicked]]: disabled,
      [`bg-${bgColor}`]: true,
    } as Record<string, boolean>)
}

const arrowClass = (variant: ButtonVariant): string => {
  return classNames({
    [styles.arrow.base]: variant !== 'webinar' && variant !== 'previousPost',
    [styles.arrow.variant[variant as keyof typeof styles.arrow.variant]]: true,
    hidden: ['footer', 'customerStories', 'navbar', 'consulting', 'switch', 'category'].includes(
      variant,
    ),
  })
}
const arrowColor = (
  variant: ButtonVariant,
  textColor: string | undefined,
  active: boolean = false,
): string => {
  if (textColor && textColor in styles.arrow.color)
    return styles.arrow.color[textColor as keyof typeof styles.arrow.color]

  return classNames({
    [styles.arrow.color.dark_blue]: variant === 'primary' || (variant === 'secondary' && active),

    [styles.arrow.color.main_text]:
      variant === 'relatedContent' || variant === 'relatedContentLarge',

    [styles.arrow.color.dark_blue]:
      (variant == 'secondary' && !active) ||
      (variant !== 'primary' &&
        variant !== 'customerStories' &&
        variant !== 'relatedContent' &&
        variant !== 'relatedContentLarge' &&
        variant !== 'footer'),
  })
}

const BasicButton: React.FC<ButtonProps> = ({
  text,
  ariaLabel,
  textColor,
  disabled,
  variant = 'normal',
  onClick,
  active,
  svgName,
  submit,
}) => {
  const [clicked, setClicked] = useState(false)

  const handleClick = () => {
    if (disabled) return
    if (onClick) {
      setClicked((prev) => !prev)
      onClick()
    }
  }
  if (submit)
    return (
      <button
        type="submit"
        className={buttonClass(variant, disabled, active)}
        onClick={handleClick}
        aria-label={ariaLabel || text}
      >
        {svgName &&
          SectorIcon(
            svgName,
            classNames({
              ['#E9580C']: variant == 'customerStories' && !active,
              ['white']: variant == 'customerStories' && active,
            }),
          )}
        {variant === 'previousPost' ? (
          <>
            <div className={styles.arrow.container}>
              <Arrow
                data-testid="arrow-icon"
                className={arrowClass(variant)}
                color={arrowColor(variant, textColor, active)}
              />
            </div>
            <span className={textClass(variant, textColor, active)} style={{ marginLeft: 8 }}>
              {text}
            </span>
          </>
        ) : (
          <>
            <span className={textClass(variant, textColor, active)}>{text}</span>
            <div className={styles.arrow.container}>
              <Arrow
                data-testid="arrow-icon"
                className={arrowClass(variant)}
                color={arrowColor(variant, textColor, active)}
              />
            </div>
          </>
        )}
      </button>
    )
  else
    return (
      <button
        className={buttonClass(variant, disabled, active)}
        onClick={handleClick}
        aria-label={ariaLabel || text}
      >
        {svgName &&
          SectorIcon(
            svgName,
            classNames({
              ['#E9580C']: variant == 'customerStories' && !active,
              ['white']: variant == 'customerStories' && active,
            }),
          )}
        {variant === 'previousPost' ? (
          <>
            <div className={styles.arrow.container}>
              <Arrow
                data-testid="arrow-icon"
                className={arrowClass(variant)}
                color={arrowColor(variant, textColor, active)}
              />
            </div>
            <span className={textClass(variant, textColor, active)} style={{ marginLeft: 8 }}>
              {text}
            </span>
          </>
        ) : (
          <>
            <span className={textClass(variant, textColor, active)}>{text}</span>
            <div className={styles.arrow.container}>
              <Arrow
                data-testid="arrow-icon"
                className={arrowClass(variant)}
                color={arrowColor(variant, textColor, active)}
              />
            </div>
          </>
        )}
      </button>
    )
}

const Navigate: React.FC<
  Partial<ButtonProps> & Required<Pick<ButtonProps, 'link' | 'variant'>>
> = ({ disabled, link, text, variant, active, textColor, bgColor, isExternal, ariaLabel }) => {
  const shouldOpenInNewTab = isExternal === true

  const externalProps = shouldOpenInNewTab
    ? {
        target: '_blank',
        rel: 'noopener noreferrer',
      }
    : {}

  return (
    <Link
      href={disabled ? '' : link}
      className={buttonClass(variant, disabled, active, bgColor)}
      {...externalProps}
      aria-label={ariaLabel || text}
    >
      {text && <AddArrowHtml text={text} variant={variant} active={active} textColor={textColor} />}
    </Link>
  )
}

const Button: React.FC<ButtonProps> = ({
  bgColor,
  textColor,
  text,
  link = null,
  disabled = false,
  onClick,
  variant = 'normal',
  svgName,
  active,
  submit = false,
  isExternal,
  ariaLabel,
}) => {
  return link ? (
    <Navigate
      bgColor={bgColor}
      disabled={disabled}
      link={link}
      text={text}
      active={active}
      variant={variant}
      textColor={textColor}
      isExternal={isExternal}
      ariaLabel={ariaLabel}
    />
  ) : (
    <BasicButton
      bgColor={bgColor}
      disabled={disabled}
      text={text}
      onClick={onClick}
      variant={variant}
      active={active}
      svgName={svgName}
      submit={submit}
      ariaLabel={ariaLabel}
    />
  )
}

export default Button
