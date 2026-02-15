import { BannerCtaType } from 'lib/types'
import Image from 'next/image'

import Button from '../Button'

const styles = {
  container:
    'w-full desktop:pl-[72px] pl-[20px] pr-[10px] py-[39px] bg-background_light_blue flex desktop:flex-row flex-col gap-[25px] tab:gap-[40px] desktop:gap-[71px] items-center',
  content: 'desktop:w-[68%] w-[100%] ',
  description: 'max-laptop:tab_main_text_big_semibold main_text_big_semibold mb-[25px]',
}

const BannerCta = (props: BannerCtaType) => {
  const { description, image, button } = props
  return (
    <div id="bannerCta" className={styles.container}>
      <Image
        src={image?.url || ''}
        width={526}
        height={100}
        alt={image?.image?.alt || 'Banner CTA Image'}
        style={{
          objectPosition: 'center',
          height: '98px',
        }}
        className="w-full desktop:w-1/2"
      />
      <div className={styles.content}>
        <h5 className={styles.description}>{description}</h5>
        <Button text={button?.text?.customText || ''} link={button?.link || ''} />
      </div>
    </div>
  )
}

export default BannerCta
