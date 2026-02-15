import { isExternalUrl } from 'lib/externalUrl'
import type { PresentationSmallCard } from 'lib/types'

import Button from '../Button'

const styles = {
  presentationBox:
    'relative rounded-lg border border-main_text opacity-90 bg- bg-additional_blue px-[20px] tab:px-[30px] py-[20px] tab:py-[30px] w-full tab:min-w-[377px] max-w-[377px] h-[186px]',
  boxTitle:
    'mobile_TitleSmall_Semibold tab:title_small_semibold_investor text-dark_blue mb-[15px]leading-[80%] mb-[12px]',
  boxDescription: 'h-[49px] mb-[16px] mobile_text_regular tab:main_text_medium_regular',
  boxButton: 'absolute bottom-0 mb-[24px] tab:mb-[30px]',
}

const PresentationCard = ({ card }: { card: PresentationSmallCard }) => {
  const buttonUrl = card?.report?.url || card?.button?.link
  const isExternal = isExternalUrl(buttonUrl)

  return (
    <div className={styles.presentationBox}>
      <h5 className={styles.boxTitle}>{card.title}</h5>
      <p className={styles.boxDescription}>{card.description}</p>
      <div className={styles.boxButton}>
        <Button link={buttonUrl} text={card?.button?.text?.customText} isExternal={isExternal} />
      </div>
    </div>
  )
}

export default PresentationCard
