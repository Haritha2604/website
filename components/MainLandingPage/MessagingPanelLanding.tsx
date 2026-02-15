import classNames from 'classnames'
import { Button, Wysiwyg } from 'components'
import { ButtonType } from 'lib/types'
import Image from 'next/image'

const styles = {
  container: 'flex gap-[40px] items-center flex-col desktop:flex-row',
  contentContainer: 'w-full desktop:w-1/2',
  heading: 'title mb-[30px] whitespace-pre-line',
  imageContainer: 'desktop:w-[633px] w-full desktop:h-[433px]',
  image: 'desktop:h-[460px] h-auto w-full object-cover',
}

interface MessagingPanelLandingProps {
  Item: {
    image: string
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
        'flex-row-reverse': Item.position === 'right',
      })}
    >
      <div className={styles.imageContainer}>
        <Image
          src={Item.image}
          width={750}
          height={455}
          alt=""
          sizes="(min-width: 1024px) 633px, 100vw"
          className={styles.image}
        />
      </div>

      <div className={styles.contentContainer}>
        <h2 className={styles.heading}>{Item.heading}</h2>
        {Item.content && <Wysiwyg content={Item.content} />}
        {Item.button?.link && (
          <Button variant="primary" text={Item.button.text.customText} link={Item.button.link} />
        )}
      </div>
    </div>
  )
}
