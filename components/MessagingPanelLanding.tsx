import classNames from 'classnames'
import { Button, Wysiwyg } from 'components'
import { ButtonType } from 'lib/types'
import Image from 'next/image'

const styles = {
  container: 'flex gap-[20px] tab:gap-[40px] items-center flex-col ',
  contentContainer: 'w-full desktop:w-1/2',
  heading:
    'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title tab:mb-[30px] whitespace-pre-line',
  imageContainer: 'desktop:w-[633px] w-full desktop:h-[460px]',
  image: 'desktop:h-[460px] h-auto w-full object-cover rounded-[10px]',
}

interface MessagingPanelLandingProps {
  Item: {
    image: string
    alt: string
    heading: string
    content: any
    button: ButtonType
    position: 'left' | 'right'
  }
}

export default function MessagingPanelLanding({ Item }: MessagingPanelLandingProps) {
  return (
    <div
      className={classNames({
        [styles.container]: true,
        'desktop:flex-row-reverse': Item.position === 'right',
        'desktop:flex-row': Item.position === 'left',
      })}
    >
      <div className={styles.imageContainer}>
        <Image
          src={Item?.image || ''}
          width={750}
          height={455}
          alt={Item?.alt || 'Messaging Panel Image'}
          sizes="(min-width: 1024px) 633px, 100vw"
          className={styles.image}
          loading="lazy"
          fetchPriority="low"
        />
      </div>

      <div className={styles.contentContainer}>
        <h2 className={styles.heading}>{Item.heading}</h2>
        {Item.content && <Wysiwyg content={Item.content} />}
        {Item?.button?.text?.customText && (
          <Button
            variant="investor"
            link={Item.button.link}
            text={Item.button.text.customText}
            isExternal={true}
          />
        )}
      </div>
    </div>
  )
}
