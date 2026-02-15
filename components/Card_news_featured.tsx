import { Button } from 'components'
import { format } from 'date-fns'
import { Release } from 'lib/CisionTypes'
import Image from 'next/image'
import buildUrl from 'utils/buildUrl'
import { useI18n } from '@/utils/i18n'

const styles = {
  container: 'flex  desktop:flex-row flex-col ',
  contentContainer:
    'pt-[22px] tab:pt-[27px] desktop:py-[27px] desktop:w-[52%] w-[100%] desktop:px-[40px] desktop:border-dark_blue desktop:border-y-[1px] desktop:border-r-[1px] rounded-r-[10px]',
  label: 'buttons_medium text-dark_blue',
  title:
    'max-tab:mobile_main_textLarge_semibold max-desktop:main_text_big_semibold title_medium_bold desktop:mb-[50px] mb-[10px] tab:mb-[20px] desktop:mt-[38px] mt-[10px] tab:mt-[19px]',
  image:
    'desktop:w-[48%] w-[100%] h-auto object-cover max-desktop:rounded-[10px] desktop:rounded-l-[10px] ',
  news: 'flex gap-[5px]',
}
export default function Card_news_featured(props: Release) {
  const { Title, Images, EncryptedId, PublishDate } = props
  const publishDate = new Date(PublishDate)
  const { t, locale } = useI18n()
  const dateFormat = locale && locale.startsWith('de') ? 'd LLLL, yyyy' : 'LLLL d, yyyy'
  return (
    <div className={styles.container}>
      <Image
        src={Images?.[0]?.UrlTo800x800ArResized}
        className={styles.image}
        width="0"
        height="0"
        sizes="100vw"
        alt=""
      />
      <div className={styles.contentContainer}>
        <div className={styles.news}>
          <h2 className={styles.label}>{t('news')} </h2>
          <time className={styles.label} dateTime={publishDate.toISOString()}>
            {format(publishDate, dateFormat).toUpperCase()}
          </time>
        </div>
        <h3 className={styles.title}>{Title}</h3>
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
