import { Button, Container, Layout, SidebarLayout, Title, Wysiwyg } from 'components'
import Seo from 'components/Seo'
import { type CompanyOverviewTemplateProps } from 'lib/types'
import Image from 'next/image'

import BottomPanel from './BottomPanel'

const styles = {
  title: 'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-[32px]',
  container: '',
  text: ' desktop:w-[90%] w-[100%] mt-[32px] ',
  paragraph: 'mobile_Ingress desktop:ingress mb-[52px]',
  imageContainer: ' w-[100%]',
  contentContainer: 'desktop:w-[50%] w-[100%]',
  titleMediumBold:
    'max-tab:mobile_TitleMedium_Semibold max-desktop:tab_title_medium_bold title_medium_bold',
  description: 'mt-[16px] desktop:mt-[32px] mb-[16px] desktop:mb-[32px]',
  missionValueContainer:
    'flex gap-[40px] pt-[40px] tab:pt-[80px] desktop:pt-[144px] mb-[52px] desktop:flex-row  flex-col desktop:items-start items-center',
  missionValueImageContainer: 'desktop:w-[50%] w-[100%]',
  missionValueImage:
    'w-full h-auto min-h-[297px] desktop:max-h-[290px]  object-cover rounded-[10px]',
  missionValuePanelContainer:
    'flex items-start gap-[64px] desktop:gap-[32px] flex-col desktop:flex-row ',
  missionValuePanel: 'flex flex-col justify-center content-center items-center w-full',
  missionValuePanelImage: 'mb-[32px] w-full h-[117px]',
  missionValuePanelTitle: 'title_small_semibold',
  missionValuePanelDescription: 'text-center',
}

export default function SustainabilityPageTemplate(props: CompanyOverviewTemplateProps) {
  const { preview, loading, page, navigation } = props
  const { sidebarMenu } = page

  return (
    <>
      <Seo seo={page?.seo} />
      <Layout
        preview={preview}
        loading={loading}
        navigation={navigation}
        slug={page.slug}
        groups={page.subSustainability}
      >
        <Container>
          {preview && !page ? (
            <Title>Loading…</Title>
          ) : (
            <>
              <SidebarLayout
                menu={sidebarMenu.menu.map((menu) => ({
                  text: menu.title,
                  slug: '#' + menu.slug,
                  navigationType: 'internal',
                }))}
                title={sidebarMenu.title}
                disableHighlightTitle={true}
              >
                <h1 className={styles.title}>{page.title}</h1>

                <section className={styles.container}>
                  <div className={styles.imageContainer}>
                    <Image
                      src={page.image}
                      width={0}
                      height={0}
                      sizes="100vw"
                      alt={page.alt}
                      className="h-auto w-full rounded-[10px] object-cover desktop:max-h-[460px]"
                    />
                  </div>
                  <div className={styles.text}>
                    <p className={styles.paragraph}>{page.description}</p>
                    <Wysiwyg content={page.content as any} />

                    <Button link={page.button.link} text={page.button?.text?.customText} />
                  </div>
                </section>
                <section className={styles.missionValueContainer} id={page.missionValue.slug}>
                  <div className={styles.contentContainer}>
                    <h2 className={styles.titleMediumBold}>{page.missionValue.heading}</h2>
                    <div className={styles.description}>
                      <Wysiwyg content={page.missionValue.content} />
                    </div>
                  </div>

                  <div className={styles.missionValueImageContainer}>
                    <Image
                      src={page.missionValue.image}
                      className={styles.missionValueImage}
                      width="0"
                      height="0"
                      sizes="100vw"
                      alt={page.missionValue.alt}
                    />
                  </div>
                </section>

                <section className={styles.missionValuePanelContainer}>
                  {page.missionValuePanel.map((panel, index) => (
                    <div key={index} className={styles.missionValuePanel}>
                      {panel && (
                        <Image
                          src={panel.image}
                          className={styles.missionValuePanelImage}
                          width={0}
                          height={0}
                          alt={panel.alt}
                        />
                      )}
                      <h1 className={styles.missionValuePanelTitle}>{panel.title}</h1>
                      <p className={styles.missionValuePanelDescription}>{panel.description}</p>
                    </div>
                  ))}
                </section>

                <section>
                  {page.topLevelPanel.map((card, _i) => {
                    const id = card.contentSection.heading.trim().toLowerCase().replace(/\s+/g, '-')

                    return <BottomPanel key={_i} {...card} id={id} />
                  })}
                </section>
              </SidebarLayout>
            </>
          )}
        </Container>
      </Layout>
    </>
  )
}
