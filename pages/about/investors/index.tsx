import InvestorTemplate from 'components/InvestorRelation/InvestorTemplate'
import { GetDataFromCision } from 'lib/cision'
import { CisionAnnouncements } from 'lib/CisionTypes'
import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { Investors, SharedTemplateProps } from 'lib/types'
import type { GetServerSideProps } from 'next'

interface PageProps extends SharedTemplateProps {
  content: Investors
  announcements: CisionAnnouncements
}

interface Query {
  [key: string]: string
}

export default function Investors(props: PageProps) {
  const { navigation, content, announcements, draftMode } = props

  return (
    <InvestorTemplate page={content.investorsRelation} {...props} announcements={announcements} />
  )
}

export const getServerSideProps: GetServerSideProps<PageProps> = async (ctx) => {
  const { preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const [navigation, content, announcements] = await Promise.all([
      getMenus(client),
      getContent('investors', undefined, undefined, client) as Promise<Investors>,
      GetDataFromCision('announcement'),
    ])

    if (!content) {
      return {
        notFound: true,
      }
    }

    return {
      props: {
        content,
        announcements,
        navigation,
        draftMode: preview,
        token: preview ? readToken : '',
      },
    }
  } catch (error) {
    console.error('Error fetching investors data:', error)

    return {
      notFound: true,
    }
  }
}
