'use client'
import {
  Button,
  CardCustomerStoryListitemFeatured,
  CardCustomStory,
  Container,
  Header,
  Layout,
  SidebarLayout,
  Title,
} from 'components'
import { CustomerStoriesTemplateProps } from 'lib/types'
import { useEffect, useState } from 'react'
import usePageType from '@/hooks/usePageType'

import Seo from '../Seo'

const styles = {
  container: '',
  title: 'main_text_big_semibold uppercase mb-[19px] mt-[40px]',
  filterContainer: 'grid desktop:grid-cols-3 tab:grid-cols-2 grid-cols-1 gap-x-[26px] gap-y-[21px]',
  filterButton: 'mt-[16px] text-orange button_semibold ',
  featuredClient: 'py-[40px] tab:py-[60px] desktop:py-[80px]',
  clientListContainer: 'grid desktop:grid-cols-3 grid-cols-1  gap-x-[39px] gap-y-[55px]',
}

export default function CustomerStoriesPageTemplate({
  pageType,
  navigation,
  draftMode,
  clients,
  page,
  preview,
  loading,
}: CustomerStoriesTemplateProps) {
  const { isConsulting, isManagedServices } = usePageType()

  const { shared, consulting, outsourcing } = page || {}
  const { sidebarMenu, customerStories: sharedCustomerStories } = shared || {}

  const { customerStories: consultingCustomerStories } = consulting || {}
  const { customerStories: outsourcingCustomerStories } = outsourcing || {}
  const individualCustomerStories = isConsulting
    ? consultingCustomerStories
    : outsourcingCustomerStories

  const customerStories = {
    ...sharedCustomerStories,
    ...Object.keys(individualCustomerStories || {}).reduce(
      (acc: Record<string, any>, key: string) => {
        acc[key] =
          individualCustomerStories[key as keyof typeof individualCustomerStories] ??
          sharedCustomerStories[key as keyof typeof sharedCustomerStories]
        return acc
      },
      {},
    ),
  }

  const { filter, seo } = customerStories || {}
  const [filters, setFilters] = useState<string[]>([])
  const [reset, setReset] = useState<boolean>(false)
  useEffect(() => {
    if (reset) {
      setFilters([])
      setReset(false)
    }
  }, [reset])

  const handleFilter = (filter: string): void => {
    setFilters((prevFilters) =>
      prevFilters.includes(filter)
        ? prevFilters.filter((f) => f !== filter)
        : [...prevFilters, filter],
    )
  }
  const filteredClients = (clients || []).filter((client) => {
    if (filters.length === 0) return true
    return client?.hasStory === true && filters.includes(client?.sector?.name ?? '')
  })

  useEffect(() => {}, [filteredClients])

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
              menu={(sidebarMenu?.menu || []).map((menu: any) => ({
                text: menu?.title,
                slug: `/${basePath}/customers/${menu?.slug}`,
                navigationType: 'external',
              }))}
              title={sidebarMenu?.title}
              disableHighlightTitle={true}
            >
              <div>
                <Header title={customerStories?.title} />
                <h2 className={styles.title}>{filter?.title}</h2>
                <div className={styles.filterContainer}>
                  {(filter?.sectors || []).map((sector, index) => (
                    <Button
                      variant="customerStories"
                      key={index}
                      text={sector.name}
                      svgName={sector.svg}
                      onClick={() => handleFilter(sector.name)}
                      active={filters.includes(sector.name)}
                    />
                  ))}
                </div>
                <button
                  className={styles.filterButton}
                  onClick={() => {
                    setFilters([])
                    setReset(true)
                  }}
                >
                  {customerStories.filter.clearFields}
                </button>
              </div>
              {filter?.featuredClient?.featured && (
                <section className={styles.featuredClient}>
                  <CardCustomerStoryListitemFeatured
                    client={filter?.featuredClient?.featured}
                    pageType={
                      pageType === 'consulting'
                        ? 'consulting'
                        : pageType === 'managed-services'
                          ? 'managed-services'
                          : pageType === 'consultingResources'
                            ? 'consultingResources'
                            : 'managedResources'
                    }
                  />
                </section>
              )}
              <section className={styles.clientListContainer}>
                {filters.length === 0 &&
                  (filter?.featuredClient?.items || []).map((client) => {
                    return (
                      <CardCustomStory
                        key={client?.name}
                        client={client}
                        pageType={
                          isConsulting ? 'consulting' : isManagedServices ? 'managed-services' : ''
                        }
                      />
                    )
                  })}
                {filters.length !== 0 &&
                  (filteredClients || []).map((client) => {
                    return (
                      <CardCustomStory
                        key={client?.name}
                        client={client}
                        pageType={
                          isConsulting ? 'consulting' : isManagedServices ? 'managed-services' : ''
                        }
                      />
                    )
                  })}
              </section>
            </SidebarLayout>
          )}
        </Container>
      </Layout>
    </>
  )
}
