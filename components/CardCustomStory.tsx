import { Client } from 'lib/types'
import Image from 'next/image'
import { useI18n } from '@/utils/i18n'

import Button from './Button'
import Category from './Category'
import { DateComponent } from './Date'

const styles = {
  category: 'mt-[20px] mb-[16px] ',
  description:
    'max-tab:mobile_main_text_big_regular max-desktop:tab_main_text_big_regular main_text_big_regular line-clamp-2',
  date: 'max-tab:mobile_main_text_medium_regular max-desktop:tab_main_text_medium_regular main_text_medium_regular my-[16px]',
  image: 'w-full desktop:h-[171px] h-auto object-cover rounded-[10px]',
}

interface CardCustomStoryProps {
  client: Client
  pageType: string
}

const truncateText = (text: string, wordLimit: number) => {
  const words = text?.split(' ')
  if (words?.length <= wordLimit) return text
  return words?.slice(0, wordLimit).join(' ') + '...'
}

export default function CardCustomStory(props: CardCustomStoryProps) {
  const { client, pageType } = props
  const { t } = useI18n()
  if (!client) return null
  const { customerStory, date, sector, managedServicesSlug, consultingSlug } = client

  // Handle case where customerStory or heroImage is null/undefined
  const imageUrl = customerStory?.heroImage?.url
  const imageAlt = customerStory?.heroImage?.alt || 'Customer Story Image'

  return (
    <div>
      {imageUrl ? (
        <Image
          src={imageUrl}
          className={styles.image}
          alt={imageAlt}
          width={277}
          height={177}
          sizes="100vw"
        />
      ) : (
        <div className={`${styles.image} flex items-center justify-center bg-gray-200`}>
          <span className="text-sm text-gray-500">{t('no_image_available')}</span>
        </div>
      )}
      <div className={styles.category}>
        <Category {...sector} />
      </div>
      <h3 className={styles.description}> {truncateText(customerStory?.description, 8)}</h3>
      <div className={styles.date}>
        <DateComponent dateString={date} />
      </div>

      <Button
        text={t('read_full_customer_story')}
        link={pageType === 'consulting' ? consultingSlug : managedServicesSlug}
      />
    </div>
  )
}
