import { Container, Layout, SidebarLayout, Title } from 'components'
import Seo from 'components/Seo'
import { BoardManagementShareTemplateProps, MajorShareholders, Shareholder } from 'lib/types'

const styles = {
  container: '',
  title: 'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title ',
  text: 'w-[60%] mt-[32px]',
  tableTitle: 'mobile_TitleSmall_Semibold tab:title_small_semibold',
  lastUpdated:
    'max-tab:mobile_main_text_big_regular max-desktop:tab_main_text_big_regular main_text_big_regular mt-[12px] mb-[20px] desktop:mb-[32px]',
  tableWrapper: 'overflow-x-auto',
  table: 'w-full border-collapse table-auto',
  tableHeader: 'mobile_Text_Semibold tab:main_text_title_small_semibold text-left  p-[16px]',
  tableRow: 'tr',
  tableCell: 'tab_main_text_medium_regular tab:main_text_medium_regular text-left p-[16px]',
  evenRow: 'hover:bg-additional_blue',
  oddRow: 'bg-background_light_blue hover:bg-additional_blue',
  note: 'mt-[32px] whitespace-pre-line ',
}

export default function BoardManagementSharePageTemplate(props: BoardManagementShareTemplateProps) {
  const { preview, loading, page, navigation } = props

  return (
    <>
      <Seo seo={page.seo} />
      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !page ? (
            <Title>Loading…</Title>
          ) : (
            <SidebarLayout
              menu={[
                {
                  text: 'Share Price and Information',
                  slug: 'https://live.euronext.com/en/product/equities/no0010708910-xosl',
                  navigationType: 'external',
                },
                {
                  text: 'Major Shareholders',
                  slug: '/about/investors/share-information/major-shareholders',
                  navigationType: 'external',
                },
                {
                  text: 'Board and Management Shareholdings',
                  slug: '/about/investors/share-information/board-management-shareholdings',
                  navigationType: 'external',
                },
                {
                  text: 'Debt Financing',
                  slug: '/about/investors/share-information/debt-financing',
                  navigationType: 'external',
                },
              ]}
              title="Share and Debt"
              disableHighlightTitle={true}
            >
              <h1 className={styles.title}>{page.title}</h1>

              {/* Table Groups Section */}
              {page.tableGroups && page.tableGroups.length > 0 && (
                <section className={styles.container}>
                  {page.tableGroups.map((group: any, index: number) => (
                    <div
                      key={index}
                      className={`${index === 0 ? 'mt-[30px] desktop:mt-[52px]' : 'mt-[50px] desktop:mt-[100px]'} `}
                    >
                      <h3 className={styles.tableTitle}>{group.tableTitle}</h3>

                      {group.lastUpdated && (
                        <p className={styles.lastUpdated}>{group.lastUpdated}</p>
                      )}

                      {/* Table */}
                      <div className={styles.tableWrapper}>
                        <table className={styles.table}>
                          <thead>
                            <tr className={styles.tableRow}>
                              {group.tableHeaders.map((header: string, idx: number) => {
                                return (
                                  <th key={idx} className={`${styles.tableHeader}`}>
                                    {header}
                                  </th>
                                )
                              })}
                            </tr>
                          </thead>
                          <tbody>
                            {page.pageType === 'boardManagement' &&
                              group.shareholders.map((shareholder: Shareholder, idx: number) => (
                                <tr
                                  key={idx}
                                  className={idx % 2 === 0 ? styles.evenRow : styles.oddRow}
                                >
                                  <td className={styles.tableCell}>
                                    {shareholder.shareholderName}
                                  </td>
                                  <td className={styles.tableCell}>{shareholder.position}</td>
                                  <td className={styles.tableCell}>{shareholder.shares}</td>
                                  <td className={styles.tableCell}>{shareholder.shareOption}</td>
                                  <td className={styles.tableCell}>{shareholder.rsus}</td>
                                </tr>
                              ))}

                            {page.pageType === 'majorShareholders' &&
                              group.majorShareholders.map(
                                (shareholder: MajorShareholders, idx: number) => (
                                  <tr
                                    key={idx}
                                    className={idx % 2 === 0 ? styles.evenRow : styles.oddRow}
                                  >
                                    <td className={styles.tableCell}>{shareholder.rank}</td>
                                    <td className={styles.tableCell}>{shareholder.investor}</td>
                                    <td className={styles.tableCell}>{shareholder.stake}</td>
                                    <td className={styles.tableCell}>{shareholder.holding}</td>
                                    <td className={styles.tableCell}>{shareholder.type}</td>
                                  </tr>
                                ),
                              )}
                          </tbody>
                        </table>
                      </div>

                      {group.shareOwnBy && <p className={styles.note}>{group.shareOwnBy}</p>}
                    </div>
                  ))}
                </section>
              )}
            </SidebarLayout>
          )}
        </Container>
      </Layout>
    </>
  )
}
