import {
  AwardPanels,
  Button,
  CampaignPanel,
  CertificatePanels,
  Container,
  Cta,
  Head,
  KeyNumbersPanel,
  KnowMoreText,
  LandingPageHero,
  Layout,
  ProductsServicesPanel,
  ResourcePanel,
  Title,
} from 'components'
import Card_customerstory_frontpage_featured from 'components/MainLandingPage/Card_customerstory_frontpage_featured'
import CustomerStory from 'components/MainLandingPage/CustomerStory'
import Description from 'components/MainLandingPage/Description'
import StatsCard from 'components/MainLandingPage/StatsCard'
import SanityImage from 'components/SanityImage'
import Seo from 'components/Seo'
import SharedLandingPage from 'components/SharedLandingPage/SharedLandingPage'
import { Release } from 'lib/CisionTypes'
import type { LandingPageType, Navigation_V2 } from 'lib/types'
import Image from 'next/image'
import Link from 'next/link'
import { useI18n } from '@/utils/i18n'

export interface Props {
  preview?: boolean
  loading?: boolean
  content: LandingPageType
  news: Release[]
  navigation: Navigation_V2
  pageType: string
}

const styles = {
  descriptionContainer: ' mt-[300px] tab:mt-[600px] desktop:mt-[680px] mb-[32px]',
  topLevelPanelContainer: 'grid grid-cols-1  gap-[60px] tab:gap-[144px] tab:mt-[194px] mt-[60px]',
  esgPanelContainer:
    'mt-[60px] tab:mt-[144px] grid laptop:grid-cols-2 grid-cols-1  gap-[43px] place-items-center',
  ctaContainer: 'mt-[60px] tab:mt-[144px]',
  customerStoryContainer: 'mt-[60px] tab:mt-[90px] desktop:mt-[160px]',
  productsServicesContainer: 'mt-[144px]',
  customerStoriesTitle: 'title_small_regular mb-[20px]',
  customerStoriesContainer:
    'grid grid-cols-1  desktop:grid-cols-3 place-items-center laptop:place-items-start gap-y-[60px] mt-[32px] desktop:divide-x-[1px] divide-black',
  customerStoryItem: 'desktop:px-[32px] px-[0px]',
  statsCardContainer: 'justify-self-center desktop:justify-self-end desktop:px-[32px] px-[0px]',
  selectedCustomersTitle:
    'max-tab:mobile_TitleMedium_Semibold max-laptop:tab_title_medium_bold title_medium_bold text-center ',
  selectedCustomersContainer:
    'grid desktop:grid-cols-4 laptop:grid-cols-3 grid-cols-2 tab:mt-[30px] desktop:mt-[52px] place-items-center desktop:gap-y-[90px] tab:gap-[25px] laptop:gap-y-[45px]',
  selectedCustomersButtonContainer:
    'w-full flex justify-center mt-[26px] laptop:mt-[40px] desktop:mt-[52px]',
  blogsContainer: 'mt-[144px]',
  blog: 'mt-[32px]',
  blogButtonContainer: 'w-full flex justify-center mt-[52px]',
  newsContainer: 'mt-[60px] tab:mt-[144px] mt-[144px]',
  newsItemContainer: 'grid desktop:grid-cols-3  grid-cols-1 gap-x-[32px] gap-y-[32px] mt-[32px]',
  newsButtonContainer: 'mt-[52px] w-full flex justify-center',
  quoteContainer: 'mt-[60px] tab:mt-[144px] max-w-[706px]   mx-auto ',
  sponsorshipsContainer:
    'flex flex-col-reverse desktop:flex-row tab:my-[144px] my-[60px] gap-x-[43px] gap-y-[43px]',
  knowMoreText: 'mt-[40px] tab:mt-[80px] desktop:mt-[144px] mx-auto mb-[60px] lab:mb-[160px]',
  CardTeamZalaris: 'flex flex-col gap-y-[42px] desktop:w-1/2 w-full',
  presentationContainer: 'w-screen absolute left-0',
  selectedCustomerLogo:
    'w-[200px] h-[100px] tab:w-[230px] tab:h-[120px] align-middle items-center flex justify-center p-2',
}
//
export default function ConsultingLandingPageTemplate(props: Props) {
  const { preview, loading, content, navigation, news, pageType } = props
  const { consulting, shared } = content || ({} as any)
  const { t } = useI18n()
  if (!consulting) {
    return null
  }
  const {
    hero,
    description,
    bottomText,
    customerStories,
    selectedCustomers,
    hasKeyNumberPanel,
    keyNumberPanel,
    productsServicesPanel,
    hasResourcesPanel,
    resourcesPanelLanding,
    hasReviewBannerRavenPanel,
    reviewBannerRavenPanel,
    hasAwardPanel,
    awardPanel,
    hasCertificatePanel,
    certificatePanel,
    campaignPanel,
    ctaPanel,
  } = consulting
  return (
    <>
      <Seo seo={content?.consulting?.seo} />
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
                  buttonLink="/consulting/sap-hcm-solutions"
                />
              </section>

              <section className="mt-[60px] tab:mt-[90px] desktop:mt-[200px]">
                {hasKeyNumberPanel && keyNumberPanel && (
                  <KeyNumbersPanel keyNumbersPanel={keyNumberPanel} />
                )}
              </section>

              {productsServicesPanel && (
                <section className="mt-[60px] tab:mt-[100px] desktop:mt-[160px]">
                  <ProductsServicesPanel productServicesPanel={productsServicesPanel} />
                </section>
              )}

              {campaignPanel && (
                <div className="tab:mt[90px] relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] mt-[60px] w-screen bg-background_light_blue pb-[40px] pt-[40px] desktop:mt-[160px] desktop:pb-[100px] desktop:pt-[100px]">
                  <section className="mx-auto max-w-[1511px] px-[20px] tab:px-[50px] desktop:px-[100px]">
                    <div>
                      <CampaignPanel cards={campaignPanel?.cards || []} />
                    </div>
                  </section>
                </div>
              )}

              <section id="customerStories" className={styles.customerStoryContainer}>
                <h2 className={styles.customerStoriesTitle}>{t('customer_success_spotlight')}</h2>
                <Card_customerstory_frontpage_featured
                  client={customerStories.featured}
                  pageType={pageType}
                />
                <div className={styles.customerStoriesContainer}>
                  {customerStories.items.map((item, _) => (
                    <div className={styles.customerStoryItem} key={_}>
                      <CustomerStory client={item} pageType={pageType} />
                    </div>
                  ))}
                  <div className={styles.statsCardContainer}>
                    <StatsCard />
                  </div>
                </div>
              </section>

              <section
                id="selectedCustomers"
                className="mt-[60px] tab:mt-[90px] desktop:mt-[160px]"
              >
                <h3 className={styles.selectedCustomersTitle}>
                  {t('trusted_by_hundreds_of_organisations_globally')}
                </h3>
                <div className={styles.selectedCustomersContainer}>
                  {selectedCustomers.map((customer, _) => (
                    <div className={styles.selectedCustomerLogo} key={_}>
                      <SanityImage {...customer.logo.asset} alt={customer.logo.alt} />
                    </div>
                  ))}
                </div>
                <div className={styles.selectedCustomersButtonContainer}>
                  <Button
                    text={t('view_more_customers')}
                    link="/consulting/customers/our-customers"
                    variant="secondary"
                  />
                </div>
              </section>

              {hasResourcesPanel && resourcesPanelLanding && (
                <section className="mt-[60px] tab:mt-[80px] desktop:mt-[160px]">
                  <ResourcePanel resourcePanel={resourcesPanelLanding} basePath={'consulting'} />
                </section>
              )}

              {hasReviewBannerRavenPanel && reviewBannerRavenPanel && (
                <section className="mt-[60px] tab:mt-[80px] desktop:mt-[160px]">
                  <Link href={reviewBannerRavenPanel.link} target="_blank">
                    <Image
                      src={reviewBannerRavenPanel.image}
                      width={1062}
                      height={196}
                      alt={reviewBannerRavenPanel.alt || 'Review Banner Image'}
                      className="mx-auto"
                    />
                  </Link>
                </section>
              )}

              <section className="mt-[60px] tab:mt-[80px] desktop:mt-[160px]">
                <SharedLandingPage shared={shared} page="corporate" news={news} />
              </section>

              {hasAwardPanel && awardPanel && (
                <section className="mt-[160px]">
                  <AwardPanels awardPanel={awardPanel} />
                </section>
              )}

              {hasCertificatePanel && certificatePanel && (
                <section className="mt-[60px] tab:mt-[80px] desktop:mt-[160px]">
                  <CertificatePanels panel={certificatePanel} />
                </section>
              )}
              <section className={styles.knowMoreText}>{<KnowMoreText {...bottomText} />}</section>

              {ctaPanel && ctaPanel?.showCTA && <Cta {...ctaPanel} />}
            </>
          )}
        </Container>
      </Layout>
    </>
  )
}
