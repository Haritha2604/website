import { Container, Layout, SidebarLayout, Wysiwyg } from 'components'
import Image from 'next/image'
import { WhyInvestInZalarisProps } from '@/pages/about/investors/why-invest-in-zalaris'

import Seo from './Seo'

const styles = {
  productContainer: 'mb-[60px] ',
  productImage: 'w-[79.5%] h-[457px]',
  productTitle:
    'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-[26px] desktop:mb-[52px]',
  textContainer: 'mb',
}

export default function DebtFinancingTemplate(props: WhyInvestInZalarisProps) {
  const { preview, navigation, loading, page } = props

  return (
    <>
      <Seo seo={page.seo} />
      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !page ? (
            <h5>Loading…</h5>
          ) : (
            <SidebarLayout
              menu={[
                {
                  text: 'Share Price and Information',
                  slug: 'https://live.euronext.com/en/product/equities/no0010708910-xosl',
                  navigationType: 'external',
                },
                {
                  text: 'Major Shareholders',
                  slug: '/about/investors/share-information/major-shareholders',
                  navigationType: 'external',
                },
                {
                  text: 'Board and Management Shareholdings',
                  slug: '/about/investors/share-information/board-management-shareholdings',
                  navigationType: 'external',
                },
                {
                  text: 'Debt Financing',
                  slug: '/about/investors/share-information/debt-financing',
                  navigationType: 'external',
                },
              ]}
              title="Share and Debt"
              disableHighlightTitle={true}
            >
              <div className={styles.productContainer}>
                <h1 className={styles.productTitle}>{page.title}</h1>

                {page.image && (
                  <div className={styles.productImage}>
                    <Image
                      src={page.image}
                      width={0}
                      height={0}
                      sizes="100vw"
                      alt={page.title}
                      className="h-full w-full rounded-[10px] object-cover"
                    />
                  </div>
                )}
                <div className="mt-[24px] desktop:mt-[43px] desktop:w-[90.5%]">
                  <Wysiwyg content={page.content as any} />
                </div>
              </div>
            </SidebarLayout>
          )}
        </Container>
      </Layout>
    </>
  )
}
