import classNames from 'classnames'
import usePageType from 'hooks/usePageType'
import { ButtonType } from 'lib/types'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import Button from './Button'

const styles = {
  outerContainer: 'absolute left-0 top-[60px] w-screen -z-30 h-[225px] tab:h-[540px]',
  overlay: 'absolute top-0 w-screen opacity-80 z-20 h-full',
  video: 'absolute w-screen h-full object-cover',
  container:
    'relative h-full laptop:px-[180px] desktop:px-[80px] tab:px-[40px] px-[20px] z-30 w-full globalContainer max-w-[1512px] mx-auto',
  textContainer:
    'relative z-30 h-full w-full large:w-[670px] flex flex-col justify-center items-center large:items-start',
  heading:
    'title max-laptop:tab_title_bold max-mobile:mobile_title_small_Semibold_landingPageHero max-tab:mobile_Title_Semibold desktop:pt-[18px] w-full desktop:whitespace-pre-line large:text-left text-center',
  subheading:
    'hidden desktop:block title_small_plus_regular whitespace-pre-line mt-[23px] large:text-left text-center ',
  overlayImage:
    'hidden large:block absolute -bottom-[410px] right-0 h-[900px] right-[30px] overlay-img',
}

interface LandingPageHeroProps {
  title?: string
  heading?: string
  subheading?: string
  button1?: ButtonType
  button2?: ButtonType
  backgroundVideoUrl: string
  overlayImageUrl: string
  alt?: string
}

export default function LandingPageHero(props: LandingPageHeroProps) {
  const { isCorporate, isConsulting, isManagedServices, isWhoWeServe } = usePageType()
  const { heading, subheading, button1, button2, backgroundVideoUrl, overlayImageUrl, alt } = props
  const getImageWidth = (): number => (isCorporate ? 728 : 529)

  const overlayColor = classNames({
    '#0b98c0b2': isWhoWeServe,
    white: isCorporate && !isWhoWeServe,
    '#EEA900': isConsulting && !isWhoWeServe,
    '#004F9E': !isCorporate && !isConsulting && !isWhoWeServe,
  })

  const [isVideoVisible, setIsVideoVisible] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const handler = () => {
      setIsVideoVisible(false)
      videoRef.current?.pause?.()
    }

    window.addEventListener('hide-overlay-video', handler)
    return () => window.removeEventListener('hide-overlay-video', handler)
  }, [])

  const textColor = classNames({
    white: !isCorporate && (isManagedServices || isWhoWeServe),
    '#575756': isCorporate && isConsulting,
  })
  return (
    <div className={styles.outerContainer} data-testid="landingPageHero">
      <div
        style={{
          backgroundColor: overlayColor,
        }}
        className={styles.overlay}
      ></div>
      {isVideoVisible && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className={styles.video}
          data-testid="backgroundVideo"
        >
          <source src={backgroundVideoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      )}

      <div className={styles.container}>
        <div className={styles.textContainer}>
          <h1
            data-testid="title"
            style={{
              color: textColor,
            }}
            className={classNames(styles.heading)}
          >
            {heading}
          </h1>
          <h2
            data-testid="subheading"
            className={classNames(styles.subheading)}
            style={{
              color: textColor,
            }}
          >
            {subheading}
          </h2>
          <div className="mt-[10px] flex flex-col gap-[5px] max-tab:items-center tab:mt-[39px] tab:flex-row tab:gap-[30px]">
            {button1?.text.customText && button1.link && (
              <Button text={button1.text.customText} link={button1.link} variant="investor" />
            )}

            {button2?.text.customText && button2.link && (
              <Button text={button2?.text.customText} link={button2?.link} variant="investor" />
            )}
          </div>
        </div>

        <Image
          data-testid="overlayImage"
          className={styles.overlayImage}
          width={getImageWidth()}
          height={379}
          src={overlayImageUrl}
          alt={alt || 'Overlay Image'}
          fetchPriority="high"
          loading="eager"
        />
      </div>
    </div>
  )
}
