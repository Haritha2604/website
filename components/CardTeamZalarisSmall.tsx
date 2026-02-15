import { Sponsor } from 'lib/types'
import Image from 'next/image'
import { useI18n } from '@/utils/i18n'

import Button from './Button'

const styles = {
  container:
    'flex desktop:gap-[24px] large:gap-[43px] bg-background_light_blue desktop:flex-row flex-col rounded-r-[10px]',
  contentContainer: 'py-[23px] pr-[23px] pl-[8px] tab:pl-[23px] desktop:pl-[0px] ',
  title: 'main_text_big_semibold large:title_small_bold',
  description: 'main_text_medium large:main_text_big_regular mt-[16px] mb-[21px] line-clamp-3',
  image:
    'h-[281px] w-full desktop:max-w-[232px] object-cover desktop:min-w-[220px] object-cover max-desktop:rounded-t-[10px] desktop:rounded-l-[10px]',
}

export default function CardTeamZalarisSmall({
  name,
  title,
  description,
  imageUrl,
  imageAlt,
}: Sponsor) {
  const { t } = useI18n()
  return (
    <div className={styles.container}>
      <Image
        className={styles.image}
        src={imageUrl}
        alt={imageAlt || 'Sponsor Image'}
        width={232}
        height={281}
      />
      <div className={styles.contentContainer}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <Button text={`${t('read_more_about')} ${name}`} link="sponsorships" />
      </div>
    </div>
  )
}
