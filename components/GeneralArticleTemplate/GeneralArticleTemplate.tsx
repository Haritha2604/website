import { Container, Layout, Title, Wysiwyg } from 'components'
import Seo from 'components/Seo'
import { GeneralArticleProps } from 'lib/types'
import Image from 'next/image'
import { useEffect, useState } from 'react'

import HubSpotOurPolicies from '../HubspotForm/HubSpotOurPolicies'
import SidebarLayout from '../SidebarLayout'

const styles = {
  container: '',

  leftColumn: {
    container: '  ',
    heading:
      'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-[20px] desktop:mb-[32px]',
    content: 'text-lg',
    image: 'w-full desktop:h-[460px] h-auto mb-[32px] object-cover rounded-[10px]',
  },
}

export default function GeneralArticleTemplate({
  preview,
  loading,
  leftColumn,
  rightColumn,
  navigation,
  sidebarMenus,
  seo,
}: GeneralArticleProps) {
  const { heading, content, imageUrl = undefined, hasHubspotForm, hubSpotForm } = leftColumn
  if (rightColumn != undefined) {
    const { relatedArticles } = rightColumn
  }

  // const [hydrated, setHydrated] = useState(false)
  // console.log('GeneralArticleTemplate', seo)

  // useEffect(() => {
  //     setHydrated(true)
  // }, [])

  // if (!hydrated) {
  //     return null
  // }

  return (
    <>
      <Seo seo={seo} />
      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !content ? (
            <Title>Loading…</Title>
          ) : (
            <SidebarLayout
              menu={sidebarMenus?.menu?.map((menu) => ({
                text: menu.title,
                slug: menu.slug,
                navigationType: 'external',
              }))}
              title={sidebarMenus.title}
              disableHighlightTitle={true}
            >
              <div className={styles.leftColumn.container}>
                <h1 className={styles.leftColumn.heading}>{heading}</h1>

                {imageUrl && (
                  <Image
                    width={0}
                    height={0}
                    sizes="100vw"
                    src={imageUrl || ''}
                    alt={heading || ''}
                    className={styles.leftColumn.image}
                  />
                )}
                <div className="w-full desktop:w-[90.5%]">
                  <Wysiwyg content={content as any} />
                  {hasHubspotForm && hubSpotForm && (
                    <HubSpotOurPolicies
                      formId={hubSpotForm.formId}
                      buttonTitle={hubSpotForm.buttonTitle}
                      title={hubSpotForm.title}
                    />
                  )}
                </div>
              </div>
            </SidebarLayout>
          )}
        </Container>
      </Layout>
    </>
  )
}
