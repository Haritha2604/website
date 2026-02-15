import { ButtonType } from 'lib/types'
import Image from 'next/image'

import Button from './Button'

interface GlobalSmbPanelProps {
  heading: string
  title: string
  description: string
  image: string
  button: ButtonType
  backgroundColor?: string // Fixed missing type
}

const colorClasses: Record<string, string> = {
  darkestBlue: 'bg-[#17245F]',
  normalBlue: 'bg-[#004F9E]',
}

const GlobalSmbPanel: React.FC<GlobalSmbPanelProps> = ({
  heading,
  title,
  description,
  image,
  button,
  backgroundColor = 'darkestBlue',
}) => {
  const bgColorClass = colorClasses[backgroundColor] || 'bg-[#001F3F]'

  return (
    <div
      className={`relative mx-auto flex w-full flex-col gap-[16px] rounded-[20px] p-[20px] desktop:w-[50%] desktop:gap-[20px] desktop:p-[40px] ${bgColorClass}`}
    >
      <div className="flex flex-col-reverse items-start gap-[16px] desktop:flex-row desktop:items-center desktop:gap-[20px]">
        <div className="w-full desktop:w-[80%]">
          <p className="mobile_TextLarge_Regular desktop:main_text_big_regular mb-[8px] text-white desktop:mb-[16px]">
            {heading}
          </p>
          <h2 className="mobile_TitleMedium_Semibold desktop:title_medium_bold text-white">
            {title}
          </h2>
        </div>

        {image && (
          <Image
            src={image}
            alt="Global Panel Image"
            width={0}
            height={0}
            sizes="100vw"
            className="h-auto w-[20%] rounded-lg object-cover"
          />
        )}
      </div>

      <p className="mobile_text_regular desktop:main_text_big_regular text-white">{description}</p>

      <Button text={button?.text?.customText} link={button?.link} variant={'primary'} />
    </div>
  )
}

export default GlobalSmbPanel
