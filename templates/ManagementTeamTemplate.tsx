import { Container, Layout, PersonCard, SidebarLayout, Title } from 'components'
import { ManagementTeamTemplateProps } from 'lib/types'
import Seo from '../components/Seo'

export default function Template({
  preview,
  loading,
  content,
  navigation,
}: ManagementTeamTemplateProps) {
  const styles = {
    container: '',
    heading:
      'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title laptop:text-left text-center ',
    subHeading:
      'mobile_TitleSmall_Semibold tab:title_small_bold mt-[20px] desktop:mt-[32px] mb-[30px] desktop:mb-[52px] laptop:text-left text-center',
    peopleContainer: 'grid gap-x-[84px] gap-y-[10px] grid-cols-3 bg-red-400',
  }
  const { managementTeam, sidebarMenu } = content
  const { teams, title, seo } = managementTeam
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
                <div className="flex flex-col gap-[72px] desktop:gap-[144px]">
                  {teams.map((team, _) => {
                    return (
                      <div key={_}>
                        <h2 className={styles.subHeading}>{team.title}</h2>
                        <div
                          className="grid grid-cols-1 laptop:grid-cols-2 desktop:grid-cols-3"
                          style={{
                            columnGap: '84px',
                            rowGap: '52px',
                          }}
                        >
                          {team?.people?.map((person, _i) => {
                            return <PersonCard key={_i} {...person} teamType="management-team" />
                          })}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </SidebarLayout>
          )}
        </Container>
      </Layout>
    </>
  )
}
