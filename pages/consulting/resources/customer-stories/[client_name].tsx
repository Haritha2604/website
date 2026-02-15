import CustomerStoryPageTemplate from 'components/CustomerPage/CustomerStoryPageTemplate'
import { readToken } from 'lib/sanity.api'
import { getClient, getConsultingResourcesClient, getMenus } from 'lib/sanity.client'
import { Client, Navigation_V2 } from 'lib/types'
import type { GetServerSideProps } from 'next'
import type { SharedPageProps } from 'pages/_app'

interface CustomerStoriesProp extends SharedPageProps {
  content: Client
  navigation: Navigation_V2
}

interface Query {
  [key: string]: string
}

export default function CustomerStory(props: CustomerStoriesProp) {
  const { content, navigation, draftMode } = props

  return <CustomerStoryPageTemplate page={content} navigation={navigation} draftMode={draftMode} />
}

// SSR: Fetch data dynamically for each request
export const getServerSideProps: GetServerSideProps<CustomerStoriesProp> = async (ctx) => {
  const { params = {}, preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const [navigation, content] = await Promise.all([
      getMenus(client),
      getConsultingResourcesClient(
        ('/consulting/resources/customer-stories/' + params.client_name) as string,
        client,
      ) as Promise<Client>,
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
    console.error('Error fetching customer story data:', error)

    return {
      notFound: true,
    }
  }
}
