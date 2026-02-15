import { format } from 'date-fns'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useI18n } from '@/utils/i18n'

import Button from './Button'

const styles = {
  container:
    'flex flex-col gap-[15px] border-b-[1px] border-b-grey_2 py-[20px] desktop:py-[30px] group',
  dateContainer: 'text-light_blue_2',
  title: 'text-grey_2 body_2_semibold',
  shortDescription: 'body_1_regular',
}

type ListItem = {
  title: string
  date: Date
  intro: string
  slug: string
}

export default function ListItem(props: ListItem) {
  const { title, date, intro, slug } = props
  const pathname = usePathname()
  const isActive = pathname === slug
  const formattedDate = format(new Date(date), 'dd MMMM yyyy HH:mm')
  const { t } = useI18n()
  return (
    <Link className={styles.container} href={slug}>
      <h4 className={styles.dateContainer}>{formattedDate}</h4>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.shortDescription}>
        {intro.length > 200 ? `${intro.slice(0, 200)}...` : intro}
      </p>
      <Button text={t('read_more')} active={isActive} />
    </Link>
  )
}
