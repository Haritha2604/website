import { Button, Category } from 'components'
import { Client } from 'lib/types'
import Image from 'next/image'
import { useI18n } from '@/utils/i18n'
const styles = {
  container: 'flex gap-[43px] desktop:flex-row flex-col items-start',
  contentContainer: 'desktop:w-1/2',
  title:
    'max-tab:mobile_TitleMedium_Semibold max-laptop:tab_title_medium_semibold title_medium_bold my-[24px]',
  description:
    'max-tab:mobile_main_text_big_regular max-laptop:tab_main_text_big_regular main_text_big_regular mb-[32px]',
  image: 'w-full desktop:w-1/2 h-auto desktop:h-[454px]  ',
}

interface CardCustomerStoryProps {
  client: Client
  pageType: string
}

export default function Card_customerstory_frontpage_featured(props: CardCustomerStoryProps) {
  const { client, pageType } = props
  const { sector, customerStory, consultingSlug, managedServicesSlug } = client
  const { t } = useI18n()
  return (
    <div className={styles.container}>
      <div className={styles.image}>
        <Image
          src={customerStory.heroImage.url}
          alt={customerStory.heroImage.alt || 'Customer Story Hero Image'}
          width={550}
          height={450}
          sizes="100vw"
          className="w-full rounded-[10px] object-cover desktop:h-[454px]"
          loading="lazy"
          fetchPriority="low"
        />
      </div>

      <div className={styles.contentContainer}>
        <Category {...sector} />
        <h3 className={styles.title}> {customerStory.title} </h3>
        <h4 className={styles.description}> {customerStory.description} </h4>
        <Button
          text={t('read_full_customer_story')}
          link={pageType === 'consulting' ? consultingSlug : managedServicesSlug}
        />
      </div>
    </div>
  )
}
