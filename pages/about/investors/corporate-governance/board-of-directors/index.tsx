import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import { BoardOfDirectorsTemplateProps, ICorporateGovernance } from 'lib/types'
import type { GetServerSideProps } from 'next'
import BoardOfDirectorsTemplate from 'templates/BoardOfDirectorsTemplate'

interface Query {
  [key: string]: string
}

export default function BoardOfDirectors(props: BoardOfDirectorsTemplateProps) {
  const { navigation, draftMode, content } = props

  return (
    <BoardOfDirectorsTemplate navigation={navigation} content={content} draftMode={draftMode} />
  )
}

export const getServerSideProps: GetServerSideProps<BoardOfDirectorsTemplateProps> = async (
  ctx,
) => {
  const { preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const [navigation, content] = await Promise.all([
      getMenus(client),
      getContent(
        'corporateGovernance',
        undefined,
        undefined,
        client,
      ) as Promise<ICorporateGovernance>,
    ])

    if (!content) {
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
    console.error('Error fetching Board of Directors data:', error)

    return {
      notFound: true,
    }
  }
}
