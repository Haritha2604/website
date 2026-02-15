import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import { Navigation_V2, Person } from 'lib/types'
import type { GetServerSideProps } from 'next'
import type { SharedPageProps } from 'pages/_app'
import BoardMemberTemplate from 'templates/BoardMemberTemplate'

interface BoardMemberProps extends SharedPageProps {
  person: Person
  navigation: Navigation_V2
  teamType: string
}

export default function BoardMember(props: BoardMemberProps) {
  const { navigation, draftMode, person, teamType } = props

  return (
    <BoardMemberTemplate
      navigation={navigation}
      person={person}
      draftMode={draftMode}
      teamType={teamType}
    />
  )
}

export const getServerSideProps: GetServerSideProps<BoardMemberProps> = async (ctx) => {
  const { params = {}, preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const [navigation, person] = await Promise.all([
      getMenus(client),
      getContent('person', params.slug as string, undefined, client) as Promise<Person>,
    ])

    if (!person) {
      return {
        notFound: true,
      }
    }

    return {
      props: {
        person,
        navigation,
        draftMode: preview,
        token: preview ? readToken : '',
        teamType: 'board-of-directors',
      },
    }
  } catch (error) {
    console.error('Error fetching Board Member data:', error)

    return {
      notFound: true,
    }
  }
}
