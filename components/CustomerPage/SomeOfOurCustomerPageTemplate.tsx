import { Container, Header, Layout, SanityImage, SidebarLayout, Title } from 'components'
import usePageType from 'hooks/usePageType'
import { SomeOfOurCustomersTemplateProps } from 'lib/types'
import removeSpaceSpecialCharacterAndToCamelCase from 'utils/removeSpaceSpecialCharacterAndToCamelCase'

import Seo from '../Seo'

const styles = {
  container: 'mb-[84px]',
  title:
    'main_text_big_semibold text-main_text border-b-[1px] border-slate-700 pb-[12px] mb-[32px] capitalize',
  customersContainer:
    'grid desktop:grid-cols-4 laptop:grid-cols-3 grid-cols-2 gap-y-[24px] gap-x-[40px] place-items-center',

  image: 'w-[160px] h-[80px] tab:w-[234px] tab:h-[120px]',
}
export default function SomeOfOurCustomersTemplate(props: SomeOfOurCustomersTemplateProps) {
  const { preview, loading, page, navigation } = props
  const { shared, consulting, outsourcing } = page
  const { sidebarMenu } = shared
  const { isManagedServices, isConsulting } = usePageType()
  const sharedSomeOfOurCustomers = shared.someOfOurCustomers
  const individualSomeOfOurCustomers = isConsulting
    ? consulting?.someOfOurCustomers
    : outsourcing?.someOfOurCustomers
  const someOfOurCustomers = {
    ...sharedSomeOfOurCustomers,
    ...Object.keys(individualSomeOfOurCustomers || {}).reduce(
      (acc: Record<string, any>, key: string) => {
        acc[key] =
          individualSomeOfOurCustomers[key as keyof typeof individualSomeOfOurCustomers] ??
          sharedSomeOfOurCustomers[key as keyof typeof sharedSomeOfOurCustomers]
        return acc
      },
      {},
    ),
  }

  const { sectors, title, seo } = someOfOurCustomers

  const basePath = isManagedServices ? 'managed-services' : isConsulting ? 'consulting' : ''

  return (
    <>
      <Seo seo={seo} />
      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !page ? (
            <Title>Loading…</Title>
          ) : (
            <SidebarLayout
              menu={sidebarMenu.menu?.map((menu) => ({
                text: menu.title,
                slug: `/${basePath}/customers/${menu.slug}`,
                navigationType: 'external',
              }))}
              title={sidebarMenu.title}
              disableHighlightTitle={true}
            >
              <Header title={title} marginBottom="84px" />
              {sectors?.map((sector, index: number) => {
                const id = sector.sector && removeSpaceSpecialCharacterAndToCamelCase(sector.sector)

                return (
                  <div key={index} className={styles.container} id={sector?.sector || ''}>
                    <h2 id={id} className={styles.title}>
                      {sector.sector}
                    </h2>
                    <div className={styles.customersContainer}>
                      {sector?.customers.map((customer, index: number) => {
                        return (
                          <div key={index} className={styles.image}>
                            <SanityImage {...customer.logo} alt={customer.name} />
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </SidebarLayout>
          )}
        </Container>
      </Layout>
    </>
  )
}
