import classNames from 'classnames'
import { Button, Wysiwyg } from 'components'
import { TopLevelPanel as TopLevelPanelProps } from 'lib/types'
import Image from 'next/image'
const styles = {
  container: 'flex gap-[40px] items-center l',
  contentContainer: 'w-full desktop:w-1/2',
  heading:
    'max-tab:mobile_TitleMedium_Semibold title_medium_bold mb-[15px] tab:mb-[30px] whitespace-pre-line',
  description:
    'max-tab:mobile_TitleSmall_Regular_new title_small_regular mb-[32px] whitespace-pre-line',
  imageContainer: 'desktop:w-[633px] w-full desktop:h-[433px]',
  image: 'h-auto w-full object-cover rounded-[10px]',
}

export default function TopLevelPanel({ image, contentSection }: TopLevelPanelProps) {
  return (
    <div
      className={classNames({
        [styles.container]: true,
        'flex-col desktop:flex-row-reverse': contentSection?.position === 'right',
        'flex-col desktop:flex-row': contentSection?.position === 'left',
      })}
    >
      <div className={styles.imageContainer}>
        <Image
          src={image?.url}
          width={620}
          height={375}
          alt={image?.image?.alt || 'Top Level Panel Image'}
          sizes="100vw"
          className={styles.image}
        />
      </div>

      <div className={styles.contentContainer}>
        <h2 className={styles.heading}>{contentSection?.heading}</h2>
        <p className={styles.description}> {contentSection?.description} </p>
        {contentSection?.content && <Wysiwyg content={contentSection?.content as any} />}
        {contentSection?.button && (
          <Button
            variant="primary"
            text={contentSection?.button?.text?.customText}
            link={contentSection?.button?.link}
          />
        )}
      </div>
    </div>
  )
}
