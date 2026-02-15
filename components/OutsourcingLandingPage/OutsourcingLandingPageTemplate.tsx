import {
  AwardPanels,
  Container,
  Cta,
  Head,
  KeyNumbersPanel,
  KnowMoreText,
  LandingPageHero,
  Layout,
  LogoCarousel,
  ProductsServicesPanel,
  ResourcePanel,
  Title,
} from 'components'
import Card_customerstory_frontpage_featured from 'components/MainLandingPage/Card_customerstory_frontpage_featured'
import CustomerStory from 'components/MainLandingPage/CustomerStory'
import Description from 'components/MainLandingPage/Description'
import StatsCard from 'components/MainLandingPage/StatsCard'
import Seo from 'components/Seo'
import SharedLandingPage from 'components/SharedLandingPage/SharedLandingPage'
import { Release } from 'lib/CisionTypes'
import type { LandingPageType, Navigation_V2 } from 'lib/types'
import Image from 'next/image'
import Link from 'next/link'
import { useI18n } from '@/utils/i18n'

import { BannerCta } from '../Cta'

export interface Props {
  preview?: boolean
  loading?: boolean
  content: LandingPageType
  news: Release[]
  navigation: Navigation_V2
}

const styles = {
  descriptionContainer: '  mt-[300px] tab:mt-[600px] desktop:mt-[680px] mb-[32px]',
  topLevelPanelContainer: 'grid grid-cols-1  gap-[60px] tab:gap-[144px] tab:mt-[194px] mt-[60px]',
  esgPanelContainer:
    'mt-[60px] tab:mt-[144px] grid laptop:grid-cols-2 grid-cols-1  gap-[43px] place-items-center',
  ctaContainer: 'mt-[40px] tab:mt-[80px] desktop:mt-[160px]',
  customerStoryContainer: 'mt-[40px] tab:mt-[80px] desktop:mt-[160px]',
  productsServicesContainer: 'mt-[144px]',
  customerStoriesTitle:
    'max-tab:mobile_TitleSmall_Regular title_small_regular mb-[14px] tab:mb-[20px]',
  customerStoriesContainer:
    'grid grid-cols-1  desktop:grid-cols-3 place-items-center laptop:place-items-start gap-y-[60px] mt-[32px] desktop:divide-x-[1px] divide-black',
  customerStoryItem: 'desktop:px-[32px] px-[0px]',
  statsCardContainer: 'justify-self-center desktop:justify-self-end desktop:px-[32px] px-[0px]',
  selectedCustomersTitle: 'title_medium_bold text-center mt-[144px]',
  selectedCustomersContainer:
    'grid desktop:grid-cols-4 laptop:grid-cols-3 tab:grid-cols-2 grid-cols-1 mt-[52px] place-items-center desktop:gap-y-[90px] gap-y-[45px]',
  selectedCustomersButtonContainer: 'w-full flex justify-center mt-[52px]',
  blogsContainer: 'mt-[144px]',
  blog: 'mt-[32px]',
  blogButtonContainer: 'w-full flex justify-center mt-[52px]',
  newsContainer: 'mt-[60px] tab:mt-[144px] mt-[144px]',
  newsItemContainer: 'grid desktop:grid-cols-3  grid-cols-1 gap-x-[32px] gap-y-[32px] mt-[32px]',
  newsButtonContainer: 'mt-[52px] w-full flex justify-center',
  quoteContainer: 'mt-[60px] tab:mt-[144px] max-w-[706px]   mx-auto ',
  sponsorshipsContainer:
    'flex flex-col-reverse desktop:flex-row tab:my-[144px] my-[60px] gap-x-[43px] gap-y-[43px]',
  knowMoreText: 'mt-[50px] tab:mt-[80px] desktop:mt-[160px] mx-auto ',
  CardTeamZalaris: 'flex flex-col gap-y-[42px] desktop:w-1/2 w-full',
  presentationContainer: 'w-screen absolute left-0',
  selectedCustomerLogo: 'w-[230px] h-[120px] align-middle items-center flex',
}

