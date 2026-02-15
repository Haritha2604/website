import type { BuilderButton } from 'lib/types'
import { ButtonVariant } from 'lib/types'

export const builderButtonToProps = (
  button: BuilderButton,
): {
  text: string
  link?: string
  variant: ButtonVariant
  isExternal?: boolean
  textColor?: 'main_text' | 'white' | 'dark_blue' | 'darkest_blue'
} => {
  const isHash = button.href?.startsWith('#')
  const isExternal =
    button.isExternal ?? (!!button.href && /^https?:\/\//.test(button.href) && !isHash)

  const variant: ButtonVariant =
    button.style === 'secondary' ? 'secondary' : button.style === 'link' ? 'normal' : 'primary'

  const textColor = button.style === 'link' ? ('dark_blue' as const) : undefined

  return {
    text: button.label,
    link: button.href,
    variant,
    isExternal,
    textColor,
  }
}
