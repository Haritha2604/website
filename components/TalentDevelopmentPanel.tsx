import { TalentDevelopmentPanelType } from 'lib/types'
import Image from 'next/image'
import { FC } from 'react'

import Button from './Button'

interface TalentDevelopmentPanelProps {
  data: TalentDevelopmentPanelType
  pageSlug?: string
  basePath?: string
  pageType?: string
}

const styles = {
  mainContainer:
    'main-container flex w-full max-w-[1312px] flex-col gap-[16px] desktop:gap-[40px] items-center mx-auto',
  title:
    'max-tab:mobile_TitleMedium_Semibold max-desktop:tab_title_medium_bold title_medium_bold text-center',
  contentContainer: 'flex flex-col gap-[24px] desktop:gap-[40px] items-start w-full',
  imageContainer: 'w-full desktop:w-1/2  ',
  imageStyle: 'w-full h-auto rounded-[10px] ',
  textContainer: 'w-full desktop:w-1/2 flex flex-col gap-[12px] desktop:gap-[20px] items-start',
  name: 'mobile_TitleSmall_Semibold desktop:title_small_semibold',
  description: 'mobile_text_regular  desktop:main_text_medium_regular',
  featuresGrid: 'grid grid-cols-1 desktop:grid-cols-2 gap-[20px] w-full',
  featureItem: 'flex items-start gap-2',
  icon: 'w-4 h-4',
  featureTitle: 'main_text_title_small_semibold',
}

const TalentDevelopmentPanel: FC<TalentDevelopmentPanelProps> = ({
  data,
  pageSlug,
  basePath,
  pageType,
}) => {
  if (!data) {
    return null
  }

  const { title, name, description, image, alt, features } = data

  return (
    <div className={styles.mainContainer}>
      <h2 className={styles.title}>{title}</h2>

      <div className={styles.contentContainer}>
        <div className="flex w-full flex-col items-center gap-[40px] desktop:flex-row">
          {image && (
            <div className={styles.imageContainer}>
              <Image
                className={styles.imageStyle}
                src={image}
                width={0}
                height={0}
                sizes="100vw"
                alt={alt || 'Talent Development Image'}
              />
            </div>
          )}

          <div className={styles.textContainer}>
            <h1 className={styles.name}>{name}</h1>
            <p className={styles.description}>{description}</p>
          </div>
        </div>

        {/* Features Section */}
        <div className={styles.featuresGrid}>
          {features?.map((item, index) => (
            <div key={index} className={styles.featureItem}>
              <Image
                src="/icons/bullet-check.svg"
                width={4}
                height={4}
                alt="check"
                className={styles.icon}
              />
              <div>
                <h3 className={styles.featureTitle}>{item.title}</h3>

                {item.buttonTitle && pageType !== 'who-we-serve' && (
                  <Button
                    text={item.buttonTitle}
                    link={
                      pageSlug && basePath && pageSlug.includes(basePath)
                        ? `/${pageSlug}/${item.products?.slug}`
                        : `/${item.products?.productCategory?.[0]?.slug}/${item.products?.productGroup?.[0]?.slug}/${item.products?.slug}`
                    }
                    variant="relatedContent"
                  />
                )}

                {pageType === 'who-we-serve' && (
                  <Button
                    text={item.buttonTitle}
                    link={`/${item.products?.productCategory?.[0]?.slug}/${item.products?.productGroup?.[0]?.slug}/${item.products?.slug}`}
                    variant="relatedContent"
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TalentDevelopmentPanel
