import { Button, Container, Cta, Head, Layout, SanityImage, Title, Wysiwyg } from 'components'
import { Blog, Navigation_V2 } from 'lib/types'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { getSocialShareUrls } from 'utils/socialShare'
import usePageType from '@/hooks/usePageType'
import { useI18n } from '@/utils/i18n'

import { DateComponent } from '../Date'
import HubSpotSignupForm from '../HubspotForm/HubSpotSignupForm'
import ReadingTime from '../ReadingTime'
import Seo from '../Seo'
import { generateId } from '../Wysiwyg'
import BlogFaqSection from './BlogFaqSection'
import RelatedBlogs from './RelatedBlogs'

export interface BlogTemplateProps {
  preview?: boolean
  loading?: boolean
  page: Blog
  navigation: Navigation_V2
}

const styles = {
  container:
    'flex justify-between desktop:flex-row flex-col mt-[30px] desktop:mt-[60px] gap-[40px] desktop:gap-[60px]  ',
  leftColumn: {
    container: 'min-w-[52%] blog-left-cont',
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
    speakerSection: 'flex flex-col laptop:flex-row gap-[20px] laptop:gap-[32px]',
    title:
      'max-tab:mobile_TitleMedium_semibold max-desktop:tab_title_medium_bold title_medium_bold mb-[12px]',
    speakerImage: 'w-full object-cover rounded-[10px]',
    speakerInfo: 'w-full',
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
    container: 'min-w-[30%] flex flex-col gap-[40px]',
    cardContainer:
      'flex flex-col gap-[20px] p-[40px] bg-white rounded-[10px] shadow-[0px_0px_6px_0px_rgba(0,0,0,0.25)]',
    title: 'button_semibold  uppercase w-full',
    sidebarMenu: 'mt-[40px]',
  },
  bottomNavigation: {
    container: ' -mx-[calc(50vw-50%)] overflow-x-hidden ',
    navigationWrapper: 'w-full flex flex-col desktop:flex-row',
    nextPost:
      'min-h-full flex-grow bg-additional_blue w-full desktop:w-1/2  h-auto desktop:h-[220px] flex  flex-col  items-start py-[40px] px-[85px]',
    previousPost:
      ' min-h-full flex-grow bg-background_light_blue w-full desktop:w-1/2  h-auto desktop:h-[220px] flex  flex-col  items-start py-[40px] px-[85px]',
    buttonText: 'mt-4 title_small_bold',
  },
}

