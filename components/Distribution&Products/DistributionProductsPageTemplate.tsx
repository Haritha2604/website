import { Container, Layout, Title, Wysiwyg } from 'components'
import Seo from 'components/Seo'
import { DistributionProductsTemplateProps } from 'lib/types'
import Image from 'next/image'

import DistributionPanel from './DistributionPanel'

const styles = {
  container: '',
  text: 'w-full desktop:w-[85%]',
  content: 'mt-[26px] desktop:mt-[52px]',
  imageContainer: ' w-[100%]',
  contentContainer: 'desktop:w-[50%] w-[100%]',
  title: 'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-[32px]',
  description: 'mt-[32px] mb-[32px]',
  paragraph: 'mobile_Ingress desktop:ingress mt-[16px] desktop:mt-[32px]',
}

export default function DistributionProductsPageTemplate(props: DistributionProductsTemplateProps) {
  const { preview, loading, page, navigation } = props

  return (
    <>
      <Seo seo={page?.seo} />
      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !page ? (
            <Title>Loading…</Title>
          ) : (
            <>
              <section className={styles.container}>
                <h1 className={styles.title}>{page.title}</h1>

                <div className={styles.imageContainer}>
                  <Image
                    src={page.image}
                    width={0}
                    height={0}
                    sizes="100vw"
                    alt={page.alt}
                    className="h-auto w-full rounded-[10px] object-cover object-top desktop:max-h-[460px]"
                  />
                </div>
                <div className={styles.text}>
                  <p className={styles.paragraph}>{page.description}</p>
                  <div className={styles.content}>
                    <Wysiwyg content={page.content as any} />
                  </div>
                </div>
              </section>

              <section>
                {page?.topLevelPanel?.map((card, _i) => {
                  const id = card.contentSection.slug

                  return <DistributionPanel key={_i} {...card} id={id} />
                })}
              </section>
            </>
          )}
        </Container>
      </Layout>
    </>
  )
}
