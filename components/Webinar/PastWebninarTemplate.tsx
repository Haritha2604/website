import { Button, Container, Layout, Title } from 'components'
import { DateComponent, TimeComponent } from 'components/Date'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import usePageType from '@/hooks/usePageType'
import { WebinarProps } from '@/pages/consulting/resources/events-webinars/past-webinars'
import { useI18n } from '@/utils/i18n'

import Seo from '../Seo'
import PopularWebinar from './PopularWebinar'

const styles = {
  container: 'flex justify-between gap-[72px] desktop:flex-row flex-col ',
  leftColumn: 'desktop:w-[63%] w-[100%]',
  rightColumn: 'flex flex-col gap-[60px] desktop:w-[37%] w-[100%]',
  title: 'button_semibold text-dark_blue uppercase',
  titleMain: 'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-[32px] ',
  sidebarContainer: 'flex flex-col gap-[16px]',
  sidebarItem: 'flex gap-[12px] mb-[32px] items-center',
  sidebarTitle: 'mb-[12px]',
}

export default function PastWebinarTemplate({
  preview,
  loading,
  page,
  navigation,
  olderButtonText,
  newerButtonText,
}: WebinarProps & { olderButtonText?: string; newerButtonText?: string }) {
  const { title, pastWebinars, pastEvents, sidebarWebinars, seo } = page
  const { isManagedServices, isConsulting } = usePageType()
  const { t } = useI18n()
  const OlderWebinars = olderButtonText || t('older_webinars')
  const NewerWebinars = newerButtonText || t('newer_webinars')
  const basePath = isManagedServices ? 'managed-services' : isConsulting ? 'consulting' : ''

  const itemsPerPage = page.itemsPerPage || 6
  const [activePage, setActivePage] = useState(1)

  const normalizedWebinars = pastWebinars || pastEvents
  const numberOfPages = Math.ceil(normalizedWebinars.length / itemsPerPage)
  const visibleItems = normalizedWebinars.slice(
    (activePage - 1) * itemsPerPage,
    activePage * itemsPerPage,
  )

  return (
    <>
      <Seo seo={seo} />
      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container
          navigationTitle={t('back_to_events_webinars')}
          link={`/${basePath}/resources/events-webinars`}
        >
          {preview && !page ? (
            <Title>Loading…</Title>
          ) : (
            <div className={styles.container}>
              <div className={styles.leftColumn}>
                <h1 className={styles.titleMain}>{title}</h1>

                {normalizedWebinars.length > 0 && (
                  <PopularWebinar
                    webinars={visibleItems.map((item) => ({
                      ...item.webinar,
                      buttonTitle: item.buttonTitle,
                    }))}
                    basePath={basePath}
                  />
                )}

                {numberOfPages > 1 && (
                  <div className="mt-8 flex justify-between max-tab:flex-col max-tab:items-center max-tab:gap-[16px]">
                    {activePage > 1 ? (
                      <Button
                        text={NewerWebinars}
                        variant="previousPost"
                        onClick={() => {
                          setActivePage(activePage - 1)
                          window.scrollTo({
                            top: 0,
                            behavior: 'smooth',
                          })
                        }}
                      />
                    ) : (
                      <div />
                    )}
                    {activePage < numberOfPages ? (
                      <Button
                        text={OlderWebinars}
                        variant="investor"
                        onClick={() => {
                          setActivePage(activePage + 1)
                          window.scrollTo({
                            top: 0,
                            behavior: 'smooth',
                          })
                        }}
                      />
                    ) : (
                      <div />
                    )}
                  </div>
                )}
              </div>

              {/* Sidebar Webinars */}
              <div className={styles.rightColumn}>
                {sidebarWebinars && (
                  <div className={styles.sidebarContainer}>
                    <h6 className={styles.title}>{sidebarWebinars?.title?.toUpperCase()}</h6>

                    {sidebarWebinars?.upcomingEventsAndWebinars?.map((webinar) => {
                      const href = `/${basePath.replace(/^\/|\/$/g, '')}/resources/events-webinars/${webinar.slug}`

                      return (
                        <div key={webinar?._id}>
                          <Link href={href} aria-label={`${webinar.title}`}>
                            <h6 className="hover:text-dark_blue_3">{webinar.title}</h6>
                          </Link>

                          <div className={styles.sidebarItem}>
                            <Image
                              src={'/icons/calender.svg'}
                              width={30}
                              height={30}
                              alt="calendar"
                            />
                            {webinar?.date_and_time}
                          </div>
                        </div>
                      )
                    })}

                    <div className="mt-[16px]">
                      <Button
                        link={`/${basePath}/resources/events-webinars`}
                        text={`${t('view')} ${sidebarWebinars?.title?.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())}`}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </Container>
      </Layout>
    </>
  )
}
