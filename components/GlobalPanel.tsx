import { ButtonType } from 'lib/types'
import Image from 'next/image'

import Button from './Button'

interface GlobalPanelProps {
  title: string
  description: string
  image: string
  button: ButtonType
}

const style = {
  container:
    'flex p-[20px] desktop:p-[40px] gap-[16px] desktop:gap-[40px] items-start flex-nowrap bg-darkest_blue rounded-[20px] flex-col-reverse desktop:flex-row relative mx-auto',
  leftContent: 'w-full desktop:w-[62%] flex flex-col gap-[12px] desktop:gap-[30px]',
  title: 'mobile_TitleMedium_Semibold desktop:title_medium_bold text-white',
  description: 'mobile_text_regular desktop:main_text_big_regular text-white',
  button: 'flex',
  rightContent: 'w-[38%] flex justify-end',
  image: 'rounded-lg object-cover h-auto w-full',
}

const GlobalPanel: React.FC<GlobalPanelProps> = ({ title, description, image, button }) => {
  return (
    <div className={style.container}>
      <div className={style.leftContent}>
        <h2 className={style.title}>{title}</h2>
        <p className={style.description}>{description}</p>

        <Button text={button?.text?.customText} link={button?.link} variant={'primary'} />
      </div>

      {/* Right: Image */}
      <div className={style.rightContent}>
        {image && (
          <Image
            src={image}
            alt="Global Panel Image"
            width={0}
            height={0}
            sizes="100vw"
            className={style.image}
          />
        )}
      </div>
    </div>
  )
}

export default GlobalPanel
