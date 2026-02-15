import {
  BenefitsPanel,
  Container,
  Cta,
  Head,
  KnowMoreText,
  LandingPageHero,
  Layout,
  Quote,
  ResourcePanel,
  Title,
} from 'components'
import Seo from 'components/Seo'
import type { Navigation_V2, whoWeServeTypes } from 'lib/types'
import { useI18n } from '@/utils/i18n'

import IndustryStroyPanel from '../IndustryStroyPanel'
import { Description } from '../MainLandingPage'
import MessagingPanelLanding from '../MessagingPanelLanding'

const styles = {
  descriptionContainer: 'mt-[300px] tab:mt-[600px] desktop:mt-[680px] mb-[32px]',
  quoteContainer: 'mt-[60px] tab:mt-[144px] max-w-[706px] mx-auto ',
  knowMoreText: 'my-[50px] large:my-[200px] tab:mt-[144px] mx-auto tab:my-[100px]',
}

interface WhoWeServePageTemplateProps {
  content: whoWeServeTypes
  navigation: Navigation_V2
  preview?: boolean
  loading?: boolean
  pageType: string
}
//
export default function WhoWeServeLandingPageTemplate(props: WhoWeServePageTemplateProps) {
  const { preview, loading, content, navigation, pageType } = props
  const { t } = useI18n()
  if (!content) {
    return null
  }
  const {
    hero,
    description,
    wantToKnowMore,
    hasResourcesPanel,
    resourcesPanelLanding,
    hasBenefitsPanel,
    benefitsPanel,
    hasMessagingPanel,
    messagingPanel,
    hasMessagingPanel1,
    messagingPanel1,
    hasIndustryStoryPanels,
    industryStoryPanels,
    hasQuotePanel,
    quote,
    ctaPanel,
  } = content
  return (
    <>
      <Seo seo={content?.seo} />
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

              {hasBenefitsPanel && (
                <section className={'mt-[60px] tab:mt-[80px] laptop:mt-[100px] large:mt-[200px]'}>
                  <BenefitsPanel benefitsPanel={benefitsPanel} />
                </section>
              )}

              {hasMessagingPanel && messagingPanel && (
                <section className={'mt-[60px] desktop:mt-[100px] large:mt-[200px]'}>
                  <MessagingPanelLanding Item={messagingPanel} />
                </section>
              )}

              {hasIndustryStoryPanels && (
                <section className={'mt-[50px] desktop:mt-[100px] large:mt-[200px]'}>
                  {industryStoryPanels.map((card, _i) => (
                    <IndustryStroyPanel key={_i} {...card} index={_i} />
                  ))}
                </section>
              )}

              {hasResourcesPanel && resourcesPanelLanding && (
                <section className="large:mt-[52px]">
                  <ResourcePanel
                    resourcePanel={resourcesPanelLanding}
                    basePath={'managed-services'}
                    page="who-we-serve"
                  />
                </section>
              )}

              {hasQuotePanel && (
                <section className="mt-[50px] large:mt-[100px]">
                  <Quote {...quote} />
                </section>
              )}

              {hasMessagingPanel1 && messagingPanel1 && (
                <section className="mt-[100px] large:mt-[200px]">
                  <MessagingPanelLanding Item={messagingPanel1} />
                </section>
              )}

              <section className={styles.knowMoreText}>
                <KnowMoreText {...wantToKnowMore} />
              </section>

              {ctaPanel && ctaPanel?.showCTA && <Cta {...ctaPanel} />}
            </>
          )}
        </Container>
      </Layout>
    </>
  )
}
