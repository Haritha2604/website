import ThankYouTemplate from 'components/ThankYouTemplate'
import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { Navigation_V2, ThankYouType } from 'lib/types'
import type { GetServerSideProps } from 'next'
import type { SharedPageProps } from 'pages/_app'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

interface ThankYouPageProps extends SharedPageProps {
  content: ThankYouType
  navigation: Navigation_V2
}

export default function ThankYouPage(props: ThankYouPageProps) {
  return <ThankYouTemplate {...props} />
}

export const getServerSideProps: GetServerSideProps<ThankYouPageProps> = async (ctx) => {
  const { preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const locale = getLocaleFromContext(ctx)
    const [navigation, content] = await Promise.all([
      getMenus(client, locale),
      getContent('thankYou', undefined, locale, client) as Promise<ThankYouType>,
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
    console.error('Error fetching thank you page:', error)
    return {
      notFound: true,
    }
  }
}
