import { Button, Container, Layout, Title } from 'components'
import { WebinarLandingPageTemplateProps } from 'lib/types'
import Image from 'next/image'
import Link from 'next/link'
import usePageType from '@/hooks/usePageType'

import Seo from '../Seo'
import PopularWebinar from './PopularWebinar'
import SidebarWebinarList from './SidebarWebinarList'

const styles = {
  container: 'flex justify-between gap-[72px] desktop:flex-row flex-col my-[80px]',
  leftColumn: 'desktop:w-[63%] w-[100%]',
  rightColumn: 'flex flex-col gap-[60px] desktop:w-[37%] w-[100%]',
  title: 'button_semibold text-dark_blue uppercase mb-[12px]',
  titleMain:
    'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-[16px] desktop:mb-[32px]',
  image: 'w-full h-auto min-h-[191px] object-cover rounded-[10px]',
  featureContainer: 'mb-[52px]',
  content: 'w-full ',
  featureTitle: 'title_small_semibold mt-[20px] l ',
  featureParagraph: 'mt-[16px] mb-[40px]',
  timeDate: 'grid grid-cols-2 gap-[20px] mt-[20px] mb-[32px]',
  timeDateContent: 'flex gap-[4px] tab:gap-[8px] items-center',

  titleSmallBold: 'title_small_semibold',
  timeDateSidebar: 'flex gap-[16px] items-center',
  pastWebinar: 'flex flex-col gap-[12px]',
  webinarSidebar: 'flex flex-col gap-[52px]',
}

