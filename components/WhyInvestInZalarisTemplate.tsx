import { Container, Layout, Wysiwyg } from 'components'
import Image from 'next/image'
import { WhyInvestInZalarisProps } from '@/pages/about/investors/why-invest-in-zalaris'

import Seo from './Seo'

const styles = {
  productContainer: 'mb-[60px] ',
  productImage: 'w-full desktop:w-[79.5%] h-[457px]',
  productTitle:
    'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-[24px] desktop:mb-[43px] ',
  textContainer: 'mb',
}

export default function WhyInvestInZalarisTemplate(props: WhyInvestInZalarisProps) {
  const { preview, navigation, loading, page } = props

  return (
    <>
      <Seo seo={page.seo} />
      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !page ? (
            <h5>Loading…</h5>
          ) : (
            <>
              <div className={styles.productContainer}>
                <h1 className={styles.productTitle}>{page.title}</h1>

                {page.image && (
                  <div className={styles.productImage}>
                    <Image
                      src={page.image}
                      width={0}
                      height={0}
                      sizes="100vw"
                      alt={page.alt}
                      className="h-full w-full rounded-[10px] object-cover"
                    />
                  </div>
                )}
                <div className="mt-[24px] w-full desktop:mt-[43px] desktop:w-[72%]">
                  <Wysiwyg content={page.content as any} />
                </div>
              </div>
            </>
          )}
        </Container>
      </Layout>
    </>
  )
}
