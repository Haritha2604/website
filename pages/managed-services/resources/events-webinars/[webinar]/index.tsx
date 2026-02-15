import WebinarTemplate from 'components/Webinar/WebinarTemplate'
import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { WebinarTemplateProps, WebinarType } from 'lib/types'
import type { GetServerSideProps } from 'next'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

interface Query {
  [key: string]: string
}

export default function Webinar(props: WebinarTemplateProps) {
  const { navigation, draftMode, page } = props

  return <WebinarTemplate navigation={navigation} page={page} draftMode={draftMode} />
}

export const getServerSideProps: GetServerSideProps<WebinarTemplateProps> = async (ctx) => {
  const { params = {}, preview = false } = ctx
  const locale = getLocaleFromContext(ctx)
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const [navigation, content] = await Promise.all([
      getMenus(client, locale),
      getContent('webinar', params.webinar as string, locale, client) as Promise<WebinarType>,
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
    console.error('Error fetching webinar data:', error)

    return {
      notFound: true,
    }
  }
}
