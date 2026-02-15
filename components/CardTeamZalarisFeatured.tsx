import Image from 'next/image'
import { useI18n } from '@/utils/i18n'

import Button from './Button'

const styles = {
  container: '',
  contentContainer: 'text-white py-[43px] px-[46px] bg-dark_blue',
  heading: 'title_medium_bold text-white',
  description: 'ingress text-white mt-[16px] mb-[34px]',
}

export default function CardTeamZalarisFeatured() {
  const { t } = useI18n()
  return (
    <div className={styles.container}>
      <Image src="/images/placeholder.jpg" alt="CardTeamZalarisFeatured" width={634} height={303} />
      <div className={styles.contentContainer}>
        <h3 className={styles.heading}>{t('join_our_team')}</h3>
        <p className={styles.description}>
          {t('help_us_revolutionize_how_companies_manage_their_workforce_across_the_world')}
        </p>
        <Button text={t('open_position')} variant="primary" />
      </div>
    </div>
  )
}
