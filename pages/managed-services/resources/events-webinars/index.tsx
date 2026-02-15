import WebinarLandingPageTemplate from 'components/Webinar/WebninarLandingPageTemplate'
import { DEFAULT_REVALIDATE } from 'lib/revalidate'
import { readToken } from 'lib/sanity.api'
import { getClient, getEventsWebinarsPage, getMenus } from 'lib/sanity.client'
import type { WebinarLandingPageTemplateProps } from 'lib/types'
import { GetStaticProps } from 'next'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

interface Query {
  [key: string]: string
}

export default function WebinarLandingPage(props: WebinarLandingPageTemplateProps) {
  const { navigation, draftMode, page } = props

  return (
    <WebinarLandingPageTemplate navigation={navigation} page={page} draftMode={props.draftMode} />
  )
}

export const getStaticProps: GetStaticProps<WebinarLandingPageTemplateProps, Query> = async (
  ctx,
) => {
  const { draftMode = false, params = {} } = ctx
  const client = getClient(draftMode ? { token: readToken } : undefined)

  try {
    const locale = getLocaleFromContext(ctx)
    const [navigation, content] = await Promise.all([
      getMenus(client, locale),
      getEventsWebinarsPage(client, locale),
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
        draftMode,
        token: draftMode ? readToken : '',
      },
      revalidate: DEFAULT_REVALIDATE,
    }
  } catch (error) {
    console.error('Error fetching events-webinars data:', error)
    return {
      notFound: true,
    }
  }
}
