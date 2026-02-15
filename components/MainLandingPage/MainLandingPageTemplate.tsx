import {
  AwardPanels,
  BusinessAreasPanelAbout,
  CertificatePanels,
  Container,
  Cta,
  Head,
  KeyNumbersPanel,
  LandingPageHero,
  Layout,
  LogoCarousel,
  Quote,
  Title,
  TopLevelPanel,
} from 'components'
import Presentation from 'components/InvestorRelation/Presentation'
import {
  Card_customerstory_frontpage_featured,
  CustomerStory,
  Description,
  StatsCard,
} from 'components/MainLandingPage'
import Seo from 'components/Seo'
import SharedLandingPage from 'components/SharedLandingPage/SharedLandingPage'
import { Release } from 'lib/CisionTypes'
import type { LandingPageType, Navigation_V2 } from 'lib/types'
import usePageType from '@/hooks/usePageType'
import { useI18n } from '@/utils/i18n'

import MessagingPanelLanding from '../MessagingPanelLanding'

export interface Props {
  preview?: boolean
  loading?: boolean
  content: LandingPageType
  news: Release[]
  navigation: Navigation_V2
}

const styles = {
  descriptionContainer: ' mt-[300px] tab:mt-[620px] desktop:mt-[670px] mb-[32px]',
  topLevelPanelContainer: 'grid grid-cols-1  gap-[60px] tab:gap-[144px] tab:mt-[250px] mt-[60px]',

  localizationContainer:
    'grid grid-cols-1  gap-[60px] tab:gap-[144px] desktop:mt-[100px] tab:mt-[50px] mt-[30px]',

  esgPanelContainer:
    'mt-[60px] tab:mt-[144px] grid laptop:grid-cols-2 grid-cols-1  gap-[43px] place-items-center',
  ctaContainer: 'mt-[60px] tab:mt-[144px]',
  customerStoryContainer: 'mt-[60px] tab:mt-[90px] desktop:mt-[160px]',
  productsServicesContainer: 'mt-[144px]',
  customerStoriesTitle: 'max-tab:mobile_TitleSmall_Regular_new title_small_regular mb-[20px]',
  customerStoriesContainer:
    'grid grid-cols-1 laptop:grid-cols-3 mt-[32px] laptop:divide-x-[1px] laptop:divide-black gap-y-[32px] laptop:gap-y-0',
  customerStoryItem: 'justify-self-center laptop:justify-self-start px-0 laptop:px-[32px]',
  statsCardContainer: 'justify-self-center laptop:justify-self-end laptop:px-[32px]',
  selectedCustomersTitle: 'title_medium_bold text-center mt-[144px]',
  selectedCustomersContainer: 'grid grid-cols-4 mt-[52px] place-items-center gap-y-[90px]',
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
  knowMoreText: 'mt-[40px] tab:mt-[144px] mx-auto mb-[144px]',
  CardTeamZalaris: 'flex flex-col gap-y-[42px] desktop:w-1/2 w-full',
  presentationContainer:
    'w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] mt-[40px] tab:mt-[60px] desktop:mt-[160px]',
}
//
export default function MainLandingPageTemplate(props: Props) {
  const { preview, loading, content, navigation, news } = props
  const { isCorporate, isConsulting, isManagedServices } = usePageType()
  const { main, shared } = content || ({} as any)
  const { t } = useI18n()
  if (!main) {
    return null
  }
  const {
    hero,
    description,
    logoPanel,
    businessAreasPanelAbout,
    customerStories,
    distributionPanel,
    investorPresentation,
    bottomText,
    hasResourcesPanel,
    resourcesPanelLanding,
    hasKeyNumberPanel,
    hasMessagingPanel,
    messagingPanel,
    keyNumberPanel,
    hasAwardPanel,
    awardPanel,
    hasCertificatePanel,
    certificatePanel,
    hasQuotePanel,
    quote,
    ctaPanel,
  } = main

  const basePath = isManagedServices
    ? 'managed-services'
    : isConsulting
      ? 'consulting'
      : isCorporate
        ? ''
        : ''

  return (
    <>
      <Seo seo={content?.main?.seo} />
      <Head content={content} navigation={navigation} />

      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !content ? (
            <Title>Loading…</Title>
          ) : (
            <>
              <LandingPageHero {...hero} />

              <section className={styles.descriptionContainer}>
                <Description description={description} />
              </section>

              <section className="mt-[50px] tab:mt-[100px] desktop:mt-[200px]">
                {logoPanel?.clientLogo && (
                  <LogoCarousel
                    paragraph={logoPanel?.heading || ''}
                    logos={
                      logoPanel?.clientLogo
                        ?.filter((customer) => customer?.logo?.url)
                        ?.map((customer) => ({
                          id: customer?._id || '',
                          src: customer?.logo?.url || '',
                          alt: customer?.imageCustomersStory?.asset?.alt || 'Carousel Logo',
                        })) || []
                    }
                    button={logoPanel?.button}
                  />
                )}
              </section>

              <section className="mt-[20px] desktop:mt-[80px]">
                <BusinessAreasPanelAbout
                  heading={businessAreasPanelAbout.heading}
                  leftBox={businessAreasPanelAbout.leftBox}
                  rightBox={businessAreasPanelAbout.rightBox}
                />
              </section>

              <section className={styles.localizationContainer}>
                {distributionPanel.map((card, _i) => (
                  <TopLevelPanel key={_i} {...card} />
                ))}
              </section>

              <section className="mt-[60px] desktop:mt-[160px]">
                {hasKeyNumberPanel && keyNumberPanel && (
                  <KeyNumbersPanel keyNumbersPanel={keyNumberPanel} />
                )}
              </section>

              {hasMessagingPanel && messagingPanel && (
                <section className="mt-[60px] tab:mt-[100px] desktop:mt-[160px]">
                  <MessagingPanelLanding Item={messagingPanel} />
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

              <section className="mt-[60px] tab:mt-[90px] desktop:mt-[160px]">
                <SharedLandingPage shared={shared} page="corporate" news={news} />
              </section>

              {hasAwardPanel && awardPanel && (
                <section className="mt-[144px]">
                  <AwardPanels awardPanel={awardPanel} />
                </section>
              )}

              <section className={styles.presentationContainer}>
                <Presentation presentation={investorPresentation} />
              </section>

              {hasCertificatePanel && certificatePanel && (
                <section className="mt-[45px] tab:mt-[70px] desktop:mt-[160px]">
                  <CertificatePanels panel={certificatePanel} />
                </section>
              )}

              {hasQuotePanel && (
                <section className="mt-[45px] tab:mt-[60px] desktop:mt-[160px]">
                  <Quote {...quote} />
                </section>
              )}

              {ctaPanel && ctaPanel?.showCTA && <Cta {...ctaPanel} />}
            </>
          )}
        </Container>
      </Layout>
    </>
  )
}
