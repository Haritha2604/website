import { RelatedContentPanelTypes } from 'lib/types'
import React from 'react'
import usePageType from '@/hooks/usePageType'
import { useI18n } from '@/utils/i18n'

import Button from './Button'

const styles = {
  container: 'flex flex-col items-start',
  sectionTitle:
    'max-tab:main_text_title_small_semibold max-desktop:tab_main_text_big_medium main_text_big_medium ',
  blogContainer: 'flex flex-col items-start mt-[24px] desktop:mt-[40px]',
  blogLabel: 'mobile_Text_Semibold desktop:main_text_medium  text-[#999999]',
  blogTitle:
    'max-tab:main_text_title_small_semibold max-desktop:tab_main_text_big_medium main_text_big_medium mt-[8px] desktop:mt-[10px] mb-[16px] desktop:mb-[20px]',
  firstChild: 'flex flex-col items-start  mt-[28px]',
}

const RelatedContentPanel: React.FC<{ content: RelatedContentPanelTypes }> = ({ content }) => {
  const { isCorporate, isManagedServices, isConsulting, isWhoWeServe } = usePageType()
  const { t } = useI18n()
  if (!content?.contentItems?.length) return null

  const basePath =
    isManagedServices || isWhoWeServe || isCorporate
      ? 'managed-services'
      : isConsulting
        ? 'consulting'
        : ''

  return (
    <div className={styles.container}>
      <p className={styles.sectionTitle}>{t('related_content')}</p>

      {content.contentItems.map((item, index) => {
        switch (item.contentType) {
          case 'file':
            return (
              item.attachFile && (
                <div key={index} className={index === 0 ? styles.firstChild : styles.blogContainer}>
                  <h3 className={styles.blogLabel}>{item.type?.toUpperCase() || 'FILE'}</h3>
                  <h3 className={styles.blogTitle}>{item.fileTitle}</h3>
                  <Button text={t('read_more')} link={item.attachFile.fileUrl} />
                </div>
              )
            )

          case 'blog':
            return (
              item.blogReference && (
                <div key={index} className={styles.blogContainer}>
                  <h3 className={styles.blogLabel}>{item.type?.toUpperCase() || 'BLOG'}</h3>
                  <span className={styles.blogTitle}>{item.blogReference.title}</span>
                  <Button
                    text={t('read_more')}
                    link={`/${basePath}/resources/blog/${item.blogReference.slug}`}
                  />
                </div>
              )
            )

          case 'webinar':
            return (
              item.webinarReference && (
                <div key={index} className={styles.blogContainer}>
                  <h3 className={styles.blogLabel}>{item.type?.toUpperCase() || 'WEBINAR'}</h3>
                  <span className={styles.blogTitle}>{item.webinarReference.title}</span>
                  <Button
                    text={t('watch_now')}
                    link={`/${basePath}/resources/events-webinars/${item.webinarReference.slug}`}
                  />
                </div>
              )
            )

          default:
            return null
        }
      })}
    </div>
  )
}

export default RelatedContentPanel