export default function WebinarLandingPageTemplate({
  preview,
  loading,
  page,
  navigation,
}: WebinarLandingPageTemplateProps) {
  const { shared, consulting, outsourcing } = page
  const { sidebarMenu } = shared
  const { isManagedServices, isConsulting, isCorporate, isWhoWeServe } = usePageType()
  const sharedWebinars = shared.webinar
  const individualWebinar = isConsulting ? consulting?.webinar : outsourcing?.webinar

  const webinarLandingPage = {
    ...sharedWebinars,
    ...Object.keys(individualWebinar || {}).reduce((acc: Record<string, any>, key: string) => {
      acc[key] =
        individualWebinar[key as keyof typeof individualWebinar] ??
        sharedWebinars[key as keyof typeof sharedWebinars]
      return acc
    }, {}),
  }

  const basePath =
    isManagedServices || isCorporate || isWhoWeServe
      ? 'managed-services'
      : isConsulting
        ? 'consulting'
        : ''

  const {
    title,
    featuredWebinars,
    upcomingWebinarsSection,
    pastWebinarsOnDemandSection,
    pastEventsInPersonSection,
    sidebarWebinars,
    seo,
  } = webinarLandingPage

  return (
    <>
      <Seo seo={seo} />
      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !page ? (
            <Title>Loading…</Title>
          ) : (
            <div className={styles.container}>
              <div className={styles.leftColumn}>
                <h1 className={styles.titleMain}>{title}</h1>

                {featuredWebinars?.featuredWebinar && (
                  <div className={styles.featureContainer}>
                    <span
                      className={`text-button_medium card-badge-events inline-block self-start rounded-full px-[12px] py-[6px] font-bold ${
                        featuredWebinars?.featuredWebinar?.webinarType === 'upcomingWebinar'
                          ? 'text-dark_blue'
                          : featuredWebinars?.featuredWebinar?.webinarType === 'onDemandWebinar'
                            ? 'text-light_blue'
                            : featuredWebinars?.featuredWebinar?.webinarType === 'upcomingEvent'
                              ? 'text-orange_300'
                              : featuredWebinars?.featuredWebinar?.webinarType === 'pastEvent'
                                ? 'text-dark_blue'
                                : 'text-dark_blue'
                      } `}
                    >
                      {(() => {
                        const type = featuredWebinars?.featuredWebinar?.webinarType
                        if (!type) return 'Unknown'
                        // console.log(type)
                        if (type.includes('Webinar')) return 'Webinar'
                        if (type.includes('Event')) return 'Event'
                        return null
                      })()}
                    </span>

                    <Link
                      href={`/${basePath}/resources/events-webinars/${featuredWebinars.featuredWebinar.slug}`}
                    >
                      {featuredWebinars.featuredWebinar?.image && (
                        <Image
                          className={styles.image}
                          src={featuredWebinars.featuredWebinar.image}
                          width={0}
                          height={0}
                          sizes="100vw"
                          alt={featuredWebinars.featuredWebinar.alt || 'Webinar landing page Image'}
                        />
                      )}

                      <div className={styles.content}>
                        <h1 className={styles.featureTitle}>
                          {featuredWebinars.featuredWebinar.title}
                        </h1>
                        <div className={styles.timeDate}>
                          <span className={styles.timeDateContent}>
                            <Image
                              src="/icons/calender.svg"
                              width={30}
                              height={30}
                              alt="calender"
                            />
                            {featuredWebinars.featuredWebinar.date_and_time}
                          </span>

                          {featuredWebinars.featuredWebinar.location && (
                            <span className={styles.timeDateContent}>
                              <Image
                                src="/icons/location1.svg"
                                width={30}
                                height={30}
                                alt="location"
                              />
                              {featuredWebinars.featuredWebinar.location}
                            </span>
                          )}
                        </div>
                        <p className={styles.featureParagraph}>
                          {featuredWebinars.featuredWebinar.description}
                        </p>

                        <Button
                          link={`/${basePath}/resources/events-webinars/${featuredWebinars.featuredWebinar.slug}`}
                          text={featuredWebinars.buttonTitle}
                          variant="primary"
                        />
                      </div>
                    </Link>
                  </div>
                )}

                {upcomingWebinarsSection && upcomingWebinarsSection.length > 0 && (
                  <section className="mt-[80px]">
                    <PopularWebinar
                      webinars={upcomingWebinarsSection.map((item) => ({
                        ...item.webinar,
                        buttonTitle: item.buttonTitle,
                      }))}
                      basePath={basePath}
                      buttonVariant="primary"
                    />
                  </section>
                )}
                {pastWebinarsOnDemandSection?.pastWebinarsOnDemand?.length > 0 && (
                  <section className="mt-[80px]">
                    <h1 className="max-tab:mobile_small_semibold max-desktop:tab_title_medium_bold title_medium_bold mb-[20px] desktop:mb-[40px]">
                      {pastWebinarsOnDemandSection.title}
                    </h1>
                    <PopularWebinar
                      webinars={pastWebinarsOnDemandSection.pastWebinarsOnDemand.map((item) => ({
                        ...item.webinar,
                        buttonTitle: item.buttonTitle,
                      }))}
                      basePath={basePath}
                    />
                    <div className="flex justify-center tab:justify-end">
                      <Button
                        link={`/${basePath}/resources/events-webinars/past-webinars`}
                        text={pastWebinarsOnDemandSection.title}
                        variant="investor"
                      />
                    </div>
                  </section>
                )}

                {pastEventsInPersonSection?.pastEventsInPerson?.length > 0 && (
                  <section className="mt-[80px]">
                    <h1 className="max-tab:mobile_TitleMedium_Semibold max-desktop:tab_title_medium_bold title_medium_bold mb-[40px]">
                      {pastEventsInPersonSection.title}
                    </h1>
                    <PopularWebinar
                      webinars={pastEventsInPersonSection.pastEventsInPerson.map((item) => ({
                        ...item.webinar,
                        buttonTitle: item.buttonTitle,
                      }))}
                      basePath={basePath}
                    />
                    <div className="mt-[20px] flex justify-center tab:justify-end">
                      <Button
                        link={`/${basePath}/resources/events-webinars/past-events`}
                        text={pastEventsInPersonSection.title}
                        variant="investor"
                      />
                    </div>
                  </section>
                )}
              </div>

              {/* Sidebar Webinars */}
              <div className={styles.rightColumn}>
                <SidebarWebinarList sidebarWebinars={sidebarWebinars} basePath={basePath} />
              </div>
            </div>
          )}
        </Container>
      </Layout>
    </>
  )
}
