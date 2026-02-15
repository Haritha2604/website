import { CareerCtaType } from 'lib/types'
import Image from 'next/image'

import Button from '../Button'

const styles = {
  container: 'desktop:w-1/2 w-full ',
  contentContainer:
    'text-white py-[12px] tab:py-[43px] desktop:py-[20px] px-[12px] tab:px-[46px] desktop:pl-[30px] desktop:pr-[20px] bg-dark_blue max-tab:h-[250px] h-[303px] rounded-b-[10px]',
  heading:
    'max-tab:mobile_TitleMedium_Semibold max-laptop:tab_title_medium_bold title_medium_bold text-white',
  description: 'mobile_Ingress desktop:ingress text-white mb-[24px] tab:mb-[34px] mt-[17px]',
  image: 'w-full tab:h-1/2 object-cover',
}

const CareerCta = ({ image, title, description, button, alt }: CareerCtaType) => {
  return (
    <div id="careerCta" className={styles.container}>
      <Image
        src={image?.url}
        alt={alt || 'Career CTA image'}
        width={634}
        height={321}
        sizes="100vw"
        className="h-[303px] w-full rounded-t-[10px] object-cover object-center desktop:w-[634px]"
        loading="lazy"
        fetchPriority="low"
      />
      <div className={styles.contentContainer}>
        <h3 className={styles.heading}>{title} </h3>
        <p className={styles.description}>{description}</p>
        <Button
          text={button?.text?.customText}
          link={button?.link}
          variant="primary"
          isExternal={true}
        />
      </div>
    </div>
  )
}

export default CareerCta
