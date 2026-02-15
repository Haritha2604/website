import classNames from 'classnames'
import { ButtonType } from 'lib/types'
import Image from 'next/image'
import usePageType from '@/hooks/usePageType'

import Button from './Button'

const styles = {
  groupContainer:
    'flex justify-between items-center gap-[24px] desktop:gap-[40px] mt-[100px] desktop:mt-[180px] desktop:flex-row flex-col-reverse ',
  text: 'desktop:w-[50%] w-[100%]',
  content: '',
  imageContainer: 'w-screen desktop:w-[50%] h-[417px]',
  video: 'w-full h-[183px] tab:min-h-[417px]',
  logo: 'w-auto h-[70px]',
  title: 'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title',
  description: 'mobile_Ingress desktop:ingress mt-[8px] desktop:mt-[20px]',
}

interface HeroObjectProductsProps {
  svg?: string
  data?: {
    title?: string
    description?: string
    button?: ButtonType
    mediaType: 'image' | 'video'
    image?: string
    alt?: string
    video?: string
  }
  name?: string
}

const HeroObjectProducts: React.FC<HeroObjectProductsProps> = ({ svg, data, name }) => {
  const { isConsulting, isManagedServices, isWhoWeServe } = usePageType()

  if (!data) return null

  return (
    <div className={styles.groupContainer}>
      <div className={styles.text}>
        <h3
          className={classNames('main_text_title_small_semibold mb-[20px] inline-block', {
            'border-b-[2px] border-[#18B2E8]': isManagedServices,
            'border-b-[2px] border-[#EEA900]': isConsulting,
            'main_text_big_semibold border-none text-dark_blue': isWhoWeServe,
          })}
        >
          {name}
        </h3>

        {svg && (
          <Image
            src={`/logo/${svg}.svg`.toLowerCase()}
            className={styles.logo}
            width={0}
            height={0}
            alt={svg.toLowerCase()}
          />
        )}
        <div className={styles.content}>
          <h1
            className={classNames(styles.title, {
              'text-[main_text]': isWhoWeServe,
              'text-dark_blue': isManagedServices || isConsulting,
            })}
          >
            {data.title}
          </h1>
          <p className={styles.description}>{data.description}</p>
        </div>
        {data.button?.link && (
          <Button
            link={data.button.link}
            text={data.button.text?.customText || ''}
            variant="primary"
          />
        )}
      </div>

      <div className={styles.imageContainer}>
        {data.mediaType === 'image' && data?.image ? (
          <Image
            fetchPriority="high"
            loading="eager"
            src={data.image}
            width={635}
            height={417}
            alt={data?.alt || 'Hero Image for Products'}
            className="h-[417px] w-full object-cover desktop:w-[635px] desktop:rounded-[10px]"
          />
        ) : data.mediaType === 'video' && data.video ? (
          <iframe
            className={styles.video}
            width="100%"
            height="417"
            src={(() => {
              const url = data.video
              if (url.includes('youtube.com/watch?v=')) {
                return url.replace('youtube.com/watch?v=', 'youtube.com/embed/')
              }
              if (url.includes('youtu.be/')) {
                return url.replace('youtu.be/', 'youtube.com/embed/')
              }
              if (url.includes('vimeo.com/')) {
                return url.replace('vimeo.com/', 'player.vimeo.com/video/')
              }
              return url
            })()}
            title="Video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        ) : null}
      </div>
    </div>
  )
}

export default HeroObjectProducts
