import {
  AlternativeOverview,
  BenefitsPanel,
  BenefitsSidePanel,
  CampaignPanel,
  CardCustomerStories,
  Container,
  Cta,
  CustomerQuotePanel,
  FaqSection,
  GlobalPanel,
  GlobalSmbPanel,
  Head,
  HeroObjectProducts,
  HowWeWork,
  KeyFigurePanel,
  Layout,
  LogoCarousel,
  MainOverViewPanel,
  MessagingPanel,
  ModulePanel,
  RelatedContentPanel,
  RelatedServiceSolution,
  SapPartnerPanel,
  SidebarLayout,
  SpecialIntegrationPanel,
  TalentDevelopmentPanel,
} from 'components'
import type { CategoryTemplatePropsV2 } from 'lib/types'
import Image from 'next/image'
import Link from 'next/link'
import usePageType from '@/hooks/usePageType'

import Seo from '../Seo'
import ProductPanel from './ProductPanel'

const styles = {
  sectionsContainer: 'space-y-[64px] desktop:space-y-[144px]',
  marginTop: 'mt-[64px] desktop:mt-[144px]',
}

export default function CategoryPageTemplate(props: CategoryTemplatePropsV2) {
  const { preview, loading, page, navigation } = props
  const { ctaPanel, mainOverViewPanel, benefitsPanel, seo } = page

  page?.productPanel?.productGroups?.forEach((product) => {
    if (product) {
      ;(product as any).navigationType = 'internal'
    }
  })

  const { isConsulting, isManagedServices } = usePageType()

  const basePath = isManagedServices ? 'managed-services' : isConsulting ? 'consulting' : ''

  const variation = isConsulting ? 'consulting' : isManagedServices ? 'managed-services' : null

  return (
    <>
      <Seo seo={seo} />
      <Head content={page} navigation={navigation} />
      <Layout
        preview={preview}
        loading={loading}
        navigation={navigation}
        groups={page.productGroups}
        slug={page.slug}
      >
        <Container>
          {preview && !page ? (
            <h4>Loading…</h4>
          ) : (
            <>
              {page?.hasHeroPanel && (
                <section>
                  <HeroObjectProducts data={page.heroObject} svg={page.svgName} name={page.name} />
                </section>
              )}

              {page.hasLogoCarouselPanel && (
                <section className={styles.marginTop}>
                  <LogoCarousel
                    paragraph={page?.logoPanel?.heading || ''}
                    logos={page?.logoPanel?.clientLogo?.map((customer) => ({
                      id: customer?._id,
                      src: customer?.logo?.url,
                      alt: customer?.imageCustomersStory?.asset?.alt || 'Carousel Logo',
                    }))}
                    button={page?.logoPanel?.button}
                  />
                </section>
              )}
              <div className={styles.marginTop}>
                <SidebarLayout
                  menu={
                    page.hasProductsPanel
                      ? page?.productPanel?.productGroups?.map((product) => ({
                          text: product?.name,
                          slug: '#' + product?.slug,
                          navigationType: 'internal',
                        }))
                      : page?.modulePanel?.modules?.map((module, idx) => ({
                          text: module.title,
                          slug: '#module-' + idx,
                          navigationType: 'internal',
                        }))
                  }
                  title={page.name}
                  variation={variation}
                  hasSidebar={page.hasProductsPanel || page.hasModulePanel}
                >
                  <div className={styles.sectionsContainer}>
                    {/* SMART PANEL RENDERING - Uses panelOrder when available, falls back to fixed order */}
                    {(() => {
                      const renderPanel = (panelType: string) => {
                        switch (panelType) {
                          case 'mainOverviewPanelV1':
                            return page.hasMainOverviewPanelVersionOne ? (
                              <MainOverViewPanel {...mainOverViewPanel} />
                            ) : null
                          case 'mainOverviewPanelV2':
                            return page.hasMainOverviewPanelVersionTwo ? (
                              <AlternativeOverview content={page.alternativeOverview} />
                            ) : null
                          case 'benefitsPanel':
                            return page.hasBenefitsPanel ? (
                              <BenefitsPanel benefitsPanel={benefitsPanel} />
                            ) : null
                          case 'keyFigurePanel':
                            return page.hasKeyFigurePanel ? (
                              <section
                                className={`mt-[160px] bg-background_light_blue pb-[25px] pt-[25px] tab:pb-[50px] tab:pt-[50px] desktop:pb-[100px] desktop:pt-[100px] ${page.hasProductsPanel || page.hasModulePanel ? 'large:ml-[13%]' : ''} relative left-1/2 box-border w-[100vw] min-w-[100vw] max-w-[100vw] -translate-x-1/2 overflow-x-hidden`}
                              >
                                <div className="mx-auto max-w-[1511px] px-[20px] tab:px-[50px] desktop:px-[100px]">
                                  <div
                                    className={`${page.hasProductsPanel || page.hasModulePanel ? 'w-full large:w-[79.4%]' : 'w-full'}`}
                                  >
                                    <KeyFigurePanel {...page.keyFigurePanel} />
                                  </div>
                                </div>
                              </section>
                            ) : null
                          case 'talentDevelopmentPanel':
                            return page.hasProductPanelCompressed ? (
                              <TalentDevelopmentPanel
                                data={page.talentDevelopmentPanel}
                                pageSlug={page.slug}
                              />
                            ) : null
                          case 'productsPanel':
                            return page.hasProductsPanel ? (
                              <ProductPanel productPanel={page.productPanel} slug={page.slug} />
                            ) : null
                          case 'modulePanel':
                            return page.hasModulePanel && page.modulePanel ? (
                              <ModulePanel modulesPanel={page.modulePanel} />
                            ) : null
                          case 'campaignPanel':
                            return page.hasCampaignPanel ? (
                              <section
                                className={`overflow-x-visible bg-background_light_blue py-[20px] desktop:py-[60px] ${page.hasProductsPanel || page.hasModulePanel ? 'large:ml-[13%]' : ''} relative left-1/2 box-border w-[100vw] min-w-[100vw] max-w-[100vw] -translate-x-1/2`}
                              >
                                <div className="mx-auto max-w-[1511px] px-[20px] tab:px-[50px] desktop:px-[100px]">
                                  <div
                                    className={`${page.hasProductsPanel || page.hasModulePanel ? 'w-full large:w-[79.4%]' : 'w-full'} 'py-[20px] desktop:py-[60px'`}
                                  >
                                    <CampaignPanel cards={page?.campaignPanel?.cards || []} />
                                  </div>
                                </div>
                              </section>
                            ) : null
                          case 'relatedSolutionsServicesPanel':
                            return page.hasRelatedSolutionsAndServicesPanel ? (
                              <RelatedServiceSolution
                                solutions={page.relatedServiceSolutionPanel?.solutions}
                                services={page.relatedServiceSolutionPanel?.services}
                              />
                            ) : null
                          case 'messagingPanel':
                            return page.hasMessagingPanel ? (
                              <section>
                                <MessagingPanel {...page.messagingPanel} />
                              </section>
                            ) : null
                          case 'customerQuotePanel':
                            return page.hasCustomerQuotePanel ? (
                              <section>
                                <CustomerQuotePanel {...page.quotePanel} />
                              </section>
                            ) : null
                          case 'customerStoriesPanel':
                            return page.hasCustomerStoriesPanel ? (
                              <section>
                                <CardCustomerStories data={page?.categoryCardCluster} />
                              </section>
                            ) : null
                          case 'relatedContentPanel':
                            return page.hasRelatedContentPanel ? (
                              <RelatedContentPanel content={page.relatedContentPanel} />
                            ) : null
                          case 'reviewBannerRavenPanel':
                            return page?.hasReviewBannerRavenPanel ? (
                              <section>
                                <Link href={page?.reviewBannerRavenPanel.link} target="_blank">
                                  <Image
                                    src={page?.reviewBannerRavenPanel?.image}
                                    width={1062}
                                    height={196}
                                    alt={
                                      page?.reviewBannerRavenPanel.alt || 'Review Banner Consulting'
                                    }
                                  />
                                </Link>
                              </section>
                            ) : null
                          case 'benefitsSidePanel':
                            return page.hasBenefitsPanel && page.hasBenefitsSidePanel ? (
                              <BenefitsSidePanel content={page.benefitsSidePanel} />
                            ) : null
                          case 'faqPanel':
                            return page.hasFAQPanel ? <FaqSection data={page?.faqSection} /> : null
                          case 'globalPanel':
                            return page.hasGlobalPanel && page.globalPanel ? (
                              <GlobalPanel {...page.globalPanel} />
                            ) : null
                          case 'globalSmbPanel':
                            return page.hasGlobalAndSMBPanel ? (
                              <section className="flex flex-col gap-[40px] desktop:flex-row">
                                {page.globalSmbPanel?.map((panel, index) => (
                                  <div key={index} className="w-full desktop:w-1/2">
                                    <GlobalSmbPanel {...panel} />
                                  </div>
                                ))}
                              </section>
                            ) : null
                          case 'specialIntegrationPanel':
                            return page.hasSpecialIntegrationPanel &&
                              page.specialIntegrationPanel ? (
                              <section
                                className={`overflow-x-visible bg-background_light_blue px-[20px] py-[20px] tab:px-[50px] tab:py-[40px] desktop:px-[100px] desktop:py-[60px] ${page.hasProductsPanel || page.hasModulePanel ? 'large:ml-[13%]' : ''} relative left-1/2 box-border w-[100vw] min-w-[100vw] max-w-[100vw] -translate-x-1/2`}
                              >
                                <div className="mx-auto max-w-[1511px]">
                                  <div
                                    className={`${page.hasProductsPanel || page.hasModulePanel ? 'w-full large:w-[79.4%]' : 'w-full'}`}
                                  >
                                    <SpecialIntegrationPanel data={page.specialIntegrationPanel} />
                                  </div>
                                </div>
                              </section>
                            ) : null
                          case 'sapPartnerPanel':
                            return page.hasSAPPartnerLogoPanel ? (
                              <SapPartnerPanel partners={page.sapPartnerPanel} />
                            ) : null
                          case 'howWeWorkPanel':
                            return page.hasHowWeWorkPanel ? (
                              <HowWeWork data={page.howWeWork} />
                            ) : null
                          default:
                            return null
                        }
                      }

                      // Smart rendering logic
                      if (page.panelOrder && page.panelOrder.length > 0) {
                        const benefitsPanelIndex = page.panelOrder.indexOf('benefitsPanel')
                        const orderedPanels =
                          page.hasBenefitsPanel &&
                          page.hasBenefitsSidePanel &&
                          benefitsPanelIndex !== -1 &&
                          !page.panelOrder.includes('benefitsSidePanel')
                            ? [
                                ...page.panelOrder.slice(0, benefitsPanelIndex + 1),
                                'benefitsSidePanel',
                                ...page.panelOrder.slice(benefitsPanelIndex + 1),
                              ]
                            : page.panelOrder

                        return orderedPanels.map((panelType: string, index: number) => {
                          const panel = renderPanel(panelType)
                          return panel ? (
                            <section key={`${panelType}-${index}`}>{panel}</section>
                          ) : null
                        })
                      } else {
                        const fallbackOrder = [
                          'mainOverviewPanelV1',
                          'mainOverviewPanelV2',
                          'benefitsPanel',
                          'benefitsSidePanel',
                          'keyFigurePanel',
                          'talentDevelopmentPanel',
                          'productsPanel',
                          'modulePanel',
                          'campaignPanel',
                          'relatedSolutionsServicesPanel',
                          'messagingPanel',
                          'customerQuotePanel',
                          'customerStoriesPanel',
                          'relatedContentPanel',
                          'reviewBannerRavenPanel',
                          'faqPanel',
                          'globalPanel',
                          'globalSmbPanel',
                          'specialIntegrationPanel',
                          'sapPartnerPanel',
                          'howWeWorkPanel',
                        ]

                        return fallbackOrder.map((panelType) => {
                          const panel = renderPanel(panelType)
                          return panel ? <section key={panelType}>{panel}</section> : null
                        })
                      }
                    })()}
                  </div>
                </SidebarLayout>
              </div>
              {ctaPanel && ctaPanel?.showCTA && <Cta {...ctaPanel} />}
            </>
          )}
        </Container>
      </Layout>
    </>
  )
}
