import { Button, Container, Layout, Title, Wysiwyg } from 'components'
import Seo from 'components/Seo'
import { type SustainabilityTemplateProps } from 'lib/types'
import Image from 'next/image'
import removeSpaceSpecialCharacterAndToCamelCase from 'utils/removeSpaceSpecialCharacterAndToCamelCase'

import SustainabilityItem from './SustainabilityItem'

const styles = {
  container:
    'flex justify-between items-start gap-[22px] desktop:gap-[44px] mt-[80px] desktop:flex-row flex-col-reverse',
  text: 'desktop:w-[50%] w-[100%]',
  content: '',
  imageContainer: 'desktop:w-[50%] w-[100%]',
  image: 'h-auto desktop:h-[507px] w-full object-cover rounded-[10px]',
  imageWrapper: 'flex justify-center',
  title:
    'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-[14px] desktop:mb-[32px]',
  button: 'mt-[64px] mb-[40px]',
}

export default function SustainabilityPageTemplate(props: SustainabilityTemplateProps) {
  const { preview, loading, page, navigation } = props

  return (
    <>
      <Seo seo={page?.seo} />
      <Layout
        preview={preview}
        loading={loading}
        navigation={navigation}
        slug={page.slug}
        groups={page.subSustainability}
      >
        <Container>
          {preview && !page ? (
            <Title>Loading…</Title>
          ) : (
            <>
              <div className={styles.container}>
                <div className={styles.text}>
                  <div className={styles.content}>
                    <h5 className={styles.title}>{page.heroObject.title}</h5>
                    <Wysiwyg content={page.heroObject.content as any} />
                  </div>
                  <div className={styles.button}>
                    <Button
                      link={page?.heroObject?.button?.link}
                      text={page?.heroObject?.button?.text?.customText}
                      variant="primary"
                      isExternal={true}
                    />
                  </div>
                </div>
                <div className={styles.imageContainer}>
                  <div className={styles.imageWrapper}>
                    {page.heroObject.image && (
                      <Image
                        src={page.heroObject.image}
                        width={0}
                        height={0}
                        sizes="100vw"
                        className={styles.image}
                        alt={page.heroObject.alt || 'Sustainability Hero Image'}
                      />
                    )}
                  </div>
                </div>
              </div>
              {page?.subSustainability?.map((item, index) => {
                const id = removeSpaceSpecialCharacterAndToCamelCase(item.title)

                return <SustainabilityItem key={item._key} index={index} item={item} id={id} />
              })}
            </>
          )}
        </Container>
      </Layout>
    </>
  )
}
