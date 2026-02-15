import { Button } from 'components'
import { format } from 'date-fns'
import { Release } from 'lib/CisionTypes'
import Image from 'next/image'
import buildUrl from 'utils/buildUrl'
import { useI18n } from '@/utils/i18n'

const styles = {
  container: 'flex flex-col',
  label: 'text-dark_blue mt-[20px]',
  title:
    'main_text_big_semibold max-tab:mobile_main_textLarge_semibold mt-[10px] tab:mt-[20px] mb-[10px] tab:mb-[20px] desktop:line-clamp-10',
  image: 'w-full desktop:min-h-[255px] h-auto object-cover rounded-[10px]',
  news: 'flex gap-[5px]',
  button: 'h-full flex flex-col justify-end',
}

export default function Card_news_small(props: Release) {
  const { Title, Images, PublishDate, EncryptedId } = props
  const { t } = useI18n()
  const publishDate = new Date(PublishDate)

  return (
    <div className={styles.container}>
      <Image
        src={Images?.[0]?.UrlTo800x800ArResized}
        className={styles.image}
        width="360"
        height="255"
        sizes="100vw"
        alt={Title || 'News image'}
        loading="lazy"
        fetchPriority="low"
      />
      <div className={styles.news}>
        <h3 className={styles.label}>{t('news')}</h3>
        <time className={styles.label} dateTime={publishDate.toISOString()}>
          {format(publishDate, 'LLLL d, yyyy').toUpperCase()}
        </time>
      </div>
      <h4 className={styles.title}>{Title}</h4>
      <div className={styles.button}>
        <Button
          text={t('read_more')}
          link={buildUrl({
            page: 'newsDetail',
            params: { title: Title, encryptedId: EncryptedId },
          })}
        />
      </div>
    </div>
  )
}
