import Button from 'components/Button'
import { InvestorType } from 'lib/types'
import { usePathname } from 'next/navigation'

import PresentationCard from './PresentationCard'

const styles = {
  container: 'relative ',
  blueBackground:
    'w-full bg-background_light_blue py-[40px] tab:py-[60px] px-[20px] tab:px-[40px] desktop:px-[75px]',
  contentContainer: 'max-w-[1300px] mx-auto',
  presentation: 'flex flex-col justify-center items-center gap-[16px] mb-[28px] tab:mb-[55px]',
  presentationTitle: 'main_text_big_semibold tab:title_medium_bold text-dark_blue text-center',
  presentationFlex:
    'relative min-[1387px]:-mb-[135px] flex gap-[20px] tab:gap-[53px] flex-wrap justify-center items-center flex-col desktop:flex-row',
  boxButton: 'min-[1387px]:mt-[135px] text-center tab:mt-[60px] mt-[40px]',
}

const Presentation: React.FC<{
  presentation: InvestorType['investorPresentation']
}> = ({ presentation }) => {
  const path = usePathname()
  let isInvestor = path?.includes('investor')
  return (
    <div className={styles.container}>
      <div className={styles.blueBackground}>
        <div className={styles.contentContainer}>
          <div className={styles.presentation}>
            <h2 className={styles.presentationTitle}>{presentation.title}</h2>
            <Button
              text={presentation.videoButton.text.customText}
              link={presentation.videoButton.link}
              isExternal={true}
            />
          </div>
          <div className={styles.presentationFlex}>
            {presentation.cards.map((item, index) => (
              <PresentationCard key={index} card={item} />
            ))}
          </div>
        </div>
      </div>
      {!isInvestor && (
        <div className={styles.boxButton}>
          <Button
            text={presentation.button.text.customText}
            link={presentation.button.link}
            variant="primary"
          />
        </div>
      )}
    </div>
  )
}

export default Presentation
