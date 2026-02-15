import Image from 'next/image'

const styles = {
  section:
    'w-screen relative left-1/2 right-1/2 -ml-[50vw]  -mr-[50vw] pt-[40px] tab:pt-[80px] pb-[40px] tab:pb-[80px] bg-[#F3FBFF] w-full',
  container: 'mx-auto max-w-[1511px] desktop:px-[100px] tab:px-[50px] px-[20px]',
  textContainer: 'w-full desktop:w-[912px] text-center mx-auto',
  mainHeading:
    'max-tab:mobile_TitleMedium_Semibold max-laptop:tab_title_medium_bold title_medium_bold mb-[14px] desktop:mb-[28px]',
  mainSubheading:
    'max-tab:mobile_main_text_big_regular max-desktop:tab_text_regular_bold main_text_big_regular text-center mb-[26px] desktop:mb-[52px]',
  grid: 'grid grid-cols-1 desktop:grid-cols-3 gap-[40px]',
  card: 'flex flex-col items-center text-center',
  imageContainer: 'w-full h-[269px] mb-6 relative overflow-hidden',
  cardHeading:
    'max-tab:mobile_main_textLarge_semibold max-desktop:tab_main_text_big_semibold main_text_big_semibold mb-[24px]',
  cardDescription: 'text-gray-500',
}

interface BenefitsPanelIndustryProps {
  benefitsPanelIndustryPanel?: {
    heading?: string
    subHeading?: string
    panel?: {
      image?: string
      heading?: string
      subHeading?: string
      alt?: string
    }[]
  }
}

export default function BenefitsPanelIndustry({
  benefitsPanelIndustryPanel,
}: BenefitsPanelIndustryProps) {
  // Early return if no data or no panels
  if (
    !benefitsPanelIndustryPanel ||
    !benefitsPanelIndustryPanel.panel ||
    benefitsPanelIndustryPanel.panel.length === 0
  ) {
    return null
  }

  const { heading, subHeading, panel: benefitCards } = benefitsPanelIndustryPanel
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.textContainer}>
          {heading && <h2 className={styles.mainHeading}>{heading}</h2>}
          {subHeading && <p className={styles.mainSubheading}>{subHeading}</p>}
        </div>

        <div className={styles.grid}>
          {benefitCards.map((card, index) => (
            <div key={index} className={styles.card}>
              {card.image && (
                <div className={styles.imageContainer}>
                  <Image
                    src={card.image}
                    alt={card.alt || 'Benefit image'}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="rounded-[10px]"
                  />
                </div>
              )}
              {card.heading && <h3 className={styles.cardHeading}>{card.heading}</h3>}
              {card.subHeading && <p className={styles.cardDescription}>{card.subHeading}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
