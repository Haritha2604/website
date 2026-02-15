import { Container, Cta, Head, Layout, Title, Wysiwyg } from 'components'
import { Blog, Navigation_V2 } from 'lib/types'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { getSocialShareUrls } from 'utils/socialShare'
import usePageType from '@/hooks/usePageType'
import { useI18n } from '@/utils/i18n'

import { DateComponent } from '../Date'
import HubSpotForm from '../HubspotForm/HubSpotForm'
import ReadingTime from '../ReadingTime'
import RelatedContentPanel from '../RelatedContentPanel'
import Seo from '../Seo'
import { generateId } from '../Wysiwyg'

export interface BlogTemplateProps {
  preview?: boolean
  loading?: boolean
  page: Blog
  navigation: Navigation_V2
}

const styles = {
  container:
    'flex desktop:flex-row flex-col mt-[30px] desktop:mt-[60px] gap-[40px] desktop:gap-[72px] relative',
  leftColumn: {
    container: 'w-full desktop:w-[63.5%]',
    contentContainer: 'flex gap-[12px] mt-[20px] mb-[12px]',
    tags: 'inline-block px-[12px] py-[6px] text-button_medium bg-additional_blue rounded-full',
    heading:
      'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-[14px] desktop:mb-[28px] break-words',
    description: 'mobile_Ingress desktop:ingress mb-[10px]',
    writer: 'main_text_small_regular text-dark_blue mb-4',
    image: 'w-[100%] mb-[52px] object-cover',
    wysiwyg: 'flex flex-col gap-[20px]',
    relatedBlogsContainer:
      'mt-[60px] grid grid-cols-1 desktop:grid-cols-2 gap-y-[60px] gap-x-[40px] w-[100%]',
    speakerSection: 'flex flex-col laptop:flex-row gap-[20px] laptop:gap-[32px] mb-[40px]',
    title:
      'max-tab:mobile_TitleMedium_semibold max-desktop:tab_title_medium_bold title_medium_bold mb-[24px]',
    speakerImage: 'w-full laptop:w-[35%] h-auto laptop:h-[342px] object-cover rounded-[10px]',
    speakerInfo: 'w-full laptop:w-[65%]',
    speakerTitle:
      'max-tab:mobile_TitleMedium_semibold max-desktop:tab_title_medium_bold title_medium_bold mb-[12px]',
    jobTitle: 'main_text_title_small_semibold mb-[16px]',
    buttonContainer: 'flex flex-col gap-[18px] laptop:gap-[30px]',
    dateAndSocial: {
      container: 'flex justify-between items-center ',
      date: 'text-gray-500',
      social: 'flex gap-[20px]',
      logoWidthHeight: 18,
    },
  },
  rightColumn: {
    container: 'w-full desktop:w-[36.5%] max-w-full',
    wrapper: 'sticky top-24 max-h-[calc(100vh-6rem)] overflow-y-auto',
    cardContainer:
      'flex flex-col gap-[20px] p-[40px] bg-white rounded-[10px] shadow-[0px_0px_6px_0px_rgba(0,0,0,0.25)]',
    title: 'button_semibold uppercase w-full',
    sidebarMenu: 'mt-[40px]',
  },
}

