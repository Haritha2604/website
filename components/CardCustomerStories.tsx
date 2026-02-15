import { ButtonType } from 'lib/types'
import Image from 'next/image'
import React, { useState } from 'react'
import usePageType from '@/hooks/usePageType'
import { useI18n } from '@/utils/i18n'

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
    'max-tab:mobile_text_regular max-desktop:tab_main_text_big_regular main_text_big_regular mb-[20px] desktop:mb-[32px] whitespace-pre-line',
  imageContainer: 'desktop:w-1/2 w-full desktop:max-h-[351px]',
  buttonContainer:
    'flex justify-start desktop:justify-center gap-[40px] mb-[20px] desktop:mb-[42px] overflow-x-auto max-w-full whitespace-nowrap px-[15px] scrollbar-hide',
}

interface CardCustomerStoriesProps {
  data?: {
    cards?: {
      id: string
      cardName: string
      story?: {
        customerStory: {
          title: string
          description: string
          heroImage: {
            url: string
            alt?: string
          }
        }
        consultingSlug: string
        managedServicesSlug: string
      }
    }[]
    button?: ButtonType
  }
}

const CardCustomerStories: React.FC<CardCustomerStoriesProps> = ({ data }) => {
  const [selectedCardIndex, setSelectedCardIndex] = useState<number>(0)
  const { isConsulting, isManagedServices } = usePageType()
  const { t } = useI18n()
  const handleButtonClick = (index: number) => {
    setSelectedCardIndex(index)
  }

  const { button, cards = [] } = data || {}
  const selectedCard = cards[selectedCardIndex]
  const { story } = selectedCard || {}
  const { customerStory, consultingSlug, managedServicesSlug } = story || {}
  const { title, description, heroImage } = customerStory || {}

  // Determine which slug to use based on page type
  const storyLink = isConsulting
    ? consultingSlug
    : isManagedServices
      ? managedServicesSlug
      : consultingSlug

  return (
    <div>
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
        <div key={selectedCard.id} className={styles.container1}>
          <div className={styles.imageContainer}>
            {heroImage?.url && (
              <Image
                src={heroImage.url}
                alt={heroImage.alt || 'Hero Image'}
                width={0}
                height={0}
                sizes="100vw"
                className="h-auto w-full rounded-[10px] object-cover"
              />
            )}
          </div>

          <div className={styles.contentContainer}>
            <h3 className={styles.heading1}>{title}</h3>
            <h4 className={styles.description}>{description}</h4>
            <Button text={t('read_full_customer_story')} link={storyLink} />
          </div>
        </div>
      </div>

      {button?.text?.customText && button?.link && (
        <div className="mt-[26px] flex justify-center desktop:mt-[40px]">
          <Button text={button.text.customText} link={button.link} variant="primary" />
        </div>
      )}
    </div>
  )
}

export default CardCustomerStories
