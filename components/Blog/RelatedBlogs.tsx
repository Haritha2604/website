import { Blog, ButtonType } from 'lib/types'
import Image from 'next/image'
import Link from 'next/link'
import { useI18n } from '@/utils/i18n'

import Button from '../Button'
import { DateComponent } from '../Date'
import ReadingTime from '../ReadingTime'

type RelatedBlogsProps = {
  blog: Blog
  basePath: string
  button?: ButtonType
  path?: string
}

const styles = {
  relatedBlogCard: 'w-full flex flex-col group',
  relatedBlogContent: 'flex flex-col h-full',
  relatedBlogImageContainer:
    'relative overflow-hidden w-full h-auto desktop:h-[176px]  mb-[16px] rounded-[10px]',
  relatedBlogImage:
    'w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 group-focus-visible:scale-110 rounded-[10px]',
  relatedBlogTitle:
    'title_small_semibold line-clamp-3 underline transition-[text-decoration] duration-300 decoration-transparent group-hover:decoration-current group-focus-visible:decoration-current',
  relatedBlogDate: 'mt-[12px] mb-[16px]',
  relatedBlogDescription:
    'max-tab:mobile_main_text_big_regular max-desktop:tab_main_text_big_regular main_text_big_regular mb-[15px] line-clamp-3',
  relatedBlogButton: 'flex justify-start mt-auto',
}

const RelatedBlogs: React.FC<RelatedBlogsProps> = ({ blog, basePath, path, button: _button }) => {
  const { t } = useI18n()

  const blogTitle = blog?.title?.trim() || 'Untitled Blog'
  const blogLink = `/${basePath}/resources/${path}/${blog?.slug}`
  const linkAriaLabel = `${t('read_more')} ${blogTitle}`
  const category = blog?.categories?.name

  return (
    <article className={styles.relatedBlogCard}>
      <div className={`${styles.relatedBlogContent} gap-[12px]`}>
        <div className="flex min-h-[38px] gap-[12px]">
          {category && (
            <span className="text-button_medium inline-block rounded-full bg-additional_blue px-[12px] py-[6px]">
              {category}
            </span>
          )}
        </div>

        <Link href={blogLink} aria-label={linkAriaLabel} className="flex flex-col gap-[12px]">
          <div className={styles.relatedBlogImageContainer}>
            {blog?.heroImage?.url ? (
              <Image
                src={blog.heroImage.url}
                alt={blog?.heroImage.alt || 'Related blog image'}
                width={330}
                height={176}
                sizes="(min-width: 1024px) 350px, 100vw"
                className={styles.relatedBlogImage}
              />
            ) : (
              <div className="h-full w-full bg-gray-200" />
            )}
          </div>

          <h3 className={styles.relatedBlogTitle}>{blog?.title || 'Untitled Blog'}</h3>
          {blog?.date && (
            <p className={styles.relatedBlogDate}>
              <span>
                <DateComponent dateString={blog.date} />
                <span className="ml-2">&middot;</span>
                <span className="ml-2">
                  {ReadingTime(blog?.characterCount || blog?.textContent || blog?.mainContent)}
                </span>
              </span>
            </p>
          )}
        </Link>

        <div className={styles.relatedBlogButton}>
          <Button text={t('read_more')} link={blogLink} ariaLabel={linkAriaLabel} />
        </div>
      </div>
    </article>
  )
}

export default RelatedBlogs
