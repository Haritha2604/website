import { ButtonType } from 'lib/types'
import Image from 'next/image'

import Button from '../Button'

const styles = {
  backgroundWrapper: 'bg-background_light_blue w-screen relative left-1/2 -translate-x-1/2',
  contentWrapper:
    'max-w-[1511px] flex flex-col desktop:flex-row gap-[40px] items-center py-[60px] desktop:py-[120px] px-[30px] desktop:px-[100px] tab:px-[50px] px-[20px] relative m-auto rounded-[10px]',
  textContainer: 'desktop:w-[50%] w-[100%]',
  title: 'title_small_semibold ',
  description:
    'max-tab:mobile_main_text_big_regular max-desktop:tab_main_text_big_regular main_text_big_regular mt-[28px] mb-[40px]',
  imageContainer: ' desktop:w-[50%] w-[100%]',
  image: 'object-cover  w-[100%] h-auto desktop:min-h-[393px] rounded-[10px]',
}

type ResourceBottomPanelProps = {
  panel: {
    title: string
    description: string
    image: string
    button: ButtonType
  }
}

const ResourceBottomPanel: React.FC<ResourceBottomPanelProps> = ({ panel }) => {
  const { title, description, image, button } = panel

  return (
    <div className={styles.backgroundWrapper}>
      <div className={styles.contentWrapper}>
        <div className={styles.imageContainer}>
          <Image
            className={styles.image}
            src={image}
            width={0}
            height={0}
            sizes="100vw"
            alt={title}
          />
        </div>
        <div className={styles.textContainer}>
          <h5 className={styles.title}>{title}</h5>
          <p className={styles.description}>{description}</p>
          {button?.text?.customText && (
            <Button
              variant="investor"
              link={button.link}
              text={button.text.customText}
              isExternal={true}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default ResourceBottomPanel