interface OutsourcingLandingPageTemplateProps {
  content: LandingPageType
  navigation: Navigation_V2
  news: Release[]
  preview?: boolean
  loading?: boolean
  pageType: string
}
//
export default function OutsourcingLandingPageTemplate(props: OutsourcingLandingPageTemplateProps) {
  const { preview, loading, content, navigation, news, pageType } = props
  const { outsourcing, shared } = content || ({} as any)
  const { t } = useI18n()
  if (!outsourcing) {
    return null
  }
  const {
    hero,
    description,
    bottomText,
    customerStories,
    logoPanel,
    productsServicesPanel,
    hasKeyNumberPanel,
    keyNumberPanel,
    peopleHubPanel,
    hasResourcesPanel,
    resourcesPanelLanding,
    hasReviewBannerRavenPanel,
    reviewBannerRavenPanel,
    hasAwardPanel,
    awardPanel,
    ctaPanel,
  } = outsourcing
  return (
    <>
      <Seo seo={content?.outsourcing?.seo} />
      <Head content={content} navigation={navigation} />

      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !content ? (
            <Title>Loading…</Title>
          ) : (
            <>
              <LandingPageHero {...hero} />

              <section className={styles.descriptionContainer}>
                <Description
                  description={description}
                  buttonText={t('learn_more_about_our_solutions')}
                  buttonLink="/managed-services/hr_&_payroll_solutions"
                />
              </section>

              <section className="mt-[50px] tab:mt-[80px] desktop:mt-[160px]">
                <LogoCarousel
                  paragraph={logoPanel?.heading || ''}
                  logos={logoPanel.clientLogo.map((customer) => ({
                    id: customer?._id,
                    src: customer?.logo?.url,
                    alt: customer?.imageCustomersStory?.asset?.alt || 'Carousel Logo',
                  }))}
                  button={logoPanel?.button}
                />
              </section>

              {productsServicesPanel && (
                <section className="mt-[20px] tab:mt-[40px] desktop:mt-[80px]">
                  <ProductsServicesPanel productServicesPanel={productsServicesPanel} />
                </section>
              )}

              {peopleHubPanel && (
                <section className={styles.ctaContainer}>
                  <BannerCta {...peopleHubPanel?.bannerCta} />
                </section>
              )}

              <section id="customerStories" className={styles.customerStoryContainer}>
                <h2 className={styles.customerStoriesTitle}>{t('customer_success_spotlight')}</h2>
                <Card_customerstory_frontpage_featured
                  client={customerStories.featured}
                  pageType="managed-services"
                />
                <div className={styles.customerStoriesContainer}>
                  {customerStories.items.map((item, _) => (
                    <div className={styles.customerStoryItem} key={_}>
                      <CustomerStory client={item} pageType="managed-services" />
                    </div>
                  ))}
                  <div className={styles.statsCardContainer}>
                    <StatsCard />
                  </div>
                </div>
              </section>

              <section className="mt-[60px] tab:mt-[80px] desktop:mt-[160px]">
                {hasKeyNumberPanel && keyNumberPanel && (
                  <KeyNumbersPanel keyNumbersPanel={keyNumberPanel} />
                )}
              </section>

              {hasResourcesPanel && resourcesPanelLanding && (
                <section className="mt-[50px] tab:mt-[80px] desktop:mt-[160px]">
                  <ResourcePanel
                    resourcePanel={resourcesPanelLanding}
                    basePath={'managed-services'}
                  />
                </section>
              )}

              {hasReviewBannerRavenPanel && (
                <section className="mt-[50px] tab:mt-[80px] desktop:mt-[160px]">
                  <Link href={reviewBannerRavenPanel?.link || ''} target="_blank">
                    <Image
                      src={reviewBannerRavenPanel?.image || ''}
                      width={1062}
                      height={196}
                      alt={reviewBannerRavenPanel?.alt || 'Raven banner'}
                      className="mx-auto"
                    />
                  </Link>
                </section>
              )}

              <section className="mt-[50px] tab:mt-[80px] desktop:mt-[160px]">
                <SharedLandingPage shared={shared} page="product" news={news} />
              </section>

              {hasAwardPanel && awardPanel && (
                <section className="mt-[160px]">
                  <AwardPanels awardPanel={awardPanel} />
                </section>
              )}
              <section className={styles.knowMoreText}>
                <KnowMoreText {...bottomText} />
              </section>

              {ctaPanel && ctaPanel?.showCTA && <Cta {...ctaPanel} />}
            </>
          )}
        </Container>
      </Layout>
    </>
  )
}
