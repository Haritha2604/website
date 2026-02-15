import { Container, Cta, FaqSection, Layout, SidebarLayout, Wysiwyg } from 'components'
import type { CategoryTypeV2, ProductGroupTypeV2, ProductTemplatePropsV2 } from 'lib/types'
import { usePathname } from 'next/navigation'
import usePageType from '@/hooks/usePageType'

import AlternativeOverview from '../AlternativeOverview'
import BenefitsPanel from '../BenefitsPanel'
import CampaignPanel from '../CampaignPanel'
import CardCustomerStories from '../CardCustomerStories'
import HeroObjectProducts from '../HeroObjectProducts'
import MainOverViewPanel from '../MainOverViewPanel'
import RelatedContentPanel from '../RelatedContentPanel'
import RelatedServiceSolution from '../RelatedServiceSolution'
import Seo from '../Seo'

interface PageProps extends ProductTemplatePropsV2 {
  params: Query
  groupData: ProductGroupTypeV2
  categoryData?: CategoryTypeV2
}

interface Query {
  [key: string]: string
}

const styles = {
  sectionsContainer: 'space-y-[64px] desktop:space-y-[144px]',
  productInfoSection: 'w-full desktop:max-w-[80%]',
  marginTop: 'mt-[64px] tab:mt-[100px] desktop:mt-[144px]',
}

export default function ProductPageTemplate(props: PageProps) {
  const { preview, navigation, loading, page, params, groupData, categoryData } = props

  const { ctaPanel, seo } = page
  const pathname = usePathname()

  const categorySlug = params?.categoryV2
  const groupSlug = params?.groupV2
  const { isManagedServices, isConsulting } = usePageType()

  const basePath = isManagedServices ? 'managed-services' : isConsulting ? 'consulting' : ''

  // Determine variation based on usePageType
  const variation = isConsulting ? 'consulting' : isManagedServices ? 'managed-services' : null

  if (!page) {
    return <div>Loading...</div>
  }

  const productMenu =
    groupData?.productPanel?.products
      ?.filter((section) => section.slug && section.slug !== 'benefits-management-solution')
      .map((section) => ({
        text: section.name,
        slug: `/${basePath}/${categorySlug}/${groupSlug}/${section.slug}`,
        navigationType: 'external' as const,
      })) || []

  const isCurrentProductInMenu = productMenu.some((item) => item.slug.endsWith(`/${page.slug}`))

  return (
    <>
      <Seo seo={seo} />
      <Layout
        preview={preview}
        loading={loading}
        navigation={navigation}
        groups={categoryData?.productGroups}
        slug={categorySlug}
      >
        <Container>
          {preview && !page ? (
            <h5>Loading…</h5>
          ) : (
            <>
              <HeroObjectProducts data={page.heroObject} name={page.name} />

              <div className={styles.marginTop}>
                <SidebarLayout
                  menu={productMenu}
                  hasSidebar={productMenu.length > 0 && isCurrentProductInMenu}
                  title={groupData.name}
                  disableHighlightTitle
                  variation={variation}
                >
                  <div className={styles.sectionsContainer}>
                    {page.hasMainOverviewPanelVersionOne && (
                      <section>
                        <MainOverViewPanel {...page.mainOverViewPanel} />
                      </section>
                    )}

                    {page.hasMainOverviewPanelVersionTwo && (
                      <section>
                        <AlternativeOverview content={page.alternativeOverview} />
                      </section>
                    )}

                    {page.hasBenefitsPanel && (
                      <section>
                        <BenefitsPanel benefitsPanel={page.benefitsPanel} />
                      </section>
                    )}

                    <section className={styles.productInfoSection}>
                      <Wysiwyg content={page?.productInformation} />
                    </section>

                    {page.hasCampaignPanel && (
                      <section>
                        <CampaignPanel cards={page?.campaignPanel?.cards || []} />
                      </section>
                    )}

                    {page.hasRelatedSolutionsAndServicesPanel && (
                      <section>
                        <RelatedServiceSolution
                          solutions={page.relatedServiceSolutionPanel?.solutions}
                          services={page.relatedServiceSolutionPanel?.services}
                        />
                      </section>
                    )}

                    {page.hasCustomerStoriesPanel && (
                      <section>
                        <CardCustomerStories data={page?.categoryCardCluster} />
                      </section>
                    )}

                    {page.hasRelatedContentPanel && (
                      <section>
                        <RelatedContentPanel content={page.relatedContentPanel} />
                      </section>
                    )}
                    {page?.hasFAQPanel && (
                      <section>
                        <FaqSection data={page?.faqSection} />
                      </section>
                    )}
                  </div>
                </SidebarLayout>
              </div>

              {ctaPanel?.showCTA && (
                <>
                  {' '}
                  <Cta {...ctaPanel} />{' '}
                </>
              )}
            </>
          )}
        </Container>
      </Layout>
    </>
  )
}
