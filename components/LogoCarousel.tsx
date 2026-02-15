import { ButtonType } from 'lib/types'
import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { useI18n } from '@/utils/i18n'

import Button from './Button'

const styles = {
  paragraph: 'max-tab:mobile_TitleSmall_Semibold title_small_bold text-dark_blue text-center',
  animationContainer: '-mx-[calc(50vw-51%)] overflow-hidden',
  gradientContainer: 'w-full inline-flex flex-nowrap overflow-hidden relative',
  logoContainer:
    'flex items-center justify-center py-[30px] desktop:py-[60px] [&_li]:mx-8 [&_img]:max-w-none animate-[infinite-scroll_20s_linear_infinite]',
  logo: 'w-[220px] h-[110px] flex items-center justify-center rounded-lg ',
  fallbackImage:
    'w-[220px] h-[110px] flex items-center justify-center rounded-lg bg-gray-100 text-gray-400',
}

interface LogoCarouselProps {
  paragraph?: string
  logos?: { id: string; src: string; alt: string }[]
  button?: ButtonType
}

const LogoCarousel: React.FC<LogoCarouselProps> = ({ paragraph = '', logos = [], button }) => {
  const logosRef = useRef<HTMLUListElement>(null)
  const { t } = useI18n()
  useEffect(() => {
    const ul = logosRef.current
    if (ul) {
      ul.insertAdjacentHTML('afterend', ul.outerHTML)
      if (ul.nextSibling) {
        ;(ul.nextSibling as HTMLElement).setAttribute('aria-hidden', 'true')
      }
    }
  }, [])

  // If no logos, don't render the carousel
  if (!logos || logos.length === 0) {
    return null
  }

  return (
    <>
      {paragraph && <p className={styles.paragraph}>{paragraph}</p>}

      <div className={styles.animationContainer}>
        <div className={styles.gradientContainer}>
          <ul ref={logosRef} className={`${styles.logoContainer}`}>
            {logos.map((logo) => (
              <li key={logo?.id} className={styles.logo}>
                {logo?.src ? (
                  <Image
                    src={logo.src}
                    alt={logo?.alt}
                    width={220}
                    height={110}
                    loading="lazy"
                    fetchPriority="low"
                  />
                ) : (
                  <div className={styles.fallbackImage}>{t('no_image_available')}</div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      {button && (
        <div className="flex flex-col items-center">
          <Button
            text={button?.text?.customText ?? ''}
            link={button?.link ? `/${button.link}` : '#'}
            variant="primary"
          />
        </div>
      )}
    </>
  )
}

export default LogoCarousel
