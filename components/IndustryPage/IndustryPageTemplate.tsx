import {
  BenefitsPanelIndustry,
  Container,
  Cta,
  Head,
  HeroObjectProducts,
  IndustryStroyPanel,
  Layout,
  LogoCarousel,
  MessagingPanelLanding,
  Quote,
  ResourcePanel,
  TalentDevelopmentPanel,
} from 'components'
import type { industryPageTypes, Navigation_V2, SharedTemplateProps } from 'lib/types'
import usePageType from '@/hooks/usePageType'

import Seo from '../Seo'

const styles = {
  marginTop: 'mt-[64px] desktop:mt-[144px]',
}

export interface IndustryPageTemplateProps extends SharedTemplateProps {
  page: industryPageTypes
  navigation: Navigation_V2
  preview?: boolean
  loading?: boolean
}

export default function IndustryPageTemplate(props: IndustryPageTemplateProps) {
  const { preview, loading, page, navigation } = props
  const {
    ctaPanel,
    hasMessagingPanel,
    messagingPanel,
    hasLogoCarouselPanel,
    logoPanel,
    hasHeroPanel,
    heroObject,
    hasBenefitsPanelIndustryPage,
    benefitsPanelIndustryPanel,
    hasProductPanelCompressed,
    talentDevelopmentPanel,
    hasIndustryStoryPanel,
    industryStoryPanel,
    hasResourcesPanel,
    resourcesPanelLanding,
    hasQuotePanel,
    quote,
  } = page

  const { isConsulting, isManagedServices } = usePageType()

  const basePath = isManagedServices ? 'managed-services' : isConsulting ? 'consulting' : ''

  return (
    <>
      <Seo seo={page.seo} />
      <Head content={page} navigation={navigation} />
      <Layout preview={preview} loading={loading} navigation={navigation} slug={page.slug}>
        <Container>
          {preview && !page ? (
            <h4>Loading…</h4>
          ) : (
            <>
              {hasHeroPanel && (
                <section
                  className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] -mt-[140px] w-screen bg-[#F3FBFF] pb-[40px] pt-[80px] tab:pb-[60px] desktop:pb-[80px]"
                  data-sanity={page._id ? `hero-${page._id}` : undefined}
                >
                  <div className="mx-auto max-w-[1511px] px-[20px] tab:px-[50px] desktop:px-[100px]">
                    <HeroObjectProducts data={heroObject} name={page.name} />
                  </div>
                </section>
              )}

              {hasLogoCarouselPanel && (
                <section
                  className={styles.marginTop}
                  data-sanity={page._id ? `logo-carousel-${page._id}` : undefined}
                >
                  <LogoCarousel
                    paragraph={logoPanel?.heading || ''}
                    logos={logoPanel?.clientLogo?.map((customer) => ({
                      id: customer?._id,
                      src: customer?.logo?.url,
                      alt: customer?.imageCustomersStory?.asset?.alt || 'Carousel Logo',
                    }))}
                    button={logoPanel?.button}
                  />
                </section>
              )}

              {hasMessagingPanel && messagingPanel && (
                <section
                  className="mt-[50px] tab:mt-[100px] desktop:mt-[200px]"
                  data-sanity={page._id ? `messaging-panel-${page._id}` : undefined}
                >
                  <MessagingPanelLanding Item={messagingPanel} />
                </section>
              )}

              {hasBenefitsPanelIndustryPage && (
                <section
                  className="mt-[50px] tab:mt-[80px] desktop:mt-[160px]"
                  data-sanity={page._id ? `benefits-panel-${page._id}` : undefined}
                >
                  <BenefitsPanelIndustry benefitsPanelIndustryPanel={benefitsPanelIndustryPanel} />
                </section>
              )}

              {hasProductPanelCompressed && talentDevelopmentPanel && (
                <section
                  className="mt-[50px] tab:mt-[80px] desktop:mt-[160px]"
                  data-sanity={page._id ? `talent-development-${page._id}` : undefined}
                >
                  <TalentDevelopmentPanel
                    data={talentDevelopmentPanel}
                    pageSlug={page.slug}
                    pageType="who-we-serve"
                  />
                </section>
              )}

              {hasIndustryStoryPanel && industryStoryPanel && (
                <section
                  className={'mt-[50px] tab:mt-[80px] desktop:mt-[160px]'}
                  data-sanity={page._id ? `industry-story-${page._id}` : undefined}
                >
                  {industryStoryPanel.map((card, _i) => (
                    <IndustryStroyPanel key={_i} {...card} index={_i} />
                  ))}
                </section>
              )}

              {hasResourcesPanel && resourcesPanelLanding && (
                <section className="mt-[20px] tab:mt-[30px] desktop:mt-[60px]">
                  <ResourcePanel
                    resourcePanel={resourcesPanelLanding}
                    basePath={'managed-services'}
                    page="who-we-serve"
                  />
                </section>
              )}

              {hasQuotePanel && (
                <section className="mt-[20px] tab:mt-[30px] desktop:mt-[60px]">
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
