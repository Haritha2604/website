import { Container, Cta, Layout, SidebarLayout, Wysiwyg } from 'components'
import Seo from 'components/Seo'
import {
  SustainabilityModuleTemplateProps,
  SustainabilityModuleType,
  SustainabilityType,
} from 'lib/types'
import Image from 'next/image'

const styles = {
  productContainer: 'mb-[60px] ',
  productText: 'w-[100%]',
  productImage: 'w-[100%] h-auto desktop:h-[457px] mb-[24px] desktop:mb-[43px]',
  text: 'w-full desktop:w-[90.5%]',
  productTitle:
    'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-[20px] desktop:mb-[32px]',
}

interface PageProps extends SustainabilityModuleTemplateProps {
  page: SustainabilityModuleType
  groups: SustainabilityType
}

export default function SustainabilityModuleTemplate(props: PageProps) {
  const { preview, navigation, loading, page, groups } = props
  groups.subSustainability.forEach((sub) => {
    sub.navigationType = 'external'
  })

  return (
    <>
      <Seo seo={page?.seo} />
      <Layout
        preview={preview}
        loading={loading}
        navigation={navigation}
        groups={groups.subSustainability}
        slug={groups?.slug}
      >
        <Container>
          {preview && !page ? (
            <h5>Loading…</h5>
          ) : (
            <>
              <SidebarLayout
                menu={groups?.subSustainability?.map((section) => ({
                  text: section?.title,
                  slug: section?.slug,
                  navigationType: 'external',
                }))}
                title="Sustainability"
                disableHighlightTitle
                variation={'managed-services'}
              >
                <div className={styles.productContainer}>
                  <h1 className={styles.productTitle}>{page.title}</h1>

                  <div className={styles.productText}>
                    <div className={styles.productImage}>
                      <Image
                        src={typeof page.image === 'string' ? page.image : ''}
                        width={0}
                        height={0}
                        sizes="100vw"
                        alt={page.alt}
                        className="h-full w-full rounded-[10px] object-cover"
                      />
                    </div>
                    <div className={styles.text}>
                      <Wysiwyg content={page.content as any} />
                    </div>
                  </div>

                  {page.cta && <Cta {...page.cta} />}
                </div>
              </SidebarLayout>
            </>
          )}
        </Container>
      </Layout>
    </>
  )
}
