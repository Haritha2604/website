import { type Client } from 'lib/types'
import Image from 'next/image'
import usePageType from '@/hooks/usePageType'
import { useI18n } from '@/utils/i18n'

import Button from './Button'
import Category from './Category'
import { DateComponent } from './Date'

interface CustomerStoryListingItemFeaturedProps {
  client: Client
  pageType: string
}

const styles = {
  container:
    'flex gap-[24px] desktop:gap-[44px] w-full my-[24px] desktop:flex-row flex-col-reverse',
  imageContainer: 'w-full desktop:w-[42%]  ',
  contentContainer: 'w-full desktop:w-[58%]  flex flex-col',
  title:
    'max-tab:mobile_TitleMedium_Semibold max-desktop:tab_title_medium_bold title_medium_bold mt-[16px] mb-[20px]',
  description:
    'max-tab:mobile_main_text_big_regular max-desktop:tab_main_text_big_regular main_text_big_regular',
  date: 'tab_main_text_medium_regular desktop:main_text_medium_regular mt-[20px] mb-[16px]',
}
export default function CardCustomerStoryListitemFeatured(
  props: CustomerStoryListingItemFeaturedProps,
) {
  const { client, pageType } = props
  const { sector, customerStory, date, managedServicesSlug, consultingSlug } = client
  const { isManagedServices, isConsulting } = usePageType()
  const { t } = useI18n()
  const basePath = isManagedServices ? 'managed-services' : isConsulting ? 'consulting' : ''

  return (
    <div className={styles.container}>
      <div className={styles.contentContainer}>
        <Category {...sector} />
        <h3 className={styles.title}>{customerStory.title}</h3>
        <p className={styles.description}> {customerStory.description} </p>
        <div className={styles.date}>
          <DateComponent dateString={date} />
        </div>

        <Button
          text={t('read_full_customer_story')}
          link={pageType === 'consulting' ? consultingSlug : managedServicesSlug}
        />
      </div>
      <div className={styles.imageContainer}>
        <Image
          className="h-auto w-full rounded-[10px] object-cover desktop:h-[348px]"
          src={customerStory?.heroImage?.url}
          width={363}
          height={350}
          sizes="100vw"
          loading="eager"
          alt={customerStory?.heroImage?.alt || 'Customer Story Image'}
        />
      </div>
    </div>
  )
}
