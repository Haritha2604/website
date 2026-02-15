import { Button, Container, Layout, Title, Wysiwyg } from 'components'
import Seo from 'components/Seo'
import { format } from 'date-fns'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import buildUrl from 'utils/buildUrl'
import { getSocialShareUrls } from 'utils/socialShare'
import { useI18n } from '@/utils/i18n'

import { AnnouncementTemplateProps } from '../lib/types'

const styles = {
  container:
    'flex justify-between desktop:flex-row flex-col py-[20px]  desktop:py-[60px] gap-[30px] desktop:gap-[60px]',
  leftColumn: {
    container: 'min-w-[52%]',
    heading: 'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-[32px]',
    image: 'w-[100%] mb-[30px] desktop:mb-[52px] object-cover rounded-[10px]',
    ingress: 'mobile_Ingress tab:ingress mb-[20px]',
    article: 'flex flex-col gap-[20px]',
    dateAndSocial: {
      container: 'flex justify-between items-center my-[32px]',
      date: 'text-dark_blue main_text_medium',
      social: 'flex gap-[20px] items-center',
      logoWidthHeight: 20,
    },
  },
  rightColumn: {
    container: 'min-w-[30%]  ',
    cardContainer: 'flex flex-col gap-[20px] p-[20px] tab:p-[40px] rounded-lg',
    title: 'button_semibold text-dark_blue uppercase w-full text-left',
    article: 'flex flex-col gap-[20px]',
  },
}

export default function AnnouncementTemplate({
  preview,
  loading,
  slug,
  leftColumn,
  rightColumn,
  navigation,
}: AnnouncementTemplateProps) {
  const isSlugWithParams = (
    page: string,
  ): page is
    | 'company-announcement'
    | 'news'
    | 'shareholder_center'
    | 'article'
    | 'webinar'
    | 'customerStories' => {
    return [
      'company-announcement',
      'news',
      'shareholder_center',
      'article',
      'webinar',
      'customerStories',
    ].includes(page)
  }
  const { heading, content, imageUrl = undefined, intro, date } = leftColumn
  const { relatedContents } = rightColumn
  const router = useRouter()
  const canonicalUrl = `${process.env.NEXT_PUBLIC_BASE_URL}${router.asPath}`
  const { facebook: facebookShareUrl, linkedin: linkedInShareUrl } =
    getSocialShareUrls(canonicalUrl)
  // const [hydrated, setHydrated] = useState(false)
  const { t } = useI18n()
  // useEffect(() => {
  //     setHydrated(true)
  // }, [])

  // if (!hydrated) {
  //     return null
  // }

  return (
    <>
      <Seo
        seo={{
          title: heading,
          description: intro,
          image: { url: imageUrl } as any,
          canonicalUrl: '',
        }}
      />
      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !content ? (
            <Title>Loading…</Title>
          ) : (
            <div className={styles.container}>
              <div className={styles.leftColumn.container}>
                <h1 className={styles.leftColumn.heading}>{heading}</h1>
                <div className={styles.leftColumn.dateAndSocial.container}>
                  {date && (
                    <p className={styles.leftColumn.dateAndSocial.date}>
                      {format(new Date(date), 'dd MMMM yyyy HH:mm')}
                    </p>
                  )}
                  <div className={styles.leftColumn.dateAndSocial.social}>
                    <div
                      className=""
                      data-href={canonicalUrl}
                      data-layout="button"
                      data-size="large"
                    >
                      <Link
                        target="_blank"
                        href={facebookShareUrl}
                        className="fb-xfbml-parse-ignore"
                        rel="noopener noreferrer"
                      >
                        <Image
                          src="/logo/socialmedia_fb.svg"
                          alt="share on Facebook"
                          width={styles.leftColumn.dateAndSocial.logoWidthHeight}
                          height={styles.leftColumn.dateAndSocial.logoWidthHeight}
                        />
                      </Link>
                    </div>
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

                {imageUrl && (
                  <Image
                    width={789}
                    height={423}
                    src={imageUrl}
                    alt={heading || ''}
                    className={styles.leftColumn.image}
                  />
                )}
                <h2 className={styles.leftColumn.ingress}>{intro}</h2>

                <Wysiwyg content={content as any} />
                <MyComponent content={content as any} />
              </div>
              <div className={styles.rightColumn.container}>
                <div
                  className={styles.rightColumn.cardContainer}
                  style={{
                    boxShadow: '0px 0px 6px 0px rgba(0, 0, 0, 0.25)',
                  }}
                >
                  <h4 className={styles.rightColumn.title}>{t('related_articles')}</h4>
                  {relatedContents &&
                    relatedContents.length > 0 &&
                    relatedContents.map((content) => (
                      <Button
                        key={content.Title}
                        text={content.Title}
                        textColor="main_text"
                        link={
                          isSlugWithParams(slug)
                            ? buildUrl({
                                page: slug === 'news' ? 'newsDetail' : slug,
                                params: {
                                  title: content.Title,
                                  encryptedId: content.EncryptedId,
                                },
                              })
                            : buildUrl({
                                page: slug,
                              })
                        }
                      />
                    ))}
                </div>
              </div>
            </div>
          )}
        </Container>
      </Layout>
    </>
  )
}

const MyComponent = ({ content }: { content: string }) => {
  const modifiedContent = content

    .replace(/<p>/g, '<p style="margin-top: 20px;">')

    .replace(/<ul>/g, '<ul style="padding-left: 20px; margin-top: 10px;">')

    .replace(
      /<a\s/g,
      '<a style="color: #004F9E; font-weight: bold; text-decoration: none !important;" ',
    )

    .replace(/<li>/g, '<li style="padding: 10px 0; list-style-type: disc; font-size: 18px; ">')

    .replace(/<span>/g, '<span style="display: inline;">')

  return (
    <div
      dangerouslySetInnerHTML={{
        __html: modifiedContent,
      }}
    />
  )
}
