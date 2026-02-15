import { Container, Layout, PersonCard, SidebarLayout, Title } from 'components'
import { BoardOfDirectorsTemplateProps } from 'lib/types'
import Seo from '../components/Seo'

export default function Template({
  preview,
  loading,
  content,
  navigation,
}: BoardOfDirectorsTemplateProps) {
  const styles = {
    container: '',
    heading:
      'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-[26px] desktop:mb-[52px] desktop:text-left text-center',
    peopleContainer: 'grid gap-x-[84px] gap-y-[10px] grid-cols-3 bg-red-400',
  }
  const { boardOfDirectors, sidebarMenu } = content
  const { people, title, seo } = boardOfDirectors
  return (
    <>
      <Seo seo={seo} />
      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !content ? (
            <Title>Loading…</Title>
          ) : (
            <SidebarLayout
              menu={sidebarMenu.menu?.map((menu) => ({
                text: menu.title,
                slug: menu.slug,
                navigationType: 'external',
              }))}
              title={sidebarMenu.title}
              disableHighlightTitle={true}
            >
              <div className={styles.container}>
                <h1 className={styles.heading}> {title} </h1>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '144px',
                  }}
                >
                  <div
                    className="grid grid-cols-1 laptop:grid-cols-2 desktop:grid-cols-3"
                    style={{
                      columnGap: '84px',
                      rowGap: '52px',
                    }}
                  >
                    {people?.map((person, _i) => {
                      return <PersonCard key={_i} {...person} teamType="board-of-directors" />
                    })}
                  </div>
                </div>
              </div>
            </SidebarLayout>
          )}
        </Container>
      </Layout>
    </>
  )
}
