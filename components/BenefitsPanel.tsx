import { ProductGroupTypeV2 } from 'lib/types'
import Image from 'next/image'

interface BenefitsPanelProps {
  benefitsPanel?: ProductGroupTypeV2['benefitsPanel']
}

// Tailwind Styles Object
const transitionCommon = 'transition-colors duration-500 ease-in-out'

const styles = {
  container: 'text-center',
  title:
    'max-tab:mobile_TitleMedium_Semibold max-desktop:tab_title_medium_bold title_medium_bold mb-[16px] text-center',
  description:
    'max-tab:mobile_text_regular max-laptop:tab_main_text_big_medium main_text_big_medium mb-[30px] desktop:mb-[40px] text-center max-w-[75%] mx-auto',
  gridDefault: 'grid grid-cols-1 desktop:grid-cols-3 gap-6 ',
  gridHighlighted: 'mt-[28px] grid grid-cols-1 gap-6',

  benefitBox: `p-[20px] desktop:p-[40px] rounded-3xl shadow-[0px_0px_1px_0px_rgba(0,0,0,0)] hover:shadow-[0px_0px_8px_0px_rgba(0,0,0,0.25)] group hover:bg-background_light_blue ${transitionCommon}`,

  benefitIndex: `mobile_TitleMedium_Semibold desktop:title_medium_bold text-light_blue ${transitionCommon}`,
  benefitTitle: `max-tab:main_text_title_small_semibold max-desktop:tab_main_text_big_semibold main_text_big_semibold mt-[17px] mb-[8px] break-words  ${transitionCommon}`,
  heighLightTitle: `main_text_big_semibold  ${transitionCommon}`,
  benefitList: 'list-disc pl-6',
  benefitListItem: `my-[12px]  ${transitionCommon}`,
  benefitText: ` ${transitionCommon}`,
}

const processDescription = (description: string): string[] => {
  if (!description) return []
  return description.split('\n').filter((item) => item.trim() !== '')
}

const BenefitsPanel: React.FC<BenefitsPanelProps> = ({ benefitsPanel }) => {
  // If no benefits panel data at all, return null
  if (!benefitsPanel) return null

  const { title, description, benefits = [] } = benefitsPanel

  // Filter benefits with null checks
  const defaultBenefits = benefits?.filter((benefit) => benefit?.panelStyle === 'default') || []
  const highlightedBenefits = benefits?.filter((benefit) => benefit?.panelStyle === 'listed') || []

  // If no benefits at all, return null
  if (defaultBenefits.length === 0 && highlightedBenefits.length === 0) {
    return null
  }

  return (
    <section className="benefit-panel mt-[30px] pt-[30px]">
      {title && <h2 className={styles.title}>{title}</h2>}
      {description && <p className={styles.description}>{description}</p>}

      {/* Default Benefits */}
      {defaultBenefits.length > 0 && (
        <div className={styles.gridDefault}>
          {defaultBenefits.map((benefit, index) => (
            <div key={index} className={styles.benefitBox}>
              {benefit?.icon ? (
                <Image
                  src={benefit.icon}
                  alt={`Benefit ${benefit.title}`}
                  width={48}
                  height={48}
                  className="mb-4"
                />
              ) : (
                <span className={styles.benefitIndex}>{index + 1}</span>
              )}
              <h3 className={styles.benefitTitle}>{benefit?.title || 'Untitled Benefit'}</h3>
              <p className="">{benefit?.description || 'No description available'}</p>
            </div>
          ))}
        </div>
      )}

      {/* Highlighted Benefits */}
      {highlightedBenefits.length > 0 && (
        <div className={styles.gridHighlighted}>
          {highlightedBenefits.map((benefit, index) => (
            <div key={index} className={styles.benefitBox}>
              <h3 className={styles.heighLightTitle}>{benefit?.title || 'Untitled Benefit'}</h3>
              {benefit?.description ? (
                <ul className={styles.benefitList}>
                  {processDescription(benefit.description).map((item, idx) => (
                    <li className={styles.benefitListItem} key={idx}>
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="group-hover:text-white">No description available</p>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default BenefitsPanel
