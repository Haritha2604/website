import { Button } from 'components'
import { ButtonType } from 'lib/types'
import Image from 'next/image'

const styles = {
  container:
    'flex gap-[20px] tab:gap-[30px] desktop:gap-[40px] items-center flex-col desktop:flex-row',
  contentContainer: 'w-full desktop:w-1/2',
  heading:
    'max-tab:mobile_TitleMedium_Regular max-desktop:tab_title_medium_semibold title_medium_bold mb-[12px] tab:mb-[16px] desktop:mb-[28px] whitespace-pre-line',
  description:
    'max-tab:mobile_text_regular max-desktop:tab_main_text_big_regular main_text_big_regular mb-[28px] whitespace-pre-line',
  imageContainer: 'desktop:w-1/2 w-full desktop:min-h-[342px] desktop:max-h-[400px] h-auto',
  image: 'desktop:min-h-[342px] desktop:max-h-[400px] h-auto w-full object-cover rounded-[10px]',
}

interface AlternativeOverviewProps {
  content: {
    image?: string
    heading?: string
    description?: string
    button?: ButtonType
    alt?: string
  }
}

export default function AlternativeOverview({ content }: AlternativeOverviewProps) {
  const { image, heading, description, button, alt } = content || {}
  const hasImage = Boolean(image)
  const hasHeading = Boolean(heading)
  const hasDescription = Boolean(description)

  return (
    <div className={styles.container}>
      {hasImage && (
        <div className={styles.imageContainer}>
          <Image
            src={image as string}
            width={433}
            height={343}
            alt={alt || 'Alternative Overview Image'}
            sizes="100vw"
            className={styles.image}
          />
        </div>
      )}

      <div className={styles.contentContainer}>
        {hasHeading && <h2 className={styles.heading}>{heading}</h2>}
        {hasDescription && <p className={styles.description}>{description}</p>}
        {button && <Button text={button?.text?.customText} link={button?.link} />}
      </div>
    </div>
  )
}
