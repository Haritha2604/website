import { Button, Layout, SidebarLayout } from 'components'
import Seo from 'components/Seo'
import { getSanityImageConfig } from 'lib/sanity.client'
import { InvestorPageProps } from 'lib/types'
import Image from 'next/image'
import { useNextSanityImage } from 'next-sanity-image'
import buildSlug from 'utils/buildUrl'

import Graph from '../graph'
import Announce from './Announce'
import Presentation from './Presentation'
import UpcomingEvent from './UpcomingEvent'

const styles = {
  containerMain: 'mb-[60px] desktop:mb-[120px]',
  container:
    'rounded-xl bg-background_light_blue px-[30px] desktop:px-[50px] py-[30px] desktop:py-[50px]',
  heroContainer: ' flex gap-[40px]  desktop:flex-row flex-col ',
  leftContainer: 'desktop:w-[52%] w-[100%]',
  heroTitle:
    'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title text-dark_blue mt-[30px] desktop:mt-[69px]',
  image: 'w-full desktop:w-[48%] h-auto object-fill',
  eventContainer: 'flex desktop:flex-row flex-col justify-center gap-[20px] laptop:gap-[40px] ',
  heroDescription:
    'mobile_TitleSmall_Regular tab:title_small_regular_investor text-dark_blue mb-[30px] desktop:mb-[50px] mt-[10px]',
  eventTitle:
    'mobile_TitleSmall_Regular tab:title_small_regular_investor text-dark_blue mb-[5px] mt-[54px] desktop:mt-[108px] flex flex-col laptop:flex-row gap-[4px]',
  spanTitle: 'max-mobile:mobile_TitleSmall_Semibold title_small_semibold_investor  text-dark_blue',
  event: 'desktop:mt-[87px] mt-[25px] desktop:w-[50%] w-[100%] ',
  eventFlex: 'flex flex-col laptop:flex-row items-start laptop:items-center mb-[25px]',
  dateTitle: 'title_tiny_regular text-dark_blue',
  announcementContainer: 'mt-[60px] laptop:mt-[130px] mb-[58px] laptop:mb-[116px] text-center',
  title: 'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title',
  announcement: 'mt-[40px] laptop:mt-[65px] inline-block w-full desktop:w-[85%]',
  announcementFlex:
    'flex items-baseline gap-[50px] mb-[25px] border-b-2 border-investor_blue_2 pb-[21px] pr-[40px] pl-[40px]',
  announcementButton: 'flex justify-center mt-[44px]',
  presentation: 'flex flex-col tab:flex-row items-center justify-center gap-[17.5px]',
  presentationTitle: 'main_text_big_semibold tab:title_medium_bold text-dark_blue text-center',
  presentationFlex: 'flex gap-[53px] flex-wrap justify-center',
  boxButton: 'absolute bottom-0 mb-[30px]',
  presentationOuterContainer:
    'mt-[40px] desktop:mt-[128px] mb-[900px] tab:mb-[1100px] desktop:mb-[940px] min-[1387px]:mb-[640px] w-screen',
  presentationContainer: 'absolute left-0 w-screen',
  titleMain:
    'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-[26px] desktop:mb-[52px]',
}

export default function InvestorTemplate(props: InvestorPageProps) {
  const { preview, loading, page, navigation, announcements } = props
  const { Releases } = announcements
  const imageProps = useNextSanityImage(getSanityImageConfig(), page.heroObject?.image?.asset)

  let groups = [
    {
      name: 'Announcements',
      slug: 'announcements',
      navigationType: 'external',
    },
    {
      name: 'Files',
      slug: 'files',
      navigationType: 'external',
    },
  ]

  return (
    <>
      <Seo seo={page?.seo} />
      <Layout
        preview={preview}
        loading={loading}
        navigation={navigation}
        slug={page.slug}
        groups={groups}
      >
        <SidebarLayout
          menu={page.sidebarMenu.menu?.map((menu) => ({
            text: menu.title,
            slug: menu.slug,
            navigationType: 'external',
          }))}
          title={page.sidebarMenu.title}
          disableHighlightTitle={true}
        >
          <div className={styles.containerMain}>
            <h1 className={styles.titleMain}>{page.title}</h1>

            <div className={styles.container}>
              <div className={styles.heroContainer}>
                <div className={styles.leftContainer}>
                  <h2 className={styles.heroTitle}>{page.heroObject?.title}</h2>
                  <h3 className={styles.heroDescription}>{page.heroObject?.description}</h3>
                  {/* External link*/}
                  <Button
                    link={page.heroObject?.button?.link}
                    text={page.heroObject?.button?.text?.customText}
                    variant="primary"
                    isExternal={true}
                  />
                </div>

                <Image
                  className={styles.image}
                  {...imageProps}
                  width={0}
                  height={0}
                  sizes="100vw"
                  alt={page.heroObject.alt}
                />
              </div>
              <div className={styles.eventContainer}>
                <div className="w-[100%] desktop:w-[50%]">
                  <h1 className={styles.eventTitle}>
                    {page.heroObject?.upcomingEvents?.title}
                    <span className={styles.spanTitle}>
                      {page.heroObject?.upcomingEvents?.event.name}
                    </span>
                  </h1>
                  <Button
                    link={buildSlug({
                      page: 'financial_calendar',
                    })}
                    text={page.heroObject?.upcomingEvents?.button.text.customText}
                  />
                </div>

                <div className={styles.event}>
                  {page.heroObject.events.map((item, index) => (
                    <div key={index} className={styles.eventFlex}>
                      <UpcomingEvent item={item} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Graph />

          <div className={styles.announcementContainer}>
            <h1 className={styles.title}>{page.announcementSection.title}</h1>
            <div className={styles.announcement}>
              {Releases.slice(0, 6).map((item, index) => (
                <Announce key={index} announcement={item} />
              ))}
              <div className={styles.announcementButton}>
                <Button
                  variant="primary"
                  text={page.announcementSection.button.text.customText}
                  link={page.announcementSection.button.link}
                />
              </div>
            </div>
          </div>
        </SidebarLayout>

        <section className={styles.presentationOuterContainer}>
          <div className={styles.presentationContainer}>
            <Presentation presentation={page.investorPresentation} />
          </div>
        </section>
      </Layout>
    </>
  )
}
