import ReportPresentationPageTemplate from 'components/Report&Presentation/ReportPresentationPageTemplate'
import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { ReportPresentationTemplateProps, ReportPresentationType } from 'lib/types'
import type { GetServerSideProps } from 'next'

interface Query {
  [key: string]: string
}

export default function ProjectSlugRoute(props: ReportPresentationTemplateProps) {
  const { navigation, page, draftMode } = props

  return (
    <ReportPresentationPageTemplate page={page} navigation={navigation} draftMode={draftMode} />
  )
}

export const getServerSideProps: GetServerSideProps<ReportPresentationTemplateProps> = async (
  ctx,
) => {
  const { preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const [navigation, content] = await Promise.all([
      getMenus(client),
      getContent(
        'reportPresentation',
        undefined,
        undefined,
        client,
      ) as Promise<ReportPresentationType>,
    ])

    if (!content) {
      return {
        notFound: true,
      }
    }

    return {
      props: {
        page: content,
        navigation,
        draftMode: preview,
        token: preview ? readToken : '',
      },
    }
  } catch (error) {
    console.error('Error fetching report presentation data:', error)

    return {
      notFound: true,
    }
  }
}
