import {
  CardCustomer,
  Container,
  Header,
  Layout,
  Quote,
  Title,
  TopLevelPanel,
  Wysiwyg,
} from 'components'
import { CustomerStoryPageTemplateProps } from 'lib/types'
import Image from 'next/image'
import usePageType from '@/hooks/usePageType'
import { useI18n } from '@/utils/i18n'

import Seo from '../Seo'

const styles = {
  topContainer: 'flex gap-[68px] mb-[32px] desktop:flex-row flex-col',
  titleWIthDescriptionContainer: 'flex flex-col desktop:gap-[40px] gap-[2px]',
  description: 'ingress',
  date: 'main_text_medium',
  strategicObjective: 'w-full mt-[52px] mb-[80px] desktop:flex desktop:justify-between gap-[32px]',
  quote: 'mt-[60px] desktop:mt-[120px] w-full desktop:w-[834px]  mx-auto',
  topLevelPanelContainer: 'flex flex-col gap-[80px]',
  ul: 'flex flex-col gap-[21px]',
}

export default function CustomerStoryPageTemplate(props: CustomerStoryPageTemplateProps) {
  const { preview, loading, page, navigation } = props
  const customerStory = page?.customerStory || {}
  const { t } = useI18n()
  const { isManagedServices, isConsulting } = usePageType()

  const basePath = isManagedServices ? 'managed-services' : isConsulting ? 'consulting' : ''

  if (page && navigation) {
    return (
      <>
        <Seo seo={page.seo} />
        <Layout preview={preview} loading={loading} navigation={navigation}>
          <Container
            navigationTitle={t('back_to_customer_stories')}
            link={`/${basePath}/customers/customer-stories`}
          >
            {preview && !page ? (
              <Title>Loading…</Title>
            ) : (
              <div>
                {customerStory.heroImage?.url && (
                  <Image
                    src={customerStory.heroImage?.url}
                    alt={customerStory.heroImage?.alt || 'Customer story image'}
                    width={0}
                    height={0}
                    sizes="100vw"
                    className="mb-[32px] h-[390px] w-full rounded-[10px] object-cover"
                  />
                )}
                <div className={styles.topContainer}>
                  <section className={styles.titleWIthDescriptionContainer}>
                    <Header title={customerStory.title || 'Untitled'} />
                    <p className={styles.description}>
                      {customerStory.description || 'No description available.'}
                    </p>
                    <p className={styles.date}>
                      {page.date
                        ? new Date(page.date)
                            .toLocaleDateString('en-GB', {
                              day: '2-digit',
                              month: '2-digit',
                              year: 'numeric',
                            })
                            .replace(/\//g, '.')
                        : 'No date available.'}
                    </p>
                  </section>
                  {page && <CardCustomer {...page} />}
                </div>
                <div className={styles.strategicObjective}>
                  <div className="left-column desktop:w-[50%]">
                    <Wysiwyg content={customerStory.content as any} />
                  </div>
                  {/* {page.technologicalScope && (
                                        <div className="right-column w-full desktop:w-[40%] flex flex-col gap-6">
                                            <div className="bg-white rounded-lg drop-shadow-md py-[22px] px-[22px] h-fit flex flex-col gap-y-[19px]">
                                                
                                                <div>
                                                    <h2 className="text-sm font-semibold uppercase tracking-wide text-grey_2">
                                                        Technology scope
                                                    </h2>
                                                    <p className="mt-2 text-lg font-medium text-main_text mb-2">
                                                        {
                                                            page.technologicalScope
                                                        }
                                                    </p>
                                                </div>

                                                {page.serviceScope && (
                                                    <div>
                                                        <h3 className="text-sm font-semibold uppercase tracking-wide text-grey_2">
                                                            Service scope
                                                        </h3>
                                                        <p className="mt-2 leading-7 text-main_text mb-2">
                                                            {page.serviceScope}
                                                        </p>
                                                    </div>
                                                )}
                                                {page.solution && (
                                                    <div>
                                                        <h3 className="text-sm font-semibold uppercase tracking-wide text-grey_2">
                                                            Solution
                                                        </h3>
                                                        <div className="mt-3 flex flex-wrap gap-3">
                                                            {Array.isArray(
                                                                page.solution,
                                                            ) &&
                                                            page.solution
                                                                .length > 0 ? (
                                                                page.solution.map(
                                                                    (key) => (
                                                                        <span
                                                                            key={
                                                                                key
                                                                            }
                                                                            className="button_medium px-[12px] py-[6px] rounded-[100px] text-dark_blue border-solid border border-[#b8ebff] relative z-[4]"
                                                                        >
                                                                            
                                                                            {key
                                                                                .charAt(
                                                                                    0,
                                                                                )
                                                                                .toUpperCase() +
                                                                                key.slice(
                                                                                    1,
                                                                                )}
                                                                        </span>
                                                                    ),
                                                                )
                                                            ) : (
                                                                <p className="text-grey_2 text-sm">
                                                                    No solution
                                                                    selected
                                                                </p>
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )} */}
                </div>
                {customerStory.topLevelPanel && (
                  <section className={styles.topLevelPanelContainer}>
                    {customerStory.topLevelPanel?.map((topPanel, index: number) => (
                      <TopLevelPanel key={index} {...topPanel} />
                    ))}
                  </section>
                )}

                {customerStory.quote && (
                  <section className={styles.quote}>
                    <Quote {...customerStory.quote} />
                  </section>
                )}
              </div>
            )}
          </Container>
        </Layout>
      </>
    )
  } else {
    return <div>Loading...</div>
  }
}