export default function ResourceTemplate(props: BlogTemplateProps) {
  const router = useRouter()
  const { preview, loading, page, navigation } = props
  const { t } = useI18n()
  const { ctaPanel, downloadForm, seo } = page

  const canonicalUrl = `${process.env.NEXT_PUBLIC_BASE_URL}${router.asPath}`
  const { facebook: facebookShareUrl, linkedin: linkedInShareUrl } =
    getSocialShareUrls(canonicalUrl)

  const { isManagedServices, isConsulting } = usePageType()

  const basePath = isManagedServices ? 'managed-services' : isConsulting ? 'consulting' : ''

  // const [hydrated, setHydrated] = useState(false)

  // useEffect(() => {
  //     setHydrated(true)
  // }, [])

  // if (!hydrated) {
  //     return null
  // }

  let tableOfContents: { id: string; title: string }[] = []

  if (Array.isArray(page.mainContent)) {
    tableOfContents = page.mainContent
      .filter((block) => block.style === 'title_small_bold' && block.children?.[0]?.text)
      .map((block) => ({
        id: generateId(block.children[0].text),
        title: block.children[0].text,
      }))
  }

  const writerTitle = page?.writers?.map((writer) => writer?.title)

  return (
    <div className="relative">
      <Seo seo={seo} />
      <Head navigation={navigation} content={page} />

      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container
          navigationTitle={t('back_to_resource_library')}
          link={`/${basePath}/resources/resource-library`}
          showBottomArrow={false}
        >
          {preview && !page ? (
            <Title>Loading…</Title>
          ) : (
            <>
              <div className="mt-[30px] flex flex-col gap-[40px] desktop:flex-row">
                <div className="w-full desktop:w-[50%]">
                  {page.categories && (
                    <div className={styles.leftColumn.contentContainer}>
                      <span className={styles.leftColumn.tags}>{page.categories.name}</span>
                    </div>
                  )}

                  <h1 className={styles.leftColumn.heading}>{page.title}</h1>

                  <p className={styles.leftColumn.description}>{page.description}</p>
                  <p className={styles.leftColumn.writer}>{writerTitle}</p>
                  {/* Date and Social Icons */}
                  <div className={styles.leftColumn.dateAndSocial.container}>
                    {page?.date && (
                      <p className="mt-[4px]">
                        <span>
                          <DateComponent dateString={page.date} />
                        </span>
                        <span className="ml-2">·</span>
                        <span className="ml-2">{ReadingTime(page.mainContent)}</span>
                      </p>
                    )}
                    <div className={styles.leftColumn.dateAndSocial.social}>
                      <Link
                        target="_blank"
                        href={facebookShareUrl}
                        className="fb-xfbml-parse-ignore"
                        rel="noopener noreferrer"
                      >
                        <Image
                          src="/logo/socialmedia_fb.svg"
                          alt="Share on Facebook"
                          width={styles.leftColumn.dateAndSocial.logoWidthHeight}
                          height={styles.leftColumn.dateAndSocial.logoWidthHeight}
                        />
                      </Link>

                      <Link href={linkedInShareUrl} target="_blank" rel="noopener noreferrer">
                        <Image
                          src="/logo/socialmedia_linkedIn.svg"
                          alt="Share on LinkedIn"
                          width={styles.leftColumn.dateAndSocial.logoWidthHeight}
                          height={styles.leftColumn.dateAndSocial.logoWidthHeight}
                        />
                      </Link>
                    </div>
                  </div>
                </div>

                {page?.heroImage?.image && (
                  <div className="w-full desktop:w-[50%]">
                    <Image
                      src={page.heroImage.url}
                      alt={page.heroImage.alt || 'Blog Hero Image'}
                      width={600}
                      height={300}
                      sizes="100vw"
                      className="rounded-[10px]"
                      fetchPriority="high"
                      loading="eager"
                    />
                  </div>
                )}
              </div>
              <div className={styles.container}>
                {/* Left Column */}
                <div className={styles.leftColumn.container}>
                  <Wysiwyg content={page.mainContent as any} />

                  {page.hasRelatedContentPanel && (
                    <section className={'mt-[60px] desktop:mt-[144px]'}>
                      <RelatedContentPanel content={page.relatedContentPanel} />
                    </section>
                  )}
                </div>

                {/* Right Column */}
                <div className={styles.rightColumn.container}>
                  <div className={styles.rightColumn.wrapper}>
                    <HubSpotForm
                      title={downloadForm?.title || t('download_report')}
                      description={
                        downloadForm?.description ||
                        t('fill_in_and_press_download_to_access_the_downloadable_file')
                      }
                      image={downloadForm?.image}
                      formId={downloadForm?.formId || '23341b73-c304-42e0-936e-e4a27336b6df'}
                      alt={downloadForm?.alt}
                    />
                  </div>
                </div>
              </div>
            </>
          )}
          {page.ctaPanel?.showCTA && (
            <>
              {' '}
              <Cta {...ctaPanel} />{' '}
            </>
          )}
        </Container>
      </Layout>
    </div>
  )
}
