import { Container, Layout, Title } from 'components'
import { AlliancesPartnersTemplateProps } from 'lib/types'
import Image from 'next/image'

import Seo from '../Seo'

const styles = {
  container: 'mt-[80px]',
  title: 'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title ',
  text: 'w-full desktop:w-[80%] mt-[20px] desktop:mt-[32px]',
  paragraph: 'mobile_Ingress tab:ingress',
  cardContainer:
    'mt-[52px] mb-[32px] flex flex-col desktop:flex-row  w-full desktop:w-[80%] gap-[25px] desktop:gap-[40px] items-center  justify-center',
  imageContainer: 'desktop:max-w-[315px] w-full',
  Image: 'w-full desktop:max-h-[216px] object-cover rounded-[10px]',
  contentContainer: 'desktop:w-[70%] w-full',
  cardTitle: 'main_text_big_semibold mb-[15px]',
}

export default function AlliancesPartnersPageTemplate(props: AlliancesPartnersTemplateProps) {
  const { preview, loading, page, navigation } = props

  return (
    <>
      <Seo seo={page.seo} />
      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !page ? (
            <Title>Loading…</Title>
          ) : (
            <>
              <section className={styles.container}>
                <h5 className={styles.title}>{page.title}</h5>
                <div className={styles.text}>
                  <p className={styles.paragraph}>{page.description}</p>
                </div>
              </section>

              <section>
                {page?.partnerArray?.map((card, index) => (
                  <div key={index} className={styles.cardContainer}>
                    <div className={styles.imageContainer}>
                      <Image
                        src={card.image}
                        className={styles.Image}
                        width={0}
                        height={0}
                        sizes="100vw"
                        alt={card.alt || 'Partner Image'}
                      />
                    </div>
                    <div className={styles.contentContainer}>
                      <h2 className={styles.cardTitle}>{card.title}</h2>
                      <p>{card.description}</p>
                    </div>
                  </div>
                ))}
              </section>
            </>
          )}
        </Container>
      </Layout>
    </>
  )
}