export default function BlogTemplate(props: BlogTemplateProps) {
  const router = useRouter()
  const { preview, loading, page, navigation } = props
  const { ctaPanel } = page
  const { t, locale } = useI18n()
  const { isManagedServices, isConsulting, isWhoWeServe, isCorporate } = usePageType()
  const basePath =
    isManagedServices || isWhoWeServe || isCorporate
      ? 'managed-services'
      : isConsulting
        ? 'consulting'
        : ''

  // const [hydrated, setHydrated] = useState(false)

  // useEffect(() => {
  //     setHydrated(true)
  // }, [])

  // if (!hydrated) {
  //     return null
  // }//

  let tableOfContents: { id: string; title: string }[] = []

  if (Array.isArray(page.mainContent)) {
    tableOfContents = page.mainContent
      .filter((block) => block.style === 'title_small_bold' && block.children?.[0]?.text)
      .map((block) => ({
        id: generateId(block.children[0].text),
        title: block.children[0].text,
      }))
  }

  const writers =
    Array.isArray(page?.writers) && page.writers.length > 0
      ? page.writers.filter((writer) => writer?.title)
      : []
  const writerTitles = writers.map((writer) => writer.title)

  const formIds: Record<string, string> = {
    en: '07158e5e-38f1-4068-8ed6-a68b08f0b0f1',
    de: '0e7d0755-ff6f-459b-aa76-209fb942ffe0',
    pl: 'c6d9319e-1c6d-480c-b563-2b3eaf113e42',
  }

  const defaultTitles: Record<string, string> = {
    en: 'Sign up for email updates',
    de: 'Updates erhalten',
    pl: 'zapisz się na aktualizacje e-mailowe',
  }

  const signUpForm = {
    title: page?.signUpForm?.title || defaultTitles[locale] || defaultTitles['en'],
    formId: page?.signUpForm?.formId || formIds[locale] || formIds['en'],
  }

  const canonicalUrl = `${process.env.NEXT_PUBLIC_BASE_URL}${router.asPath}`
  const { facebook: facebookShareUrl, linkedin: linkedInShareUrl } =
    getSocialShareUrls(canonicalUrl)

  return (
    <div className="relative">
      <Seo seo={page.seo} />
      <Head navigation={navigation} content={page} />

      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container
          navigationTitle={t('back_to_blogs')}
          link={`/${basePath}/resources/blog`}
          showBottomArrow={false}
        >
          {preview && !page ? (
            <Title>Loading…</Title>
          ) : (
            <>
              <div className="mt-[20px] flex flex-col gap-[40px] desktop:flex-row">
                <div className="w-full desktop:w-[50%]">
                  {page.categories && (
                    <div className={styles.leftColumn.contentContainer}>
                      <span className={styles.leftColumn.tags}>{page.categories.name}</span>
                    </div>
                  )}

                  <h1 className={styles.leftColumn.heading}>{page.title}</h1>

                  <p className={styles.leftColumn.description}>{page.description}</p>
                  {writerTitles.length > 0 && (
                    <p className={styles.leftColumn.writer}>{writerTitles.join(', ')}</p>
                  )}
                  {/* Date and Social Icons */}
                  <div className={styles.leftColumn.dateAndSocial.container}>
                    {page?.date && (
                      <p className="mt-[4px]">
                        <span>
                          <DateComponent dateString={page.date} />
                        </span>
                        <span className="ml-2"> · </span>
                        <span className="ml-2">{ReadingTime(page.mainContent)}</span>
                      </p>
                    )}
                    <div className={styles.leftColumn.dateAndSocial.social}>
                      <Link href={facebookShareUrl} target="_blank" rel="noopener noreferrer">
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
                  <div className="w-full desktop:mt-[80px] desktop:w-[50%]">
                    <SanityImage
                      {...page.heroImage.image}
                      loading="eager"
                      fetchPriority="high"
                      width={550}
                      height={295}
                    />
                  </div>
                )}
              </div>
              <div className={styles.container}>
                {/* Left Column */}
                <div className={styles.leftColumn.container}>
                  <Wysiwyg content={page.mainContent as any} />

                  {/* FAQ: support both legacy array shape and new object shape */}
                  {(() => {
                    const faqObj = page.faq as any
                    const items = Array.isArray(faqObj) ? faqObj : faqObj?.items
                    const title = !Array.isArray(faqObj) ? faqObj?.title : undefined
                    return items && items.length > 0 ? (
                      <BlogFaqSection items={items} title={title} />
                    ) : null
                  })()}

                  {page.mostPopularBlogs && (
                    <div className="mb-[144px] mt-[60px]">
                      <h2 className="title_medium_bold mb-[40px]">{page.mostPopularBlogs.title}</h2>
                      <div className={styles.leftColumn.relatedBlogsContainer}>
                        {page?.mostPopularBlogs?.popularBlog?.map((blog) => (
                          <div key={blog._id}>
                            <RelatedBlogs
                              blog={blog.blog}
                              basePath={basePath}
                              path="blog"
                              button={blog.button}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Speaker Information Section */}
                  {writers.length > 0 && (
                    <div className="pt-[40px]">
                      {writers.map((writer) => (
                        <div key={writer._id} className={styles.leftColumn.speakerSection}>
                          {/* Image container */}
                          <div className="w-full laptop:w-[35%]">
                            <div className="h-auto w-full">
                              <Image
                                src={writer?.image!}
                                alt={writer.alt || 'speaker image'}
                                width={400} // Use higher resolution to avoid pixelation
                                height={400}
                                className={styles.leftColumn.speakerImage}
                                quality={90} // Optional: improves image quality
                                objectFit="cover"
                              />
                            </div>
                          </div>

                          {/* Text content container */}
                          <div className="w-full laptop:w-[65%]">
                            <div className={styles.leftColumn.speakerInfo}>
                              <p className={styles.leftColumn.speakerTitle}>{writer?.title}</p>
                              <h6 className={styles.leftColumn.jobTitle}>{writer?.jobTitle}</h6>
                              <Wysiwyg content={writer.content as any} />
                              <div className={styles.leftColumn.buttonContainer}>
                                {writer?.buttonArticles?.text?.customText && (
                                  <Button
                                    text={writer.buttonArticles.text.customText}
                                    onClick={() => {
                                      router.push(
                                        `/${basePath}/resources/blog?writerId=${writer._id}`,
                                      )
                                    }}
                                  />
                                )}
                                {writer?.buttonLinkedin?.text?.customText && (
                                  <Button
                                    text={writer.buttonLinkedin.text.customText}
                                    link={writer.buttonLinkedin.link}
                                  />
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Column */}
                <div className={styles.rightColumn.container}>
                  {tableOfContents.length > 0 && (
                    <div className={styles.rightColumn.cardContainer}>
                      <h4 className={styles.rightColumn.title}>{t('table_of_contents')}</h4>

                      <ul className="">
                        {tableOfContents.map(({ id, title }) => (
                          <li key={id} className="mb-[16px] tab:mb-[20px]">
                            <a href={`#${id}`} className="hover:underline">
                              {title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="z-[1] desktop:sticky desktop:top-[130px] desktop:self-start">
                    <HubSpotSignupForm formId={signUpForm.formId} title={signUpForm.title} />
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
