import classNames from 'classnames'
import type { RelatedContent } from 'lib/types'
import Image from 'next/image'
import React from 'react'

import Button from './Button'

const styles = {
  container: 'rounded-lg opacity-90 bg-white py-6 px-10 flex flex-col items-left',
  title: 'buttons_semibold mb-[11px]',
  solution: 'text-dark_blue',
  service: 'text-orange',
  sap: 'text-main_text',
  serviceTitle: '',
  storiesTitle: 'mt-[25px]',
  contentTitle: 'pt-[20px] mt-[24px] border-t-[1px] border-main_text',
  fileContainer: 'flex gap-[10px] items-center',
  fileTitle: 'text-main_text',
  noMarginTop: 'mt-0',
  noBorder: 'border-0',
  noPaddingTop: 'pt-0',
}

type Variant =
  | 'solution'
  | 'service'
  | 'sap'
  | 'peoplehub'
  | 'managed-services'
  | 'consulting'
  | null

const CardRelatedCategoryGroup: React.FC<RelatedContent> = ({
  variants,
  service,
  story,
  content,
  title,
}) => {
  const hasService = !!(service.slug && service.name)
  const hasStory = !!(story.slug && story.name)

  return (
    <div className={styles.container} style={{ boxShadow: '0px 0px 6px 0px rgba(0, 0, 0, 0.25)' }}>
      {hasService && (
        <>
          {title ? (
            <p className={titleClass(variants, 'service')}>{title.toUpperCase()}</p>
          ) : (
            <p className={titleClass(variants, 'service')}>RELATED SERVICES</p>
          )}

          <Button variant="relatedContent" link={service.slug} text={service.name || ''} />
        </>
      )}
      {/* Related Stories */}
      {hasStory && (
        <>
          <p className={titleClass(variants, 'stories', hasService)}>RELATED CUSTOMER STORY</p>
          <Button variant="relatedContent" link={story.slug} text={story.name || ''} />
        </>
      )}
      {/* Related Content */}
      {content?.content && (
        <>
          <p className={titleClass(variants, 'content', hasService, hasStory)}>RELATED CONTENT</p>
          {/* download button */}
          <a className={styles.fileContainer} href={content?.attachFile?.fileUrl}>
            <p className={styles.fileTitle}>{content?.attachFile?.title}</p>
            {content?.attachFile?.fileUrl && (
              <Image src="/icons/download.svg" alt="Download" width={30} height={30} />
            )}
          </a>
          {content?.content?.slug && content.content.title && (
            <Button
              variant="relatedContent"
              link={content.content.slug}
              text={content.content.title || ''}
            />
          )}
        </>
      )}
    </div>
  )
}

const titleClass = (
  variants: Variant,
  type: string,
  hasService: boolean = false,
  hasStory: boolean = false,
) => {
  return classNames({
    [styles.title]: true,
    [styles.solution]: variants === 'solution',
    [styles.service]: variants === 'service',
    [styles.sap]: variants === 'sap',
    [styles.storiesTitle]: type === 'stories' && hasService,
    [styles.noMarginTop]: type === 'stories' && !hasService,
    [styles.contentTitle]: type === 'content' && (hasService || hasStory),
    [styles.noMarginTop]: type === 'content' && !hasService && !hasStory,
    [styles.noBorder]: type === 'content' && !hasService && !hasStory,
    [styles.noPaddingTop]: type === 'content' && !hasService && !hasStory,
    ['border-sap_yellow']: type === 'content' && variants === 'sap',
  })
}

export default CardRelatedCategoryGroup
