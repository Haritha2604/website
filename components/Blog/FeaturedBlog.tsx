import { Blog, ButtonType } from 'lib/types'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { useI18n } from '@/utils/i18n'

import Button from '../Button'
import { DateComponent } from '../Date'
import ReadingTime from '../ReadingTime'
// import ReadingTime from '../ReadingTime'

type Page = {
  title?: string
}

type FeaturedBlogProps = {
  blog: Blog
  page: Page
  button: ButtonType
  path: string
}

const styles = {
  featuredBlogsContainer: 'mb-[60px] group',
  featuredBlogImageContainer:
    'relative overflow-hidden w-full h-auto desktop:h-[360px]  mb-[20px] rounded-[10px]',
  featuredBlogImage:
    'w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 group-focus-visible:scale-110 rounded-[10px]',
  featuredBlogDetails: 'flex gap-[16px] flex-col',
  featuredBlogLeft: 'w-full ',
  featuredBlogRight: 'w-full ',
  featuredBlogTitle:
    'title_small_semibold mb-[15px] underline transition-[text-decoration] duration-300 decoration-transparent group-hover:decoration-current group-focus-visible:decoration-current',
  featuredBlogDescription:
    'max-tab:mobile_main_text_big_regular max-desktop:tab_main_text_big_regular main_text_big_regular mb-[16px]',
  relatedBlogsContainer: 'mt-4 grid grid-cols-2 gap-[40px] w-[100%]',
  blogTagContainer: 'flex gap-[12px]  mb-[12px]',
  blogTags: 'inline-block px-[12px] py-[6px] text-button_medium bg-additional_blue rounded-full',
}

const FeaturedBlog: React.FC<FeaturedBlogProps> = ({ blog, page, button, path }) => {
  const [hydrated, setHydrated] = useState(false)
  const { t } = useI18n()
  useEffect(() => {
    setHydrated(true)
  }, [])

  if (!hydrated) {
    return null
  }
  return (
    <>
      <Link href={`${path}/${blog?.slug}`} className={styles.featuredBlogsContainer}>
        {blog?.categories?.name ? (
          <div className="mb-[12px] flex gap-[12px]">
            <span className="text-button_medium inline-block rounded-full bg-additional_blue px-[12px] py-[6px]">
              {blog.categories.name}
            </span>
          </div>
        ) : (
          <div className="mt-[65px]"></div>
        )}
        <div className={styles.featuredBlogImageContainer}>
          {blog?.heroImage?.url ? (
            <Image
              src={blog.heroImage.url}
              alt={blog?.heroImage.alt || 'featured blog image'}
              width={686}
              height={360}
              sizes="100vw"
              className={styles.featuredBlogImage}
            />
          ) : (
            <div className="h-full w-full bg-gray-200" />
          )}
        </div>

        <div className={styles.featuredBlogDetails}>
          <div className={styles.featuredBlogLeft}>
            <h3 className={styles.featuredBlogTitle}>{blog?.title || 'Untitled Blog'}</h3>
            {blog?.date && (
              <p>
                <span>
                  <DateComponent dateString={blog.date} />
                </span>
                <span className="ml-2">·</span>
                <span className="ml-2">
                  {ReadingTime(blog.characterCount || blog.textContent || blog.mainContent)}
                </span>
              </p>
            )}
          </div>
          {blog?.description && (
            <div className={styles.featuredBlogRight}>
              <p className={styles.featuredBlogDescription}>{blog.description}</p>
              <Button text={t('read_more')} link={`${path}/${blog?.slug}`} />
            </div>
          )}
        </div>
      </Link>
    </>
  )
}

export default FeaturedBlog
