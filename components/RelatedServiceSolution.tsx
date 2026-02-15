import { RelatedServiceSolutionPanelType } from 'lib/types'
import Link from 'next/link'

import Button from './Button'

interface RelatedServiceSolutionProps {
  solutions?: RelatedServiceSolutionPanelType
  services?: RelatedServiceSolutionPanelType
  baseRoute?: string
}

const styles = {
  container: 'mx-auto flex flex-col desktop:flex-row ',
  section: 'w-full desktop:w-1/2 pt-[24px] desktop:pt-[0px] pl-[0px] desktop:pl-[40px]',
  borderSection:
    'w-full desktop:w-1/2 border-b-2 desktop:border-b-0 desktop:border-r-2 border-dark_blue pb-[24px] desktop:pb-[0px] pr-[0px] desktop:pr-[40px]',
  heading:
    'max-tab:main_text_title_small_semibold max-desktop:tab_main_text_big_semibold main_text_big_semibold text-light_blue mb-[24px] desktop:mb-[28px]',
  subHeading:
    'max-tab:mobile_TitleMedium_Regular max-desktop:tab_title_medium_regular title_medium_regular mb-[12px]',
  buttonWrapper: 'mb-[16px] desktop:mb-[40px]',
  spaceY: 'space-y-4',
  itemContainer: 'flex flex-col items-start',
  title:
    'max-tab:main_text_title_small_semibold max-desktop:tab_main_text_big_semibold main_text_big_semibold text-dark_blue mb-[8px]',
}

// Generate links based on document type and parent references
const getLinkPath = (item: any) => {
  if (!item || !item?.slug) return null

  const type = item._type

  if (type === 'productGroupV2') {
    // If group has parent category, use nested path
    if (
      item?.productCategory &&
      item?.productCategory?.length > 0 &&
      item?.productCategory[0]?.slug
    ) {
      return `/${item?.productCategory[0]?.slug}/${item?.slug}`
    }
  }

  // For Product (Level 3)
  else if (type === 'productV2') {
    // If product has both parent group and category
    if (
      item?.productGroup &&
      item?.productGroup?.length > 0 &&
      item?.productGroup[0]?.slug &&
      item?.productCategory &&
      item?.productCategory?.length > 0 &&
      item?.productCategory[0]?.slug
    ) {
      // Full path with category and group
      return `/${item?.productCategory[0]?.slug}/${item?.productGroup[0]?.slug}/${item?.slug}`
    }
  }
  return `/${item?.slug}`
}

export default function RelatedServiceSolution({
  solutions,
  services,
  baseRoute,
}: RelatedServiceSolutionProps) {
  return (
    <div className={styles.container}>
      {solutions && (
        <div className={styles.borderSection}>
          <h2 className={styles.heading}>{solutions.heading}</h2>

          <div className={styles.buttonWrapper}>
            <h3 className={styles.subHeading}>{solutions.title}</h3>

            {solutions.buttonHeading && getLinkPath(solutions?.productGroups) && (
              <Button
                text={solutions.buttonHeading}
                link={getLinkPath(solutions?.productGroups) || ''}
                variant="relatedContentLarge"
              />
            )}
          </div>

          <div className={styles.spaceY}>
            {solutions.items?.map((item, index) => (
              <div key={index} className={styles.itemContainer}>
                {item.productGroups && item.buttonHeading && (
                  <>
                    <Link href={getLinkPath(item.productGroups) || '#'}>
                      <h3 className={styles.title}>{item?.productGroups?.name}</h3>
                    </Link>

                    <Button
                      text={item.buttonHeading}
                      link={getLinkPath(item.productGroups) || ''}
                      variant="relatedContent"
                    />
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {services && (
        <div className={styles.section}>
          <h2 className={styles.heading}>{services.heading}</h2>

          <div className={styles.buttonWrapper}>
            <h3 className={styles.subHeading}>{services.title}</h3>

            {services.buttonHeading && getLinkPath(services?.productGroups) && (
              <Button
                text={services.buttonHeading}
                link={getLinkPath(services?.productGroups) || ''}
                variant="relatedContentLarge"
              />
            )}
          </div>

          <div className={styles.spaceY}>
            {services.items?.map((item, index) => (
              <div key={index} className={styles.itemContainer}>
                {item.productGroups && item.buttonHeading && (
                  <>
                    <Link href={getLinkPath(item.productGroups) || '#'}>
                      <h3 className={styles.title}>{item?.productGroups?.name}</h3>
                    </Link>
                    <Button
                      text={item.buttonHeading}
                      link={getLinkPath(item.productGroups) || ''}
                      variant="relatedContent"
                    />
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
