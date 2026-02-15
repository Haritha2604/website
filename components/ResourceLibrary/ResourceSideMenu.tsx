'use client'
import { Blog } from 'lib/types'
import { useRouter, useSearchParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import usePageType from '@/hooks/usePageType'
import { useI18n } from '@/utils/i18n'

interface SidebarProps {
  categoriesWithCount: {
    _id: string
    name: string
    slug: string
    count: number
  }[]
  selectedCategory: string | null
  setSelectedCategory: (category: string | null) => void
}

const styles = {
  container: '',
  title: 'main_text_big_semibold mb-[16px]',
  link: 'button_medium flex px-[12px] py-[6px]  justify-center items-center rounded-[100px] text-dark_blue border-solid border border-[#b8ebff] relative z-[4]',
  buttonActive: 'text-orange',
  buttonContainer: 'flex flex-wrap gap-[20px]',
}

const ResourceSideMenu: React.FC<SidebarProps> = ({
  categoriesWithCount,
  selectedCategory,
  setSelectedCategory,
}) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [initialCategory, setInitialCategory] = useState<string | null>(null)
  const { t } = useI18n()
  const { isManagedServices, isConsulting } = usePageType()

  const basePath = isManagedServices ? 'managed-services' : isConsulting ? 'consulting' : ''

  useEffect(() => {
    const categoryFromUrl = searchParams?.get('category')

    setInitialCategory(categoryFromUrl || null)

    setSelectedCategory(categoryFromUrl || null)
  }, [searchParams, setSelectedCategory])

  const handleCategoryClick = (categorySlug: string) => {
    const newCategory = categorySlug === selectedCategory ? null : categorySlug
    setSelectedCategory(newCategory)

    const params = new URLSearchParams(searchParams?.toString())
    if (newCategory) {
      params.set('category', newCategory)
    } else {
      params.delete('category')
    }
    params.delete('writerId')

    router.push(`/${basePath}/resources/resource-library?${params.toString()}`, {
      scroll: false,
    })
  }

  const sortedCategories = [...(categoriesWithCount || [])].sort(
    (a, b) => (b.count || 0) - (a.count || 0),
  )

  return (
    <div className={styles.container}>
      <div>
        <h2 className={styles.title}>{t('filter_by_categories')}</h2>
        <div className={styles.buttonContainer}>
          {sortedCategories.map((category) => (
            <button
              key={category._id}
              onClick={() => handleCategoryClick(category.slug)}
              className={`${styles.link} ${selectedCategory === category.slug ? styles.buttonActive : ''}`}
            >
              {category.name || 'This Category'}
              {'  '} ( {category.count || 0} )
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ResourceSideMenu

// helper functions

export const getFilteredBlogsUnique = (blogs: Blog[] | undefined | null) => {
  if (!blogs) return []
  return blogs.flatMap((blog) =>
    Array.isArray(blog?.categories) ? blog.categories : blog?.categories ? [blog.categories] : [],
  )
}

export const getUniqueCategories = (filteredBlogsUnique: any[] | undefined | null) => {
  const list = filteredBlogsUnique || []
  return [...new Map(list.map((category) => [category?._id, category])).values()]
}

export const getCategoriesWithCount = (
  filteredBlogsUnique: any[] | undefined | null,
  uniqueCategories: any[] | undefined | null,
) => {
  const list = filteredBlogsUnique || []
  const uniques = uniqueCategories || []
  return uniques.map((category) => {
    const count = list.filter((cat) => cat?._id === category?._id).length
    return { ...category, count }
  })
}

export const filterBlogsByCategoryAndYear = (
  blogs: any[] | undefined | null,
  selectedCategory: string | null,
) => {
  const list = blogs || []
  return list.filter((relatedBlog) => {
    if (!relatedBlog) return false
    const blogCategories = Array.isArray(relatedBlog.categories)
      ? relatedBlog.categories
      : relatedBlog.categories
        ? [relatedBlog.categories]
        : []

    const isCategoryMatch =
      !selectedCategory ||
      blogCategories.some((category: { slug: string }) => category?.slug === selectedCategory)

    return isCategoryMatch
  })
}
