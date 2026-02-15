import { Button, Container, Layout, Title } from 'components'
import { AnimatePresence, motion } from 'framer-motion'
import { BlogLandingPageProps, type ButtonType } from 'lib/types'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import HubSpotSignupForm from '@/components/HubspotForm/HubSpotSignupForm'
import usePageType from '@/hooks/usePageType'
import { useI18n } from '@/utils/i18n'

import Seo from '../Seo'
import BlogSideMenu, {
  filterBlogsByCategoryAndYear,
  getCategoriesWithCount,
  getFilteredBlogsUnique,
  getUniqueCategories,
} from './BlogSideMenu'
import FeaturedBlog from './FeaturedBlog'
import RelatedBlogs from './RelatedBlogs'
import ResourceBottomPanel from './ResourceBottomPanel'

// Centralized style definitions
const styles = {
  layoutContainer:
    'flex gap-[72px] mt-[20px] mb-[64px] desktop:mb-[144px] flex-col desktop:flex-row ',
  contentContainer: 'w-full desktop:w-[64%]',
  pageTitle:
    'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-[20px] desktop:mb-[40px] mt-[8px]',
  relatedBlogsContainer:
    ' grid grid-cols-1 desktop:grid-cols-2 gap-y-[40px] desktop:gap-y-[60px] gap-x-[40px] mt-[25px] desktop:mt-[60px] w-[100%]',
  sidebarContainer: 'flex flex-col w-full desktop:w-[36%] gap-[40px]',
}

