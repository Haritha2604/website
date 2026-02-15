import CustomerStoriesPageTemplate from 'components/CustomerPage/CustomerStoriesPageTemplate'
import { DEFAULT_REVALIDATE } from 'lib/revalidate'
import { readToken } from 'lib/sanity.api'
import { getClient, getClients, getCustomerStoriesPage, getMenus } from 'lib/sanity.client'
import type { Client, CustomerStoriesPage, Navigation_V2 } from 'lib/types'
import type { GetStaticProps } from 'next'
import type { SharedPageProps } from 'pages/_app'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

interface CustomerStoriesProps extends SharedPageProps {
  content: CustomerStoriesPage
  navigation: Navigation_V2
  clients: Client[]
}

export default function customerStories(props: CustomerStoriesProps) {
  const { navigation, draftMode, content, clients } = props

  return (
    <CustomerStoriesPageTemplate
      navigation={navigation}
      page={content}
      clients={clients}
      draftMode={draftMode}
      pageType="managed-services"
    />
  )
}

export const getStaticProps: GetStaticProps<CustomerStoriesProps> = async (ctx) => {
  const { preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const locale = getLocaleFromContext(ctx)
    const [navigation, content, clients] = await Promise.all([
      getMenus(client, locale),
      getCustomerStoriesPage(client, locale) as Promise<any>,
      getClients(client) as Promise<Client[]>,
    ])
    if (!content) {
      return {
        notFound: true,
      }
    }

    return {
      props: {
        content,
        clients,
        navigation,
        draftMode: preview,
        token: preview ? readToken : '',
      },
      revalidate: DEFAULT_REVALIDATE, // Regenerate every 60 seconds
    }
  } catch (error) {
    console.error('Error fetching customer stories data:', error)

    return {
      notFound: true,
    }
  }
}
