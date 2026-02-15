import classNames from 'classnames'
import { Button } from 'components'
import { TopLevelPanel as TopLevelPanelProps } from 'lib/types'
import Image from 'next/image'
const styles = {
  topContainer:
    'w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] py-[50px] desktop:py-[100px]',
  container:
    'flex gap-[25px] laptop:gap-[40px] items-center  mx-auto max-w-[1511px] desktop:px-[100px] tab:px-[50px] px-[20px] ',
  contentContainer: 'w-full desktop:w-[747px]',
  heading:
    'title mb-[20px] desktop:mb-[30px] whitespace-pre-line max-laptop:tab_title_bold max-tab:mobile_Title_Semibold',
  description:
    'main_text_big_regular mb-[32px] desktop:mb-[40px] whitespace-pre-line max-laptop:tab_main_text_big_regular max-tab:mobile_main_text_big_regular',
  imageContainer: 'desktop:w-[525px] w-full desktop:h-[541px]',
  image: 'desktop:h-[541px] h-auto w-full object-cover rounded-[10px]',
}

interface IndustryStroyPanelProps extends TopLevelPanelProps {
  index?: number
}

export default function IndustryStroyPanel({
  image,
  contentSection,
  index = 0,
}: IndustryStroyPanelProps) {
  return (
    <div
      className={classNames(
        styles.topContainer,
        index === 0 ? 'bg-[#B8EBFF]' : 'bg-[#F3FBFF]',
        'w-full',
      )}
    >
      <div
        className={classNames(styles.container, {
          'flex-col desktop:flex-row-reverse': contentSection?.position === 'right',
          'flex-col desktop:flex-row': contentSection?.position === 'left',
        })}
      >
        <div className={styles.imageContainer}>
          <Image
            src={image?.url}
            width={0}
            height={0}
            alt={image?.image?.alt || 'Industry Story Image'}
            sizes="100vw"
            className={styles.image}
          />
        </div>

        <div className={styles.contentContainer}>
          <h2 className={styles.heading}>{contentSection?.heading}</h2>
          <p className={styles.description}>{contentSection?.description}</p>

          {contentSection?.button?.text?.customText && (
            <Button
              text={contentSection?.button?.text?.customText}
              link={contentSection?.button?.link}
            />
          )}
        </div>
      </div>
    </div>
  )
}