export default function BlogLandingPageTemplate({
  preview,
  loading,
  content,
  navigation,
}: BlogLandingPageProps) {
  const { isManagedServices, isConsulting, isWhoWeServe, isCorporate } = usePageType()
  const { shared, consulting, outsourcing } = content
  const { blogLandingPage } = shared
  const sharedBlogLandingPage = shared.blogLandingPage
  const individualBlogLandingPage = isConsulting
    ? consulting?.blogLandingPage
    : outsourcing?.blogLandingPage
  const { t } = useI18n()
  const basePath =
    isManagedServices || isWhoWeServe || isCorporate
      ? 'managed-services'
      : isConsulting
        ? 'consulting'
        : ''
  const currentSilo = basePath === 'consulting' ? 'consulting' : 'managed-services'

  const page = {
    ...sharedBlogLandingPage,
    ...Object.keys(individualBlogLandingPage || {}).reduce(
      (acc: Record<string, any>, key: string) => {
        acc[key] =
          individualBlogLandingPage[key as keyof typeof blogLandingPage] ??
          sharedBlogLandingPage[key as keyof typeof blogLandingPage]
        return acc
      },
      {},
    ),
  }
  const pageTitle =
    (currentSilo === 'consulting'
      ? consulting?.blogLandingPage?.title
      : outsourcing?.blogLandingPage?.title) ||
    sharedBlogLandingPage?.title ||
    page.title
  const [activePage, setActivePage] = useState(1)
  const {
    itemsPerPage,
    featuredBlog,
    relatedBlogs = [],
    mostPopularBlogs,
    resourceBottomPanel,
    seo,
  } = page
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const isBlogInSilo = (blog: { blogCategorySilo?: string } | null) => {
    const silo = blog?.blogCategorySilo || 'branding'
    if (silo === 'branding') return true
    return silo === currentSilo
  }

  const siloRelatedBlogs = (relatedBlogs || []).filter(isBlogInSilo)
  const filteredBlogsUnique = getFilteredBlogsUnique(siloRelatedBlogs)
  const uniqueCategories = getUniqueCategories(filteredBlogsUnique)
  const categoriesWithCount = getCategoriesWithCount(filteredBlogsUnique, uniqueCategories)
  const siloMostPopularBlogs = mostPopularBlogs
    ? {
        ...mostPopularBlogs,
        popularBlog:
          mostPopularBlogs?.popularBlog?.filter((item: any) => isBlogInSilo(item?.blog)) || [],
      }
    : null
  const siloFeaturedBlog = featuredBlog && isBlogInSilo(featuredBlog.blog) ? featuredBlog : null

  const filteredBlogs = filterBlogsByCategoryAndYear(siloRelatedBlogs, selectedCategory)
  const { query } = useRouter()
  const writerId = query.writerId as string | undefined
  const writerFilteredBlogs = writerId
    ? siloRelatedBlogs?.filter((blog: any) =>
        blog.writers?.some((writer: { _id?: string }) => writer._id === writerId),
      )
    : siloRelatedBlogs

  const writerName = writerId
    ? writerFilteredBlogs[0]?.writers?.find((writer) => writer._id === writerId)?.title
    : null

  // Sort blogs by date (latest first) and split into featured and related
  const sortedBlogs = [...(writerId ? writerFilteredBlogs : filteredBlogs)].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )
  const latestFeaturedBlog =
    sortedBlogs.length > 0
      ? {
          blog: sortedBlogs[0],
          button:
            siloFeaturedBlog?.button ||
            ({
              text: {
                customText: 'Read More',
                linkLeadText: '',
              },
              link: sortedBlogs[0].slug,
            } as ButtonType),
        }
      : null
  const remainingBlogs = sortedBlogs.slice(1)

  const paginatedBlogs = remainingBlogs
  const numberOfPages = Math.ceil(paginatedBlogs.length / itemsPerPage)
  const visibleItems = paginatedBlogs.slice(
    (activePage - 1) * itemsPerPage,
    activePage * itemsPerPage,
  )

  useEffect(() => {
    setActivePage(1)
  }, [selectedCategory, writerId])

  const fadeInVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <>
      <Seo seo={seo} />
      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container
          navigationTitle={writerName || selectedCategory ? t('back_to_blogs') : undefined}
          link={writerName || selectedCategory ? `/${basePath}/resources/blog` : undefined}
        >
          {preview && !page ? (
            <Title>Loading…</Title>
          ) : (
            <div className={styles.layoutContainer}>
              {/* Content Section */}
              <div className={styles.contentContainer}>
                <div>
                  {writerName
                    ? `${t('blog_articles_written_by')} ${writerName}`
                    : selectedCategory
                      ? `${t('blogs_for')} ${
                          filteredBlogsUnique.find((cat) => cat.slug === selectedCategory)?.name ||
                          t('this_category')
                        }`
                      : ''}
                  <h1 className={styles.pageTitle}> {pageTitle}</h1>
                </div>

                {!selectedCategory && !writerId && latestFeaturedBlog && activePage === 1 && (
                  <FeaturedBlog
                    blog={latestFeaturedBlog.blog}
                    page={page}
                    button={latestFeaturedBlog.button}
                    path="blog"
                  />
                )}

                <AnimatePresence mode="wait">
                  {paginatedBlogs && (
                    <motion.div
                      key={`${selectedCategory || writerId}-${activePage}`}
                      className={styles.relatedBlogsContainer}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      variants={fadeInVariants}
                      transition={{ duration: 0.8 }}
                    >
                      {visibleItems.map((blog) => (
                        <RelatedBlogs key={blog._id} blog={blog} basePath={basePath} path="blog" />
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {numberOfPages > 1 && (
                  <div className="mt-[40px] flex flex-col justify-between gap-[25px] min-[600px]:mt-[50px] min-[600px]:flex-row min-[600px]:gap-[50px] desktop:mt-[100px]">
                    {activePage > 1 ? (
                      <Button
                        text={t('newer_blog_posts')}
                        onClick={() => {
                          const prevPage = Math.max(activePage - 1, 1)
                          window.scrollTo({
                            top: 0,
                            behavior: 'smooth',
                          })
                          setActivePage(prevPage)
                        }}
                        variant="previousPost"
                      />
                    ) : (
                      <div />
                    )}

                    {activePage < numberOfPages ? (
                      <Button
                        variant="investor"
                        text={t('older_blog_posts')}
                        onClick={() => {
                          const nextPage = Math.min(activePage + 1, numberOfPages)
                          window.scrollTo({
                            top: 0,
                            behavior: 'smooth',
                          })
                          setActivePage(nextPage)
                        }}
                      />
                    ) : (
                      <div />
                    )}
                  </div>
                )}

                {siloMostPopularBlogs?.popularBlog?.length && !writerId && !selectedCategory && (
                  <>
                    <h2 className="max-tab:mobile_TitleMedium_Semibold max-desktop:tab_title_medium_bold title_medium_bold mb-[25px] mt-[60px] desktop:mb-[40px] desktop:mt-[80px]">
                      {siloMostPopularBlogs?.title}
                    </h2>
                    <div className={styles.relatedBlogsContainer}>
                      {siloMostPopularBlogs?.popularBlog?.map((blog) => (
                        <div key={blog._id}>
                          <RelatedBlogs
                            blog={blog.blog}
                            basePath={basePath}
                            button={blog.button}
                            path="blog"
                          />
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className={styles.sidebarContainer}>
                <HubSpotSignupForm
                  formId={page?.signUpForm?.formId || ''}
                  title={page.signUpForm?.title || ''}
                />

                <BlogSideMenu
                  categoriesWithCount={categoriesWithCount}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                />
              </div>
            </div>
          )}
        </Container>

        {!writerId && !selectedCategory && resourceBottomPanel && (
          <div className="mt-[40px] desktop:mt-[80px]">
            <ResourceBottomPanel panel={resourceBottomPanel} />
          </div>
        )}
      </Layout>
    </>
  )
}
