import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import { ICorporateGovernance, ManagementTeamTemplateProps } from 'lib/types'
import type { GetServerSideProps } from 'next'
import ManagementTeamTemplate from 'templates/ManagementTeamTemplate'

interface Query {
  [key: string]: string
}

export default function ManagementTeam(props: ManagementTeamTemplateProps) {
  const { navigation, draftMode, content } = props

  return <ManagementTeamTemplate navigation={navigation} content={content} draftMode={draftMode} />
}

export const getServerSideProps: GetServerSideProps<ManagementTeamTemplateProps> = async (ctx) => {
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
    console.error('Error fetching Management Team data:', error)

    return {
      notFound: true,
    }
  }
}
