import classNames from 'classnames'
import { Button } from 'components'
import { TopLevelPanel as TopLevelPanelProps } from 'lib/types'
import Image from 'next/image'

const styles = {
  container:
    'flex flex-col gap-[34px] desktop:gap-[54px] items-center pt-[50px] desktop:pt-[120px] desktop:flex-row',
  contentContainer: 'desktop:w-1/2 w-full',
  heading:
    'max-tab:mobile_TitleMedium_Semibold max-desktop:tab_title_medium_bold title_medium_bold mb-[15px] desktop:mb-[30px] whitespace-pre-line',
  description:
    'max-tab:mobile_main_text_big_regular max-desktop:tab_main_text_big_regular main_text_big_regular mb-[32px] whitespace-pre-line',
  imageContainer: 'desktop:w-1/2 w-full',
  image: 'desktop:h-[297px] w-full h-auto rounded-[10px]',
}

export default function BottomPanel({ image, contentSection, id }: TopLevelPanelProps) {
  return (
    <div
      id={id}
      className={classNames({
        [styles.container]: true,
        'flex-row-reverse desktop:flex-row-reverse': contentSection.position === 'right',
      })}
    >
      <div className={styles.imageContainer}>
        <Image
          src={image.url}
          width={0}
          height={0}
          sizes="100vw"
          alt={image.image.alt ?? 'Company Overview Image'}
          className={styles.image}
        />
      </div>
      <div className={styles.contentContainer}>
        <h2 className={styles.heading}>{contentSection.heading}</h2>
        <p className={styles.description}>{contentSection.description}</p>
        {contentSection?.button?.text?.customText && (
          <Button
            variant="investor"
            link={contentSection.button.link}
            text={contentSection.button.text.customText}
            isExternal={true}
          />
        )}
      </div>
    </div>
  )
}
