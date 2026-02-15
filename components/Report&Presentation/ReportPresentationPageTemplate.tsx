import { Accordion, Container, Item, Layout, SidebarLayout } from 'components'
import { ReportPresentationTemplateProps, SanityFile } from 'lib/types'

import Seo from '../Seo'

const styles = {
  title: ' max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title',
  description: 'mobile_Ingress tab:ingress mt-[18px] mb-[26px] desktop:mb-[52px]',
  text: 'w-[60%] mt-[32px]',
  tableTitle: 'title_small_semibold',
  lastUpdated: 'main_text_big_regular mt-[12px] mb-[32px]',
  accordion: 'mt-[20px] desktop:mt-[32px] pb-[20px] desktop:pb-[32px] border-b-2',
  report: 'main_text_medium text-dark_blue list-disc capitalize',
  yearContainer: 'flex flex-wrap gap-y-[52px] w-[100%] gap-[20px] ',
  quarterContainer: ' w-full tab:w-1/2 desktop:w-[31%]',
  quarterTitle: 'main_text_big_semibold mb-[12px]',
  linkContainer: 'flex flex-col gap-[12px] pl-[18px]',
  marker: 'text-dark_blue',
}

function filenameFromUrl(url?: string | null) {
  if (!url) return undefined
  try {
    const pathname = new URL(url).pathname
    const last = pathname.split('/').filter(Boolean).pop()
    return last ? decodeURIComponent(last) : undefined
  } catch {
    // url might already be relative or malformed; fallback to simple split
    const last = url.split('/').filter(Boolean).pop()
    return last ? decodeURIComponent(last) : undefined
  }
}

function displayTitle(file: SanityFile) {
  const fullTitle =
    file?.title?.trim() ||
    file?.asset?.originalFilename?.trim() ||
    filenameFromUrl(file?.url) ||
    'Download file'

  // Remove extension (e.g., ".pdf", ".zip", ".docx")
  return fullTitle.replace(/\.[^/.]+$/, '')
}

export default function BoardManagementSharePageTemplate(props: ReportPresentationTemplateProps) {
  const { preview, loading, page, navigation } = props
  const { title, years, description, slug, sidebarMenu } = page

  return (
    <>
      <Seo seo={page.seo} />
      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !page ? (
            <h1>Loading…</h1>
          ) : (
            <SidebarLayout
              menu={sidebarMenu?.menu?.map((menu) => ({
                text: menu.title,
                slug: menu.slug?.replace(/\/$/, ''),
                navigationType: 'external',
              }))}
              disableHighlightTitle
              title={sidebarMenu?.title}
            >
              <h1 className={styles.title}>{title}</h1>
              <p className={styles.description}>{description}</p>
              <Accordion>
                {years?.map((year, yearIndex) => (
                  <Item key={yearIndex} title={year.yearTitle} style={styles.accordion}>
                    <div className={styles.yearContainer}>
                      {year.quarters?.map((quarter, quarterIndex) => (
                        <div key={quarterIndex} className={styles.quarterContainer}>
                          <h3 className={styles.quarterTitle}>{quarter.quarterName}</h3>
                          <ul className={styles.linkContainer}>
                            {/* Report PDF */}
                            {quarter?.report?.url && (
                              <li className={styles.report}>
                                <a
                                  href={quarter.report.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {displayTitle(quarter.report)}
                                </a>
                              </li>
                            )}

                            {/* Presentation PDF */}
                            {quarter?.presentation?.url && (
                              <li className={styles.report}>
                                <a
                                  href={quarter.presentation.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {displayTitle(quarter.presentation)}
                                </a>
                              </li>
                            )}

                            {/* External Link */}
                            {quarter?.externalLink && (
                              <li className={styles.report}>
                                <a
                                  href={quarter.externalLink.linkUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {quarter.externalLink.title}
                                </a>
                              </li>
                            )}

                            {/* Random Files */}
                            {quarter?.randomFiles?.map((file, index) => (
                              <li key={index} className={styles.report}>
                                <a href={file.url} target="_blank" rel="noopener noreferrer">
                                  {displayTitle(file)}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </Item>
                ))}
              </Accordion>
            </SidebarLayout>
          )}
        </Container>
      </Layout>
    </>
  )
}
