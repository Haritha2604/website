import {
  Button,
  Card_news_featured,
  Card_news_small,
  CardTeamZalarisSmall,
  Quote,
} from 'components'
import { CareerCta } from 'components/Cta'
import { Release } from 'lib/CisionTypes'
import { LandingPageType, LandingPageVisibility } from 'lib/types'
import usePageType from '@/hooks/usePageType'
import { useI18n } from '@/utils/i18n'

const styles = {
  descriptionContainer: 'mt-[680px] w-[588px] mb-[32px]',
  newsContainer: 'mt-[60px] tab:mt-[90px] desktop:mt-[160px]',
  newsItemContainer: 'grid desktop:grid-cols-3 grid-cols-1 gap-x-[32px] gap-y-[32px] mt-[32px]',
  newsButtonContainer: 'mt-[52px] w-full flex justify-center',
  quoteContainer: 'mt-[60px] tab:mt-[90px] desktop:mt-[160px] max-w-[1114px] mx-auto ',
  sponsorshipsContainer:
    'flex flex-col desktop:flex-row mt-[60px] desktop:mt-[160px] gap-x-[43px] gap-y-[43px]',
}

interface SharedLandingPageProps {
  shared?: LandingPageType['shared'] | null
  page: 'product' | 'corporate'
  news: Release[]
}

const SharedLandingPage: React.FC<SharedLandingPageProps> = ({ shared, news }) => {
  // ✅ Hooks must be called unconditionally at the top level
  const { t } = useI18n()
  const { isCorporate, isConsulting, isManagedServices } = usePageType()

  // Safe early return AFTER hooks
  if (!shared) return null

  const { quote, sponsorshipsPanel, newsVisibility } = shared

  const newsWithImages = news?.filter((item) => item.Images && item.Images.length > 0) || []

  const featured = newsWithImages.length > 0 ? newsWithImages[0] : null
  const smallNewsItems = newsWithImages.length > 1 ? newsWithImages.slice(1, 4) : []

  function getVisibility(visibility?: LandingPageVisibility) {
    if (!visibility) return false
    if (isCorporate) return visibility.mainLandingPage
    if (isConsulting) return visibility.consultingLandingPage
    if (isManagedServices) return visibility.outsourcingLandingPage
    return false
  }

  return (
    <div>
      {getVisibility(newsVisibility?.visibility) && featured && smallNewsItems && (
        <section id="news" className={styles.newsContainer}>
          {featured && <Card_news_featured {...featured} />}
          <div className={styles.newsItemContainer}>
            {smallNewsItems.map((newsItem, index) => (
              <Card_news_small {...newsItem} key={index} />
            ))}
          </div>
          <div className={styles.newsButtonContainer}>
            <Button text={t('all_news')} link="news" variant="primary" />
          </div>
        </section>
      )}

      {getVisibility(quote?.visibility) && quote && (
        <section className={styles.quoteContainer}>
          <Quote {...quote} />
        </section>
      )}

      {getVisibility(sponsorshipsPanel?.visibility) && sponsorshipsPanel && (
        <section className={styles.sponsorshipsContainer}>
          {sponsorshipsPanel?.careerPanel && <CareerCta {...sponsorshipsPanel.careerPanel} />}
          <div className="flex h-full w-full flex-col gap-y-[43px] desktop:w-1/2">
            {(sponsorshipsPanel?.sponsors || []).map((sponsor, index) => (
              <CardTeamZalarisSmall key={index} {...sponsor} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default SharedLandingPage
