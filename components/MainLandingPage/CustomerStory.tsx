import { Button } from 'components'
import { Client } from 'lib/types'
import Image from 'next/image'
import { useI18n } from '@/utils/i18n'

const styles = {
  logo: 'desktop:h-[76px] w-full h-[80px] mb-[0px] mb-[17px] w-full flex desktop:justify-start justify-center',
}
interface CustomerStoryProps {
  client: Client
  pageType: string
}

export default function CustomerStory(props: CustomerStoryProps) {
  const { client, pageType } = props
  const { logo, imageCustomersStory, customerStory, managedServicesSlug, consultingSlug } = client
  const { t } = useI18n()
  return (
    <div className="flex h-full max-w-[322px] flex-col text-left desktop:h-[255px]">
      <div className={styles.logo}>
        <Image
          className="h-[77px] w-[180px]"
          src={imageCustomersStory.url}
          width={180}
          height={77}
          alt={imageCustomersStory.alt || 'Customer Story Image'}
        />
      </div>
      <p className="mb-[11px]">{customerStory?.description}</p>
      <div className="mt-auto">
        <Button
          text={t('read_full_customer_story')}
          link={pageType === 'consulting' ? consultingSlug : managedServicesSlug}
        />
      </div>
    </div>
  )
}
