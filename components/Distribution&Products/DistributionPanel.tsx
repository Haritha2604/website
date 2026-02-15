import classNames from 'classnames'
import { Button, Wysiwyg } from 'components'
import { TopLevelPanel as TopLevelPanelProps } from 'lib/types'
import Image from 'next/image'
const styles = {
  container:
    'flex gap-[24px] desktop:gap-[40px] items-start mt-[60px] desktop:mt-[120px] flex-col ',
  contentContainer: 'desktop:w-1/2 w-full',
  heading: 'title_small_bold mb-[16px] desktop:mb-[32px] whitespace-pre-line',
  description:
    'max-tab:mobile_main_text_big_regular max-desktop:tab_main_text_big_regular main_text_big_regular mb-[16px] desktop:mb-[32px] whitespace-pre-line',
  imageContainer: 'desktop:w-1/2 w-full max-h-[351px] ',
}

export default function DistributionPanel({ image, contentSection, id }: TopLevelPanelProps) {
  return (
    <div
      id={id}
      className={classNames({
        [styles.container]: true,
        'desktop:flex-row-reverse': contentSection.position === 'right',
        'desktop:flex-row': contentSection.position === 'left',
      })}
    >
      <div className={styles.imageContainer}>
        <Image
          src={image.url}
          className="max-h-[351px] w-full rounded-[10px] object-cover"
          width={0}
          height={0}
          sizes="100vw"
          alt={image.image.alt || 'Distribution panel image'}
        />
      </div>
      <div className={styles.contentContainer}>
        <h2 className={styles.heading}>{contentSection.heading}</h2>
        <p className={styles.description}> {contentSection.description} </p>

        <Wysiwyg content={contentSection.content as any} />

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
