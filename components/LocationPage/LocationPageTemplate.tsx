import {
  Accordion,
  Button,
  Container,
  FaqSection,
  Header,
  Item,
  Layout,
  SidebarMenu,
  Wysiwyg,
} from 'components'
import type { LocationPageTemplateProps } from 'lib/types'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

import Seo from '../Seo'
import SidebarLayoutOffices from '../SidebarLayoutOffices'
import Accreditation from './Accreditation'
import ContactPeople from './ContactPeople'
import KeyClients from './KeyClients'
import Offices from './Offices'

export default function LocationPageTemplate(props: LocationPageTemplateProps) {
  const pathname = usePathname()
  const { preview, loading, content, navigation, offices } = props
  const { location, contactPeople, about, image, alt, seo } = content
  const locationsForSidebarMenu: SidebarMenu[] = offices.offices.map((location) => {
    const cleanSlug = location.slug.replace(/^offices\//, '')

    return {
      text: location.location,
      slug: `/offices/${cleanSlug}`,
      navigationType: 'external',
    }
  })

  const allSlugs = locationsForSidebarMenu.map((location) => location.slug)
  const styles = {
    accordion: 'pt-[20px] tab:pt-[35px] pb-[20px] tab:pb-[35px] border-b-2',
    addressContainer: 'flex gap-[30px] mt-4',
    button: 'mt-[13px]',
    accordionMargin: 'mt-[20px]',
  }
  if (!content) return null

  return (
    <>
      <Seo seo={seo} />
      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !content ? (
            <h1>Loading…</h1>
          ) : (
            <>
              <Header title={location.toUpperCase()} />
              <SidebarLayoutOffices
                menu={locationsForSidebarMenu}
                title="Offices"
                disableHighlightTitle
              >
                <Image
                  src={image}
                  width={0}
                  height={0}
                  sizes="100vw"
                  alt={alt || 'Location Page Image'}
                  className="min-h-[160px] w-full object-cover tab:h-auto"
                />
                <div className={styles.accordionMargin}>
                  <Accordion defaultActiveIndex={0}>
                    {contactPeople && (
                      <Item title="Contact People" style={styles.accordion}>
                        <ContactPeople {...contactPeople} />
                      </Item>
                    )}

                    {offices && (
                      <Item title="Offices" style={styles.accordion}>
                        <Offices {...content} />
                      </Item>
                    )}

                    {about && (
                      <Item title="About" style={styles.accordion}>
                        <Wysiwyg content={about as any} />
                      </Item>
                    )}

                    {content.keyClients && (
                      <Item title="Key Clients" style={styles.accordion}>
                        <KeyClients {...content} />
                      </Item>
                    )}

                    {content.productServices && (
                      <Item title="Products and Services" style={styles.accordion}>
                        {content.productServices.map((service, index) => (
                          <div className={styles.button} key={index}>
                            <Button
                              link={service?.button?.link}
                              text={service?.button?.text?.customText}
                            />
                          </div>
                        ))}
                      </Item>
                    )}

                    {content.accreditations && (
                      <Item title="Accreditation" style={styles.accordion}>
                        <Accreditation {...content} />
                      </Item>
                    )}

                    {content.publications && (
                      <Item title="Publications" style={styles.accordion}>
                        {content.publications.map((publication, index) => (
                          <div className={styles.button} key={index}>
                            <Button
                              link={publication?.button?.link}
                              text={publication?.button?.text?.customText}
                            />
                          </div>
                        ))}
                      </Item>
                    )}
                  </Accordion>
                </div>
              </SidebarLayoutOffices>
              {content.hasFAQPanel && content.faqSection?.questionsItems?.length && (
                <section className="mt-[40px]">
                  <FaqSection data={content.faqSection} />
                </section>
              )}
            </>
          )}
        </Container>
      </Layout>
    </>
  )
}
