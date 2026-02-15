import PastWebinarTemplate from 'components/Webinar/PastWebninarTemplate'
import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { PastWebinarPageType, SharedTemplateProps } from 'lib/types'
import type { GetServerSideProps } from 'next'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

export interface WebinarProps extends SharedTemplateProps {
  page: PastWebinarPageType
}

interface Query {
  [key: string]: string
}

export default function WebinarLandingPage(props: WebinarProps) {
  const { navigation, draftMode, page } = props

  return (
    <PastWebinarTemplate
      navigation={navigation}
      page={page}
      draftMode={draftMode}
      olderButtonText="Older Webinars"
      newerButtonText="Newer Webinars"
    />
  )
}

export const getServerSideProps: GetServerSideProps<WebinarProps> = async (ctx) => {
  const { preview = false } = ctx
  const locale = getLocaleFromContext(ctx)
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const [navigation, content] = await Promise.all([
      getMenus(client, locale),
      getContent('pastWebinars', undefined, locale, client) as Promise<PastWebinarPageType>,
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
    console.error('Error fetching past webinars data:', error)

    return {
      notFound: true,
    }
  }
}
