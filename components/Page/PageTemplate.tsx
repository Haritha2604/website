import { Container, Head, Layout, PageSection, Title, Wysiwyg } from 'components'
import type { PageTemplateProps } from 'lib/types'

export default function PageTemplate(props: PageTemplateProps) {
  const { preview, loading, page, navigation } = props

  return (
    <>
      <Head navigation={navigation} content={page} />

      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !page ? (
            <Title>Loading…</Title>
          ) : (
            <article className="border-b-1">
              {page.sections?.map((section, index) => {
                return <PageSection key={index} {...section} />
              })}
              <Wysiwyg content={page.mainContent as any} />
            </article>
          )}
        </Container>
      </Layout>
    </>
  )
}
