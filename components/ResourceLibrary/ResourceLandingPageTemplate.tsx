import { Button, Container, Layout, Title } from 'components'
import { AnimatePresence, motion } from 'framer-motion'
import { BlogLandingPageProps } from 'lib/types'
import { useEffect, useState } from 'react'
import usePageType from '@/hooks/usePageType'
import { useI18n } from '@/utils/i18n'

import FeaturedBlog from '../Blog/FeaturedBlog'
import RelatedBlogs from '../Blog/RelatedBlogs'
import Seo from '../Seo'
import ResourceSideMenu, {
  filterBlogsByCategoryAndYear,
  getCategoriesWithCount,
  getFilteredBlogsUnique,
  getUniqueCategories,
} from './ResourceSideMenu'

// Centralized style definitions
const styles = {
  layoutContainer:
    'flex gap-[50px] tab:gap-[72px]  mb-[64px] desktop:mb-[144px] flex-col desktop:flex-row ',
  contentContainer: 'w-full desktop:w-[64%]',
  pageTitle:
    'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-[20px] desktop:mb-[40px] mt-[8px]',
  relatedBlogsContainer:
    'mt-[35px] desktop:mt-[60px] grid grid-cols-1 desktop:grid-cols-2 gap-y-[40px] desktop:gap-y-[60px] gap-x-[40px] w-[100%]',
  sidebarContainer: 'flex flex-col w-full desktop:w-[36%]',
}

export default function ResourceLandingPageTemplate({
  preview,
  loading,
  content,
  navigation,
}: BlogLandingPageProps) {
  const { isManagedServices, isConsulting } = usePageType()
  const { shared, consulting, outsourcing } = content
  const { resourceLibrary } = shared
  const sharedResourceLandingPage = shared.resourceLibrary
  const individualResourceLandingPage = isConsulting
    ? consulting?.resourceLibrary
    : outsourcing?.resourceLibrary
  const { t } = useI18n()
  const basePath = isManagedServices ? 'managed-services' : isConsulting ? 'consulting' : ''

  const page = {
    ...sharedResourceLandingPage,
    ...Object.keys(individualResourceLandingPage || {}).reduce(
      (acc: Record<string, any>, key: string) => {
        acc[key] =
          individualResourceLandingPage[key as keyof typeof resourceLibrary] ??
          sharedResourceLandingPage[key as keyof typeof resourceLibrary]
        return acc
      },
      {},
    ),
  }
  const [activePage, setActivePage] = useState(1)
  const { itemsPerPage, featuredResource, relatedBlogs, seo } = page
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const filteredBlogsUnique = getFilteredBlogsUnique(relatedBlogs)
  const uniqueCategories = getUniqueCategories(filteredBlogsUnique)
  const categoriesWithCount = getCategoriesWithCount(filteredBlogsUnique, uniqueCategories)
  const filteredBlogs = filterBlogsByCategoryAndYear(relatedBlogs, selectedCategory)

  const featuredResourceId = featuredResource?.resource?._id
  const paginatedResources =
    !selectedCategory && featuredResourceId
      ? filteredBlogs.filter((resource) => resource._id !== featuredResourceId)
      : filteredBlogs

  const numberOfPages = Math.ceil(paginatedResources.length / itemsPerPage)
  const visibleItems = paginatedResources.slice(
    (activePage - 1) * itemsPerPage,
    activePage * itemsPerPage,
  )
  useEffect(() => {
    setActivePage(1)
  }, [selectedCategory])

  const fadeInVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }
  return (
    <>
      <Seo seo={seo} />
      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container
          navigationTitle={selectedCategory ? t('back_to_resource_library') : undefined}
          link={selectedCategory ? `/${basePath}/resources/resource-library` : undefined}
        >
          {preview && !page ? (
            <Title>Loading…</Title>
          ) : (
            <div className={styles.layoutContainer}>
              {/* Content Section */}
              <div className={styles.contentContainer}>
                <div>
                  {selectedCategory
                    ? `${t('resources_for')} ${
                        filteredBlogsUnique.find((cat) => cat.slug === selectedCategory)?.name ||
                        'this category'
                      }`
                    : ''}
                  <h1 className={styles.pageTitle}> {page.title}</h1>
                </div>

                {!selectedCategory && featuredResource && activePage === 1 && (
                  <FeaturedBlog
                    blog={featuredResource.resource}
                    page={page}
                    button={featuredResource.button}
                    path="resource-library"
                  />
                )}

                <AnimatePresence mode="wait">
                  {filteredBlogs && (
                    <motion.div
                      key={`${selectedCategory}-${activePage}`}
                      className={styles.relatedBlogsContainer}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      variants={fadeInVariants}
                      transition={{ duration: 0.8 }}
                    >
                      {visibleItems.map((resource) => (
                        <RelatedBlogs
                          key={resource._id}
                          blog={resource}
                          path="resource-library"
                          basePath={basePath}
                        />
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {numberOfPages > 1 && (
                  <div className="mt-[40px] flex flex-col justify-between gap-[25px] min-[600px]:mt-[50px] min-[600px]:flex-row min-[600px]:gap-[50px] desktop:mt-[100px]">
                    {activePage > 1 ? (
                      <Button
                        text={t('newer_resources')}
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
                        text={t('older_resources')}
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
              </div>

              <div className={styles.sidebarContainer}>
                <ResourceSideMenu
                  categoriesWithCount={categoriesWithCount}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                />
              </div>
            </div>
          )}
        </Container>
      </Layout>
    </>
  )
}
