import { Container, Layout, SidebarLayout, Title, Wysiwyg } from 'components'
import { CommonTemplateProps } from 'lib/types'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

import Seo from '../Seo'

const styles = {
  rightColumn: 'flex flex-col gap-[60px] desktop:w-[32%] w-[100%] ',
  title:
    'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-[20px] desktop:mb-[32px]',
  description: 'main_text_big_regular laptop:ingress  mb-[40px]',
  image: 'w-full desktop:h-[460px] h-auto mb-[32px] object-cover rounded-[10px]',
  contentContainer: 'desktop:w-[90.5%] min-h-[500px]',
}

export default function CommonTemplate({
  preview,
  loading,
  page,
  navigation,
}: CommonTemplateProps) {
  const pathname = usePathname()
  const {
    investorRelationPolicy,
    corporateGovernancePolicy,
    nominationCommittee,
    articlesAndAssociationsForZalarisASA,
    whistleblowingChannel,
    sidebarMenu,
  } = page

  let pageContent = null
  if (pathname?.includes('/investor-relation-policy')) {
    pageContent = investorRelationPolicy
  } else if (pathname?.includes('/corporate-governance-policy')) {
    pageContent = corporateGovernancePolicy
  } else if (pathname?.includes('/nomination-committee')) {
    pageContent = nominationCommittee
  } else if (pathname?.includes('/articles-and-associations')) {
    pageContent = articlesAndAssociationsForZalarisASA
  } else if (pathname?.includes('/whistleblowing-channel')) {
    pageContent = whistleblowingChannel
  } else return null

  const { leftColumn } = pageContent

  const { title, description, content, image, alt } = leftColumn

  return (
    <>
      <Seo seo={pageContent?.seo} />
      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !content ? (
            <Title>Loading…</Title>
          ) : (
            <SidebarLayout
              menu={sidebarMenu.menu?.map((menu) => ({
                text: menu.title,
                slug: menu.slug,
                navigationType: 'external',
              }))}
              title={sidebarMenu.title}
              disableHighlightTitle={true}
            >
              <section>
                <h1 className={styles.title}>{title}</h1>

                {image && (
                  <Image
                    className={styles.image}
                    src={image || ''}
                    width="0"
                    height="0"
                    sizes="100vw"
                    alt={alt || 'investor policy image'}
                  />
                )}
                <div className={styles.contentContainer}>
                  <h3 className={styles.description}>{description}</h3>
                  <Wysiwyg content={content as any} />
                </div>
              </section>
            </SidebarLayout>
          )}
        </Container>
      </Layout>
    </>
  )
}
