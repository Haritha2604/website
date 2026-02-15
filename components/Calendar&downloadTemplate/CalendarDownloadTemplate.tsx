import { Container, Layout, SidebarLayout, Title } from 'components'
import {
  DownloadReportType,
  FinancialCalendarType,
  ReportPresentationTemplateProps,
} from 'lib/types'
import { usePathname } from 'next/navigation'

import Seo from '../Seo'

const styles = {
  container: 'min-h-[500px] ',
  title: 'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title ',
  subHeading: 'mobile_TitleSmall_Semibold tab:title_small_bold  mt-[30px]',
  description:
    'max-tab:mobile_main_textLarge_semibold max-desktop:main_text_big_semibold main_text_big_semibold mt-[32px] mb-[20px]',
  link: 'main_text_medium_regular pt-[12px] before:content-["•"] before:mr-[10px]',
  linkDarkBlue:
    'main_text_medium_regular pt-[12px] before:content-["•"] before:mr-[10px] text-dark_blue',
  eventContainer: 'mb-8',
}

export default function CommonTemplate({
  preview,
  loading,
  page,
  navigation,
}: ReportPresentationTemplateProps) {
  const pathname = usePathname()
  const { downloadReport, financialCalendar, sidebarMenu } = page

  let pageContent: DownloadReportType | FinancialCalendarType | null = null
  if (pathname?.includes('/download-files')) {
    pageContent = downloadReport
  } else if (pathname?.includes('/financial-calendar')) {
    pageContent = financialCalendar
  } else return null

  // Type guard to check if it's DownloadReportType
  const isDownloadReport = (content: any): content is DownloadReportType => {
    return content && 'downloadFiles' in content
  }

  return (
    <>
      <Seo seo={pageContent?.seo} />
      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !pageContent ? (
            <Title>Loading…</Title>
          ) : (
            <SidebarLayout
              menu={sidebarMenu?.menu?.map((menu) => ({
                text: menu.title,
                slug: menu.slug,
                navigationType: 'external',
              }))}
              title={sidebarMenu.title}
              disableHighlightTitle={true}
            >
              <div className={styles.container}>
                <section>
                  {/* Download Report Section */}
                  {pathname.includes('/download-files') && isDownloadReport(pageContent) ? (
                    <div>
                      <h1 className={styles.title}>{pageContent.title}</h1>
                      <h2 className={styles.subHeading}>{pageContent.upcomingEvent}</h2>
                      <h3 className={styles.description}>{pageContent?.eventTitle}</h3>

                      {pageContent.downloadFiles?.map((file, index) => (
                        <div key={index}>
                          <a href={file.linkUrl} className={styles.linkDarkBlue}>
                            {file.title}
                          </a>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {/* Financial Calendar Section */}
                  {pathname.includes('/financial-calendar') && !isDownloadReport(pageContent) ? (
                    <div>
                      <h1 className={styles.title}>{pageContent?.title}</h1>
                      <h2 className={styles.subHeading}>{pageContent.upcomingEvent}</h2>

                      {pageContent?.events?.map((event, index) => (
                        <div key={index} className={styles.eventContainer}>
                          <h3 className={styles.description}>{event.eventTitle}</h3>
                          <div>
                            {Array.isArray(event.event) &&
                              event.event.map((eventItem: string, index: number) => (
                                <p className={styles.link} key={index}>
                                  {eventItem}
                                </p>
                              ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </section>
              </div>
            </SidebarLayout>
          )}
        </Container>
      </Layout>
    </>
  )
}
