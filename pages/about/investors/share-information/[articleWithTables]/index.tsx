import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { BoardManagementShare, SharedTemplateProps } from 'lib/types'
import type { GetServerSideProps } from 'next'
import ShareHoldingPageTemplate from '@/components/BoardManagementShare/ShareHoldingPageTemplate'
import ShareHoldingPreview from '@/components/BoardManagementShare/ShareHoldingPreview'

interface PageProps extends SharedTemplateProps {
  content: BoardManagementShare
}

interface Query {
  [key: string]: string
}

export default function ProjectSlugRoute(props: PageProps) {
  const { navigation, content, draftMode } = props

  if (draftMode) {
    return (
      <ShareHoldingPreview page={content} navigation={navigation} draftMode={props.draftMode} />
    )
  }

  return <ShareHoldingPageTemplate page={content} {...props} />
}

export const getServerSideProps: GetServerSideProps<PageProps> = async (ctx) => {
  const { params, preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const [navigation, content] = await Promise.all([
      getMenus(client),
      getContent(
        'boardManagementShare',
        params?.articleWithTables as string,
        undefined,
        client,
      ) as Promise<BoardManagementShare>,
    ])

    if (!content || !content.slug.current) {
      return {
        notFound: true,
      }
    }

    return {
      props: {
        content,
        navigation,
        draftMode: preview,
        token: preview ? readToken : '',
      },
    }
  } catch (error) {
    console.error('Error fetching Board Management Share data:', error)

    return {
      notFound: true,
    }
  }
}
