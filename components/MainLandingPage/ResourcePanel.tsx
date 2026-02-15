import Image from 'next/image'
import { useI18n } from '@/utils/i18n'

import Button from '../Button'

interface ResourceItem {
  image?: string
  alt?: string
  image1?: string
  alt1?: string
  type?: string
  title?: string
  description?: string
  slug?: string
}

interface ResourcePanelProps {
  resourcePanel?: {
    heading?: string
    resources?: ResourceItem[]
  }
  basePath?: string
  page?: string
}

const styles = {
  section:
    'w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-background_light_blue pt-[20px] tab:pt-[48px] desktop:pt-[100px] pb-[48px] desktop:pb-[100px]',
  container:
    'max-w-[1312px] mx-auto px-[20px] tab:px-[50px] desktop:px-[100px] min-[1411px]:px-[0px]',
  heading:
    'max-tab:mobile_TitleMedium_Semibold max-laptop:tab_title_medium_bold title_medium_bold text-center mb-[30px] tab:mb-[40px]',
  row: 'flex flex-col gap-[40px] desktop:flex-row',
  card: 'flex-1 overflow-hidden',
  image: 'w-full h-[314px] object-cover rounded-[10px]',
  content: 'pt-[22px] desktop:pt-[40px]',
  type: 'button_semibold text-dark_blue uppercase mb-[11px]',
  title: 'max-tab:mobile_TitleSmall_Semibold title_small_bold mb-[16px]',
  description:
    'max-tab:mobile_text_regular max-laptop:tab_main_text_big_regular main_text_big_regular mb-[16px] tab:mb-[32px] line-clamp-2',
  fallbackImage: 'w-full h-[314px] bg-gray-100 flex items-center justify-center text-gray-400',
}

export default function ResourcePanel({ resourcePanel, basePath, page }: ResourcePanelProps) {
  const { t } = useI18n()
  // If no resource panel data, return null
  if (!resourcePanel) return null

  const { heading, resources = [] } = resourcePanel
  // If no resources, return null
  if (!resources || resources.length === 0) return null

  // Helper function to get the correct link path for a resource item
  function getResourceLinkPath(item: ResourceItem, basePath?: string) {
    if (item.type === 'blog') {
      return `/${basePath}/resources/blog/${item.slug}`
    } else if (item.type === 'webinar') {
      return `/${basePath}/resources/events-webinars/${item.slug}`
    } else if (item.type === 'resource') {
      return `/${basePath}/resources/resource-library/${item.slug}`
    } else {
      return `/${basePath}/resources/${item.slug}`
    }
  }

  return (
    <div className={`${styles.section} ${page === 'who-we-serve' ? 'bg-white' : ''}`}>
      <div className={styles.container}>
        {heading && <h2 className={styles.heading}>{heading}</h2>}
        <div className={styles.row}>
          {resources.map((item, index) => {
            const linkPath = getResourceLinkPath(item, basePath)
            return (
              <div key={index} className={styles.card}>
                {item?.image || item?.image1 ? (
                  <Image
                    src={item.image || item.image1 || 'Resource image'}
                    alt={item.alt || item.alt1 || 'Resource panel image'}
                    width={636}
                    height={314}
                    className={styles.image}
                  />
                ) : (
                  <div className={styles.fallbackImage}>{t('no_image_available')}</div>
                )}
                <div className={styles.content}>
                  {item.type && <div className={styles.type}>{item.type}</div>}
                  {item.title && <h3 className={styles.title}>{item.title}</h3>}
                  {item.description && <p className={styles.description}>{item.description}</p>}
                  <Button text={t('read_more')} link={linkPath} />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
