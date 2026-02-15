import { Button } from 'components'
import { useI18n } from '@/utils/i18n'

const statsStyles = {
  title: 'main_text_big_semibold',
  row: 'flex gap-[32px] mb-[36px] mt-[21px]',
  number: 'title text-dark_blue',
  sector: 'body_1_regular max-mobile:text-[16px]',
}

export default function StatsCard() {
  const { t } = useI18n()
  return (
    <div className="flex h-[200px] flex-col text-left desktop:h-[255px]">
      <h3 className={statsStyles.title}>{t('customer_stories_from_all_sectors')}</h3>
      <div className={statsStyles.row}>
        <Stat number={48} sector={t('customer_stories')} />
        <Stat number={9} sector={t('business_sectors')} />
      </div>
      <div className="mt-auto">
        <Button
          text={t('read_all_customer_stories')}
          link={'managed-services/customers/customer-stories'}
        />
      </div>
    </div>
  )
}

function Stat({ number, sector }: { number: number; sector: string }) {
  return (
    <div className="text-center">
      <strong className={statsStyles.number}>{number}</strong>
      <h5 className={statsStyles.sector}>{sector}</h5>
    </div>
  )
}
