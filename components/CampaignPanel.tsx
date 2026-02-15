import { ButtonType } from 'lib/types'
import Image from 'next/image'
import React, { useState } from 'react'
import usePageType from '@/hooks/usePageType'

import Button from './Button'

const styles = {
  header: 'w-full mx-auto',
  heading: 'mobileHeadingLg desktop:headingLg mb-[20px] text-center',
  paragraph: 'mobileBodyMd desktop:bodyMd text-center',
  container: 'flex gap-[40px]  justify-center flex-wrap',
  container1: 'flex gap-[24px] desktop:gap-[40px] items-center flex-col desktop:flex-row',
  contentContainer: 'desktop:w-1/2 w-full',
  heading1:
    'mobile_TitleMedium_Semibold tab:title_small_semibold mb-[18px] desktop:mb-[32px] whitespace-pre-line',
  description:
    'max-tab:mobile_text_regular max-desktop:tab_main_text_big_regular main_text_big_regular mb-[20px] desktop:mb-[32px] desktop:whitespace-pre-line',
  imageContainer: 'desktop:w-1/2 w-full  desktop:max-h-[367px]',
  buttonContainer:
    'flex justify-start laptop:justify-center gap-[40px] mb-[20px] desktop:mb-[42px] overflow-x-auto max-w-full whitespace-nowrap px-[15px] scrollbar-hide',
}

interface CampaignPanelProps {
  cards: {
    id: string
    cardName: string
    title: string
    description: string
    image?: string
    alt?: string
    button: ButtonType
  }[]
}

const CampaignPanel: React.FC<CampaignPanelProps> = ({ cards }) => {
  const [selectedCardIndex, setSelectedCardIndex] = useState<number>(0)

  const handleButtonClick = (index: number) => {
    setSelectedCardIndex(index)
  }

  const { isConsulting, isManagedServices } = usePageType()

  const basePath = isManagedServices ? 'managed-services' : isConsulting ? 'consulting' : ''

  const selectedCard = cards[selectedCardIndex] || {}
  return (
    <>
      <div className={styles.buttonContainer}>
        {cards.slice(0, 3).map((card, index) => (
          <Button
            key={index}
            text={card.cardName}
            onClick={() => handleButtonClick(index)}
            active={selectedCardIndex === index}
            variant="category"
          />
        ))}
      </div>

      <div className={styles.container}>
        {selectedCard && (
          <div key={selectedCard.id} className={styles.container1}>
            <div className={styles.imageContainer}>
              {selectedCard.image && (
                <Image
                  src={selectedCard.image}
                  alt={selectedCard.alt || 'Campaign Panel Image'}
                  width={559}
                  height={367}
                  fetchPriority="low"
                  sizes="100vw"
                  className="h-auto w-full rounded-[10px] object-cover desktop:h-[367px]"
                />
              )}
            </div>

            <div className={styles.contentContainer}>
              <h3 className={styles.heading1}>{selectedCard.title || 'No title available'}</h3>
              <h4 className={styles.description}>
                {selectedCard.description || 'No description available'}
              </h4>
              <Button
                text={selectedCard?.button?.text?.customText}
                link={`/${basePath}/${selectedCard?.button?.link}`}
              />
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default CampaignPanel
