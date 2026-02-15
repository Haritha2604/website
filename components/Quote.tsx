import type { Quote } from 'lib/types'
import Image from 'next/image'

import Button from './Button'

const styles = {
  container:
    'flex flex-col-reverse gap-[40px] justify-center items-center desktop:flex-row desktop:max-w-[1114px] w-full',
  image: 'w-[40px] h-[40px]',
  textContainer: 'w-full',
  quote:
    'desktop:title_medium_bold tab:tab_title_medium_bold mobile_TitleMedium_Semibold text-center desktop:text-left',
  authorInfo:
    'text-dark_blue main_text_title_small_semibold desktop:title_small_semibold mt-[35px] mb-[40px] text-center laptop:text-left',
  flexContainer: 'flex flex-col gap-[20px] desktop:flex-row',
  flexColumn: 'flex flex-col items-center desktop:items-start',
  quoteImage:
    'w-full desktop:w-[369px] max-lab:h-[350px] desktop:h-[369px] object-unset rounded-[10px]',
}

export default function Quote(props: Quote) {
  const { text, author, button, image, alt } = props

  const hasImage = Boolean(image)

  return (
    <div
      className={
        hasImage ? `${styles.container}` : `mx-auto flex w-full max-w-[706px] flex-col items-center`
      }
    >
      <div className={styles.textContainer}>
        <div className={styles.flexContainer}>
          {text && (
            <Image
              className={styles.image}
              src="/icons/quote.svg"
              alt="quote icon"
              width={40}
              height={40}
            />
          )}
          <div className={styles.flexColumn}>
            <blockquote className={styles.quote}>{text}</blockquote>
            <p className={styles.authorInfo}>{author}</p>

            {button?.link && (
              <Button text={button?.text?.customText} link={button?.link} variant="primary" />
            )}
          </div>
        </div>
      </div>
      {hasImage && (
        <Image
          src={image || ''}
          width={369}
          height={392}
          alt={alt || 'Quote image'}
          className={styles.quoteImage}
        />
      )}
    </div>
  )
}

//TODO I had to change all structure due to new mobile design instead of relative and x trnaslte i am using flex
