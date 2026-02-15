import SponsorshipTemplate from 'components/SponsorshipTemplate'
import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { Navigation, Navigation_V2, Sponsorship } from 'lib/types'
import type { GetServerSideProps } from 'next'
import type { SharedPageProps } from 'pages/_app'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

interface SponsorshipProps extends SharedPageProps {
  content: Sponsorship
  navigation: Navigation_V2
}

interface Query {
  [key: string]: string
}

export default function Sponsorships(props: SponsorshipProps) {
  const { content, navigation, draftMode } = props

  return <SponsorshipTemplate content={content} navigation={navigation} />
}

export const getServerSideProps: GetServerSideProps<SponsorshipProps> = async (ctx) => {
  const { preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const locale = getLocaleFromContext(ctx)
    const [navigation, content] = await Promise.all([
      getMenus(client, locale),
      getContent('sponsorship', undefined, locale, client) as Promise<Sponsorship>,
    ])

    if (!navigation || !content) {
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
    console.error('Error fetching sponsorship data:', error)

    return {
      notFound: true,
    }
  }
}
