import classNames from 'classnames'
import { Container, Layout, ListItem, Pagination, PersonCard, Title } from 'components'
import Seo from 'components/Seo'
import { CommonListingPageTemplateProps } from 'lib/types'
import { useState } from 'react'
import buildUrl from 'utils/buildUrl'

const styles = {
  container:
    'flex flex-col large:flex-row justify-between my-[80px] gap-[22px] tab:gap-[50px] desktop:gap-[72px] ',
  leftColumn: 'w-full large:w-[64%]',
  itemBorderTop: 'border-t-[.5px] border-black my-[30px] desktop:my-[60px]',
  rightColumn: 'flex justify-center large:justify-end large:w-[36%] mt-[30px] desktop:mt-[60px]',
  peopleContainer:
    'flex flex-col gap-[30px] desktop:gap-[60px] border-[2px] border-grey-500 rounded-xl px-[20px] tab:px-[40px] py-[30px] tab:py-[50px] h-fit',
  title: 'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title',
  description: 'ingress my-[50px]',
  subHeading: 'title_small_bold mt-[32px] mb-[52px]',
  personBorderBottom: 'border-b-[1px] border-grey-500 mb-[40px] pb-[40px]',
}
export default function CommonListingTemplate({
  preview,
  loading,
  title,
  people,
  navigation,
  items,
  groups,
  slug,
  itemsPerPage,
  seo,
}: CommonListingPageTemplateProps) {
  const isSlugWithParams = (
    page: string,
  ): page is
    | 'company-announcement'
    | 'news'
    | 'shareholder_center'
    | 'article'
    | 'webinar'
    | 'customerStories' => {
    return [
      'company-announcement',
      'news',
      'shareholder_center',
      'article',
      'webinar',
      'customerStories',
    ].includes(page)
  }
  const [activePage, setActivePage] = useState(1)

  const numberOfPages = Math.ceil(items.length / itemsPerPage)
  const visibleItems = items.slice((activePage - 1) * itemsPerPage, activePage * itemsPerPage)

  return (
    <>
      <Seo seo={seo} />
      <Layout
        preview={preview}
        loading={loading}
        navigation={navigation}
        groups={groups}
        slug={slug}
      >
        <Container>
          {preview && !items && !title && !people ? (
            <Title>Loading…</Title>
          ) : (
            <>
              <div className={styles.container}>
                <section className={styles.leftColumn}>
                  <h1 className={styles.title}>{title}</h1>

                  <div className={styles.itemBorderTop}>
                    {visibleItems.map((item, _i) => (
                      <ListItem
                        key={_i}
                        title={item.Title}
                        date={item.PublishDate}
                        intro={item.Intro}
                        slug={
                          isSlugWithParams(slug)
                            ? buildUrl({
                                page: slug === 'news' ? 'newsDetail' : slug,
                                params: {
                                  title: item.Title,
                                  encryptedId: item.EncryptedId,
                                },
                              })
                            : buildUrl({
                                page: slug,
                              })
                        }
                      />
                    ))}
                  </div>
                  <Pagination
                    noOfPages={numberOfPages}
                    activePage={activePage}
                    setActivePage={setActivePage}
                  />
                </section>
                <section
                  className={styles.rightColumn}
                  style={{
                    boxShadow: 'boxShadow: 0px 0px 6px 0px rgba(0, 0, 0, 0.25)',
                  }}
                >
                  <div className={styles.peopleContainer}>
                    {people.map((person, _i) => (
                      <div
                        key={_i}
                        className={classNames({
                          [styles.personBorderBottom]: _i !== people.length - 1,
                        })}
                      >
                        <PersonCard {...person} />
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </>
          )}
        </Container>
      </Layout>
    </>
  )
}
