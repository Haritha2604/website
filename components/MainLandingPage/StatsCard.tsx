import { Button } from 'components'
import { useI18n } from '@/utils/i18n'

const styles = {
  title: 'main_text_big_semibold',
  statsContainer: 'flex gap-[32px] mb-[36px] mt-[21px]',
  number: 'title text-dark_blue',
  sector: 'body_1_regular max-mobile:text-[16px]',
}

export default function StatsCard() {
  const { t } = useI18n()
  return (
    <div className="flex h-[200px] flex-col text-left desktop:h-[255px]">
      <h3 className={styles.title}>{t('customer_stories_from_all_sectors')}</h3>
      <div className={styles.statsContainer}>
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

const Stat = (props: { number: number; sector: string }) => {
  return (
    <div className="text-center">
      <strong className={styles.number}> {props.number} </strong>
      <h5 className={styles.sector}> {props.sector} </h5>
    </div>
  )
}
